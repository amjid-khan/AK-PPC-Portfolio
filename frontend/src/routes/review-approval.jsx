import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { getReviewForApproval, setReviewStatus } from "@/lib/api";

// Opened from the approval email: /review-approval?id=<review id>#<secret token>
export const Route = createFileRoute("/review-approval")({
  validateSearch: (search) => ({ id: String(search.id ?? "") }),
  head: () => ({
    meta: [
      { title: "Approve Review | Amjid Kurmywal" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ReviewApprovalPage,
});

const statusText = {
  pending: "Waiting for your decision",
  approved: "Approved, visible on the homepage",
  rejected: "Rejected, not visible on the site",
};

const errorText = (err) =>
  err.response?.status === 404
    ? "This review link is not valid. Please open it again from the email."
    : "Something went wrong. Please try again in a minute.";

function ReviewApprovalPage() {
  const { id } = Route.useSearch();
  const [token] = useState(() => window.location.hash.slice(1));
  const [review, setReview] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getReviewForApproval(id, token)
      .then((data) => active && setReview(data))
      .catch((err) => active && setError(errorText(err)));
    return () => {
      active = false;
    };
  }, [id, token]);

  const decide = async (status) => {
    setError("");
    setSaving(true);
    try {
      setReview(await setReviewStatus(id, token, status));
    } catch (err) {
      setError(errorText(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="min-h-[85vh] px-4 pb-20 pt-36 sm:px-6 md:pt-44">
      <div className="mx-auto max-w-xl">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Client review
        </h1>

        {error ? (
          <div role="alert" className="mt-6 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm">
            {error}
          </div>
        ) : null}

        {!review && !error ? (
          <p className="mt-6 text-muted-foreground">Loading review...</p>
        ) : null}

        {review ? (
          <div className="mt-6 rounded-2xl border border-border/60 bg-card/80 p-5 sm:p-6">
            <p role="status" className="text-sm font-semibold text-primary-glow">
              {statusText[review.status]}
            </p>
            <div
              role="img"
              aria-label={`${review.rating} out of 5 stars`}
              className="mt-4 flex gap-1 text-primary-glow"
            >
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="mt-4 whitespace-pre-line break-words leading-relaxed">
              {review.review}
            </p>
            <div className="mt-5 break-words border-t border-border/40 pt-4 text-sm text-muted-foreground">
              <p className="font-semibold text-foreground">{review.name}</p>
              <p>{review.business}</p>
              <p>{review.email}</p>
              {review.result ? <p className="mt-2">Result: {review.result}</p> : null}
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                onClick={() => decide("approved")}
                disabled={saving || review.status === "approved"}
                className="rounded-xl bg-gradient-to-r from-primary to-accent px-6 py-3 font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
              >
                Approve
              </button>
              <button
                onClick={() => decide("rejected")}
                disabled={saving || review.status === "rejected"}
                className="rounded-xl border border-border px-6 py-3 font-semibold disabled:cursor-not-allowed disabled:opacity-50"
              >
                Reject
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
