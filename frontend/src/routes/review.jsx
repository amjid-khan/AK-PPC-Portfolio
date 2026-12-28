import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Send, Star } from "lucide-react";
import { submitReview } from "@/lib/api";

export const Route = createFileRoute("/review")({
  head: () => ({
    meta: [
      { title: "Leave a Review | Amjid Kurmywal" },
      { name: "description", content: "Worked with Amjid Kurmywal? Share your experience." },
    ],
  }),
  component: ReviewPage,
});

const labelClass = "text-xs uppercase tracking-wider text-muted-foreground";
const fieldClass =
  "contact-field mt-1.5 w-full rounded-xl border border-border/70 bg-background/70 px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60 focus:ring-2 focus:ring-primary/20";

function ReviewPage() {
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const text = (name) => String(fd.get(name) ?? "").trim();

    setError("");
    setLoading(true);
    try {
      await submitReview({
        name: text("name"),
        business: text("business"),
        email: text("email"),
        rating,
        review: text("review"),
        result: text("result"),
        website: text("website"),
      });
      setSent(true);
      window.scrollTo({ top: 0 });
    } catch (err) {
      console.error("Review submission failed:", err);
      const status = err.response?.status;
      setError(
        status === 429
          ? "You've sent a few reviews already. Please try again in an hour."
          : status === 400
            ? "Please check your details. The review needs at least 20 characters and a valid email."
            : "Something went wrong. Please try again in a minute."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    // The navbar is fixed (about 108px tall), so the top padding has to clear it.
    <section className="relative isolate min-h-[85vh] overflow-hidden px-4 pb-20 pt-36 sm:px-6 md:pb-28 md:pt-44">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10" />
      <div className="mx-auto max-w-2xl">
        {sent ? (
          <div role="status" className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Thank you for your review!
            </h1>
            <p className="mt-5 text-muted-foreground">
              It will appear on the site once it has been approved.
            </p>
            <Link
              to="/"
              className="mt-8 inline-flex rounded-xl bg-gradient-to-r from-primary to-accent px-7 py-3.5 font-semibold text-primary-foreground"
            >
              Back to Home
            </Link>
          </div>
        ) : (
          <>
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
              How was working with me?
            </h1>
            <p className="mt-4 text-muted-foreground">
              Your name, business and review may be shown on this site. Your
              email stays private.
            </p>

            <form
              onSubmit={handleSubmit}
              className="contact-panel mt-8 grid gap-x-4 gap-y-5 rounded-3xl border border-border/60 bg-card/80 p-5 shadow-sm sm:grid-cols-2 sm:p-8"
            >
              <fieldset className="sm:col-span-2">
                <legend className={labelClass}>Rating</legend>
                <div className="mt-1.5 flex gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <label
                      key={n}
                      className="cursor-pointer rounded-lg p-1 focus-within:ring-2 focus-within:ring-primary/60"
                    >
                      <input
                        type="radio"
                        name="rating"
                        value={n}
                        required
                        checked={rating === n}
                        onChange={() => setRating(n)}
                        className="sr-only"
                      />
                      <span className="sr-only">
                        {n} {n === 1 ? "star" : "stars"}
                      </span>
                      <Star
                        aria-hidden="true"
                        className={`h-8 w-8 ${
                          n <= rating
                            ? "fill-current text-primary-glow"
                            : "text-muted-foreground/50"
                        }`}
                      />
                    </label>
                  ))}
                </div>
              </fieldset>

              <Field label="Name" name="name" maxLength={80} autoComplete="name" required />
              <Field label="Business" name="business" maxLength={80} autoComplete="organization" required />
              <Field label="Email (private)" name="email" type="email" maxLength={254} autoComplete="email" required />
              <Field label="Main result (optional)" name="result" maxLength={40} placeholder="e.g. CPL down 30%" />

              <div className="sm:col-span-2">
                <label htmlFor="review" className={labelClass}>
                  Your review
                </label>
                <textarea
                  id="review"
                  name="review"
                  rows={5}
                  required
                  minLength={20}
                  maxLength={600}
                  placeholder="What did we work on, and how did it go?"
                  className={`${fieldClass} py-3`}
                />
              </div>

              {/* Bots fill this in; people never see it. */}
              <div className="hidden" aria-hidden="true">
                <input name="website" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="sm:col-span-2">
                {error ? (
                  <div role="alert" className="mb-3 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-foreground">
                    {error}
                  </div>
                ) : null}
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-6 font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? "Sending..." : "Send Review"}
                  <Send aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </section>
  );
}

function Field({ label, name, ...props }) {
  return (
    <div>
      <label htmlFor={name} className={labelClass}>
        {label}
      </label>
      <input id={name} name={name} className={`${fieldClass} h-12`} {...props} />
    </div>
  );
}
