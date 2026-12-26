import { createContact } from "../../../controllers/contactController.js";
import connectDB from "../../../lib/db.js";
import { sendLeadNotification } from "../../../lib/mailer.js";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const contact = await createContact(body);
    const mail = await sendLeadNotification({
      type: "contact",
      payload: contact.toObject(),
    });

    return Response.json({
      success: true,
      message: "Contact submitted successfully",
      // The lead is already saved, so a mail failure is reported without failing the request.
      emailSent: !mail.skipped,
      data: contact,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return Response.json(
        { success: false, message: error.message },
        { status: 400 }
      );
    }

    console.error("Contact submission failed:", error.message);
    return Response.json(
      { success: false, message: "Could not save your message. Please try again later." },
      { status: 500 }
    );
  }
}
