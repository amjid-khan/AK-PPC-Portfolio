import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Mail,
  MessageCircle,
  Send,
  Sparkles,
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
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
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Grow Your Business Together"
        subtitle="Tell me about your goals — I'll respond within 24 hours."
      />

      <section className="relative overflow-hidden px-2 pb-16 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute -right-28 top-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-6 lg:grid-cols-5 lg:gap-8">
          <div className="contact-panel rounded-3xl border border-border/60 bg-card/70 p-6 shadow-sm backdrop-blur-xl sm:p-8 lg:col-span-3 md:p-10">
            <div className="mb-7 flex items-start gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary-glow">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Tell me about your project
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Share a few details and let’s explore how Google Ads can help
                  your business grow.
                </p>
              </div>
            </div>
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
                  <label className="text-xs uppercase tracking-wider text-muted-foreground">Message</label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    className="contact-field mt-1.5 w-full rounded-xl border border-border/70 bg-background/70 px-4 py-3 text-sm shadow-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
                    placeholder="Tell me about your goals..."
                  />
                </div>
                <div className="sm:col-span-2">
                  {error ? (
                    <div className="mb-3 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-foreground">
                      {error}
                    </div>
                  ) : null}
                  <button
                    type="submit"
                    disabled={loading}
                    className="group relative isolate inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-primary/60 bg-background/60 px-6 py-3.5 font-semibold text-primary transition-all duration-300 hover:border-primary disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <span className="absolute inset-y-0 left-0 w-0 rounded-xl bg-gradient-to-r from-primary to-accent transition-all duration-300 ease-out group-hover:w-full" />
                    <span className="relative z-10 inline-flex items-center justify-center gap-2 group-hover:text-primary-foreground">
                      <Send className="h-4 w-4" /> {loading ? "Sending..." : "Let's Talk"}
                    </span>
                  </button>
                </div>
              </form>
          </div>

          <div className="space-y-4 lg:col-span-2">
            <div className="contact-panel rounded-3xl border border-border/60 bg-card/70 p-6 shadow-sm backdrop-blur-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-glow">
                <span className="h-1.5 w-1.5 rounded-full bg-success" />
                Your next growth step
              </span>
              <h2 className="mt-4 text-xl font-semibold tracking-tight">
                Smart campaigns.
                <br />
                Measurable growth.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Get a clear plan focused on reaching the right audience and
                turning ad spend into results.
              </p>
              <ul className="mt-5 space-y-3 border-t border-border/60 pt-5 text-sm">
                {[
                  "A strategy tailored to your business",
                  "Clear tracking and honest reporting",
                  "A practical plan for sustainable growth",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center gap-3 rounded-2xl bg-primary/5 p-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-background text-primary-glow shadow-sm">
                  <Clock3 className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold">Quick response</p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    Usually within 24 hours
                  </p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/923119091924"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-success/30 p-5 shadow-sm transition-colors duration-200 hover:border-success/50 hover:bg-success/5"
              style={{ background: "linear-gradient(135deg, rgba(37,211,102,0.18), rgba(18,140,126,0.1))", border: "1px solid rgba(37,211,102,0.35)" }}
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl text-white" style={{ background: "linear-gradient(135deg,#25D366,#128C7E)" }}>
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <div className="flex items-center gap-1 text-sm font-semibold">
                  WhatsApp <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
                </div>
                <div className="text-xs text-muted-foreground">0311 9091924</div>
              </div>
            </a>

            <a
              href="mailto:amjidkurmywal170@gmail.com"
              className="flex items-center gap-4 rounded-2xl border border-border/60 bg-card/70 p-5 shadow-sm transition-colors duration-200 hover:border-primary/40 hover:bg-primary/5"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent">
                <Mail className="h-5 w-5 text-primary-foreground" />
              </span>
              <div>
                <div className="flex items-center gap-1 text-sm font-semibold">
                  Email <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
                </div>
                <div className="text-xs text-muted-foreground">amjidkurmywal170@gmail.com</div>
              </div>
            </a>

            <div className="contact-panel rounded-2xl border border-border/60 bg-card/70 p-5 shadow-sm">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Follow</div>
              <div className="mt-3 flex items-center gap-3">
                <a href="https://www.linkedin.com/in/amjid-kurmywal-9323133a8/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex h-10 w-10 items-center justify-center rounded-lg glass-strong hover:text-primary-glow"><Linkedin className="h-4 w-4" /></a>
                <a href="https://www.instagram.com/amjidkrurmywal/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex h-10 w-10 items-center justify-center rounded-lg glass-strong hover:text-primary-glow"><Instagram className="h-4 w-4" /></a>
                <a href="https://www.facebook.com/profile.php?id=61595279667847" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="inline-flex h-10 w-10 items-center justify-center rounded-lg glass-strong hover:text-primary-glow"><Facebook className="h-4 w-4" /></a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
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
        className="contact-field mt-1.5 h-12 w-full rounded-xl border border-border/70 bg-background/70 px-4 text-sm shadow-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}
