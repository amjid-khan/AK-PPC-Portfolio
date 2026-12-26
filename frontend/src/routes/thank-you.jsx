import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, Mail, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/thank-you")({
  validateSearch: (search) => ({
    type: (search.type ?? "contact").toString(),
  }),
  head: () => ({
    meta: [
      { title: "Thank You | Amjid Kurmywal" },
      {
        name: "description",
        content:
          "Your message has been received successfully. We'll get back to you soon.",
      },
    ],
  }),
  component: ThankYouPage,
});

function ThankYouPage() {
  const { type } = Route.useSearch();
  const isContact = type === "contact";

  const steps = [
    { title: isContact ? "Message received" : "Request received", done: true },
    { title: "I review your details" },
    { title: isContact ? "Reply within 24 hours" : "I follow up shortly" },
  ];

  return (
    // The navbar is fixed (about 108px tall), so the top padding has to clear it.
    <section className="relative isolate flex min-h-[85vh] items-center overflow-hidden px-4 pb-20 pt-40 sm:px-6 md:pb-24 md:pt-44">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />

      <div className="mx-auto w-full max-w-3xl text-center motion-safe:animate-fade-up">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground ring-8 ring-primary/10">
          <Check aria-hidden="true" className="h-10 w-10" strokeWidth={2.5} />
        </div>

        <h1 className="mt-8 text-5xl font-bold tracking-tight sm:text-6xl">
          Thank you!
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
          {isContact
            ? "Your message is safely with me. I’ll get back to you within 24 hours with the next steps."
            : "Your request is safely with me. I’ll review it and follow up shortly."}
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-7 py-3.5 font-semibold text-primary-foreground"
          >
            Back to Home <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <Link
            to="/case-studies"
            className="inline-flex items-center justify-center rounded-xl border border-border bg-background/70 px-7 py-3.5 font-semibold text-foreground"
          >
            See Case Studies
          </Link>
        </div>

        <ol className="mx-auto mt-14 grid max-w-2xl gap-4 text-left sm:grid-cols-3 sm:gap-6 sm:text-center">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="flex items-center gap-3 sm:flex-col sm:border-t sm:border-border sm:pt-5"
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                  step.done
                    ? "bg-success/15 text-success"
                    : "bg-secondary text-secondary-foreground"
                }`}
              >
                {step.done ? (
                  <Check aria-hidden="true" className="h-4 w-4" />
                ) : (
                  i + 1
                )}
              </span>
              <span className="text-sm font-medium">{step.title}</span>
            </li>
          ))}
        </ol>

        <p className="mt-12 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm text-muted-foreground">
          <span className="w-full sm:w-auto">Need a faster reply?</span>
          <a
            href="https://wa.me/923119091924"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-medium text-foreground underline-offset-4 hover:underline"
          >
            <MessageCircle
              aria-hidden="true"
              className="h-4 w-4 text-success"
            />
            WhatsApp
          </a>
          <a
            href="mailto:amjidkurmywal170@gmail.com"
            className="inline-flex items-center gap-2 font-medium text-foreground underline-offset-4 hover:underline"
          >
            <Mail aria-hidden="true" className="h-4 w-4 text-primary" />
            Email me
          </a>
        </p>
      </div>
    </section>
  );
}
