import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Mail, MessageCircle, Send } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { submitContact } from "@/lib/api";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Amjid Kurmywal | Let's Grow Your Business Together" },
      { name: "description", content: "Get in touch to discuss your Google Ads goals — WhatsApp, email, or book a call." },
      { property: "og:title", content: "Contact Amjid Kurmywal" },
      { property: "og:description", content: "Reach out for a free consultation or to start your Google Ads engagement." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  return (
    // The navbar is fixed (about 108px tall), so the top padding has to clear it.
    <section className="relative isolate overflow-hidden px-4 pb-20 pt-36 sm:px-6 md:pb-28 md:pt-44 lg:px-8">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute -left-24 top-16 -z-10 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[5fr_7fr] lg:grid-rows-[auto_1fr] lg:gap-x-12">
        <div className="lg:pt-6">
          <h1 className="text-balance text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl xl:text-6xl">
            Let&apos;s grow your business together
          </h1>
          <p className="mt-5 max-w-md text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
            Tell me about your goals and I&apos;ll reply within 24 hours.
          </p>
        </div>

        <div className="contact-panel rounded-3xl border border-border/60 bg-card/80 p-5 shadow-sm sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                // React clears e.currentTarget once the handler awaits, so keep a reference.
                const form = e.currentTarget;
                setError("");
                setLoading(true);
                try {
                  const fd = new FormData(form);
                  await submitContact({
                    name: String(fd.get("name") ?? ""),
                    email: String(fd.get("email") ?? ""),
                    phone: String(fd.get("phone") ?? ""),
                    businessType: String(fd.get("businessType") ?? ""),
                    budget: String(fd.get("budget") ?? ""),
                    message: String(fd.get("message") ?? ""),
                    source: "contact-page",
                  });

                  form.reset();
                  navigate({ to: "/thank-you", search: { type: "contact" } });
                } catch (err) {
                  console.error("Contact form submission failed:", err);
                  setError("Something went wrong. Please try again in a minute.");
                } finally {
                  setLoading(false);
                }
              }}
              className="grid gap-x-4 gap-y-5 sm:grid-cols-2"
            >
                <Field label="Name" name="name" required />
                <Field label="Email" name="email" type="email" required />
                <Field label="Phone / WhatsApp" name="phone" type="tel" required />
                <div>
                  <label className="text-xs uppercase tracking-wider text-muted-foreground">Business Type</label>
                  <Select
                    name="businessType"
                    required
                  >
                    <SelectTrigger
                      aria-label="Business Type"
                      className="contact-field mt-1.5 h-12 rounded-xl border-border/70 bg-background/70 px-4 text-sm shadow-sm transition-colors focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
                    >
                      <SelectValue placeholder="Select business type" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-primary/20 bg-popover p-1.5 shadow-xl shadow-primary/10">
                      <SelectItem
                        value="eCommerce"
                        className="rounded-lg py-2.5 focus:bg-primary/15 focus:text-primary-glow"
                      >
                        eCommerce
                      </SelectItem>
                      <SelectItem
                        value="Local Business"
                        className="rounded-lg py-2.5 focus:bg-primary/15 focus:text-primary-glow"
                      >
                        Local Business
                      </SelectItem>
                      <SelectItem
                        value="SaaS"
                        className="rounded-lg py-2.5 focus:bg-primary/15 focus:text-primary-glow"
                      >
                        SaaS
                      </SelectItem>
                      <SelectItem
                        value="Real Estate"
                        className="rounded-lg py-2.5 focus:bg-primary/15 focus:text-primary-glow"
                      >
                        Real Estate
                      </SelectItem>
                      <SelectItem
                        value="Other"
                        className="rounded-lg py-2.5 focus:bg-primary/15 focus:text-primary-glow"
                      >
                        Other
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs uppercase tracking-wider text-muted-foreground">Monthly Budget</label>
                  <Select
                    name="budget"
                    required
                  >
                    <SelectTrigger
                      aria-label="Monthly Budget"
                      className="contact-field mt-1.5 h-12 rounded-xl border-border/70 bg-background/70 px-4 text-sm shadow-sm transition-colors focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
                    >
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-primary/20 bg-popover p-1.5 shadow-xl shadow-primary/10">
                      <SelectItem
                        value="< $500"
                        className="rounded-lg py-2.5 focus:bg-primary/15 focus:text-primary-glow"
                      >
                        {"< $500"}
                      </SelectItem>
                      <SelectItem
                        value="$500 – $2,000"
                        className="rounded-lg py-2.5 focus:bg-primary/15 focus:text-primary-glow"
                      >
                        $500 – $2,000
                      </SelectItem>
                      <SelectItem
                        value="$2,000 – $10,000"
                        className="rounded-lg py-2.5 focus:bg-primary/15 focus:text-primary-glow"
                      >
                        $2,000 – $10,000
                      </SelectItem>
                      <SelectItem
                        value="$10,000+"
                        className="rounded-lg py-2.5 focus:bg-primary/15 focus:text-primary-glow"
                      >
                        $10,000+
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="text-xs uppercase tracking-wider text-muted-foreground">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="contact-field mt-1.5 w-full rounded-xl border border-border/70 bg-background/70 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
                    placeholder="Tell me about your goals..."
                  />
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
                    {loading ? "Sending..." : "Send Message"}
                    <Send aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
              </form>
        </div>

        {/* Sits under the heading on desktop and after the form on mobile. */}
        <div className="max-w-md">
          <p className="text-sm text-muted-foreground">
            Prefer to talk directly?
          </p>
          <div className="mt-3 divide-y divide-border border-y border-border">
            <ContactLink
              href="https://wa.me/923119091924"
              target="_blank"
              rel="noreferrer"
              icon={MessageCircle}
              iconClassName="bg-success/15 text-success"
              label="WhatsApp"
              value="0311 9091924"
            />
            <ContactLink
              href="mailto:amjidkurmywal170@gmail.com"
              icon={Mail}
              iconClassName="bg-primary/15 text-primary"
              label="Email"
              value="amjidkurmywal170@gmail.com"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactLink({ icon: Icon, iconClassName, label, value, ...props }) {
  return (
    <a {...props} className="group flex items-center gap-4 py-4">
      <span
        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconClassName}`}
      >
        <Icon aria-hidden="true" className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold">{label}</span>
        <span className="block break-words text-sm text-muted-foreground">
          {value}
        </span>
      </span>
      <ArrowUpRight
        aria-hidden="true"
        className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
      />
    </a>
  );
}

function Field({ label, name, type = "text", required }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="contact-field mt-1.5 h-12 w-full rounded-xl border border-border/70 bg-background/70 px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}
