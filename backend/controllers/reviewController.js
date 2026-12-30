import crypto from "node:crypto";
import mongoose from "mongoose";
import Review from "../models/Review.js";

const PUBLIC_FIELDS = "name business rating review createdAt";
const MAX_PUBLIC_REVIEWS = 30;
const MAX_REVIEWS_PER_HOUR = 3;

const sha256 = (value) =>
  crypto.createHash("sha256").update(String(value)).digest("hex");

export const isRateLimited = async (ip) => {
  const recent = await Review.countDocuments({
    ipHash: sha256(ip),
    createdAt: { $gt: new Date(Date.now() - 60 * 60 * 1000) },
  });
  return recent >= MAX_REVIEWS_PER_HOUR;
};

// Fields are picked one by one so a visitor can never set status or tokenHash.
export const createReview = async (data, ip) => {
  const token = crypto.randomBytes(32).toString("hex");
  const review = await Review.create({
    name: data.name,
    business: data.business,
    email: data.email,
    rating: data.rating,
    review: data.review,
    tokenHash: sha256(token),
    ipHash: sha256(ip),
  });
  return { review, token };
};

export const getApprovedReviews = () =>
  Review.find({ status: "approved" })
    .sort({ createdAt: -1 })
    .limit(MAX_PUBLIC_REVIEWS)
    .select(PUBLIC_FIELDS)
    .lean();

export const getApprovedReviewEmail = async (id) => {
  if (!mongoose.isObjectIdOrHexString(id)) return null;
  const review = await Review.findOne({ _id: id, status: "approved" })
    .select("email")
    .lean();
  return review?.email ?? null;
};

// Covers every approved review, not just the ones the list above returns.
export const getReviewSummary = async () => {
  const [summary] = await Review.aggregate([
    { $match: { status: "approved" } },
    { $group: { _id: null, count: { $sum: 1 }, average: { $avg: "$rating" } } },
  ]);
  return { count: summary?.count ?? 0, average: summary?.average ?? 0 };
};

// Returns null for an unknown id and for a wrong token alike.
export const findReviewByToken = async (id, token) => {
  if (!token || !mongoose.isObjectIdOrHexString(id)) return null;
  return Review.findOne({ _id: id, tokenHash: sha256(token) }).select(
    `${PUBLIC_FIELDS} email status`
  );
};

export const setReviewStatus = async (review, status) => {
  review.status = status;
  return review.save();
};
