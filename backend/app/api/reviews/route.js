import {
  createReview,
  findReviewByToken,
  getApprovedReviewEmail,
  getApprovedReviews,
  getReviewSummary,
  isRateLimited,
  setReviewStatus,
} from "../../../controllers/reviewController.js";
import connectDB from "../../../lib/db.js";
import { fetchGravatar } from "../../../lib/gravatar.js";
import { sendReviewNotification } from "../../../lib/mailer.js";

const fail = (status, message) =>
  Response.json({ success: false, message }, { status });

const serverError = (action, error) => {
  console.error(`${action} failed:`, error.message);
  return fail(500, "Something went wrong. Please try again later.");
};

// Public: approved reviews, plus their total count and average rating.
export async function GET() {
  try {
    await connectDB();
    const [data, summary] = await Promise.all([
      getApprovedReviews(),
      getReviewSummary(),
    ]);
    return Response.json({ success: true, data, summary });
  } catch (error) {
    return serverError("Loading reviews", error);
  }
}

// Public: the photo of an approved reviewer, or 404 when they have none.
export async function GET_AVATAR(req) {
  try {
    await connectDB();
    const email = await getApprovedReviewEmail(req.id);
    const avatar = email && (await fetchGravatar(email));
    if (!avatar) return fail(404, "No photo for this review.");
    return new Response(avatar.body, {
      headers: {
        "Content-Type": avatar.type,
        "Cache-Control": "public, max-age=86400",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    return serverError("Loading review photo", error);
  }
}

// Public: a client submits a review, which stays pending until approved.
export async function POST(req) {
  try {
    const body = (await req.json()) || {};
    const received = {
      success: true,
      message: "Review submitted and waiting for approval",
    };

    // Hidden form field that only bots fill in.
    if (body.website) return Response.json(received);

    await connectDB();

    if (await isRateLimited(req.ip)) {
      return fail(429, "Too many reviews submitted. Please try again later.");
    }

    const { review, token } = await createReview(body, req.ip);
    const mail = await sendReviewNotification({ review, token });
    if (mail.skipped) {
      console.error(
        `Review ${review._id} is pending but its approval email was not sent.`
      );
    }

    return Response.json(
      { ...received, emailSent: !mail.skipped },
      { status: 201 }
    );
  } catch (error) {
    if (error.name === "ValidationError") return fail(400, error.message);
    return serverError("Review submission", error);
  }
}

// Owner only: needs the secret token from the approval email.
export async function GET_ONE(req) {
  try {
    await connectDB();
    const review = await findReviewByToken(req.id, req.token);
    if (!review) return fail(404, "This review link is not valid.");
    return Response.json({ success: true, data: review });
  } catch (error) {
    return serverError("Loading review", error);
  }
}

export async function SET_STATUS(req) {
  try {
    const { status } = (await req.json()) || {};
    if (!["approved", "rejected"].includes(status)) {
      return fail(400, "Status must be approved or rejected.");
    }

    await connectDB();
    const review = await findReviewByToken(req.id, req.token);
    if (!review) return fail(404, "This review link is not valid.");

    await setReviewStatus(review, status);
    return Response.json({ success: true, data: review });
  } catch (error) {
    return serverError("Updating review", error);
  }
}
