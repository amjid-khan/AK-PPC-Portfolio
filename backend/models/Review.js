import mongoose from "mongoose";

const ReviewSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    business: { type: String, required: true, trim: true, maxlength: 80 },
    // Used only to verify the client. Never returned by the public API.
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email."],
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
      validate: { validator: Number.isInteger, message: "Rating must be a whole number." },
    },
    review: { type: String, required: true, trim: true, minlength: 20, maxlength: 600 },
    result: { type: String, trim: true, maxlength: 40 },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    // Only a hash is stored; the token itself exists only in the approval email.
    tokenHash: { type: String, required: true, select: false },
    ipHash: { type: String, select: false },
  },
  { timestamps: true }
);

ReviewSchema.index({ status: 1, createdAt: -1 });
ReviewSchema.index({ ipHash: 1, createdAt: -1 });

export default mongoose.models.Review ||
  mongoose.model("Review", ReviewSchema);
