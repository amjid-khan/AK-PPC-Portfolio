import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Search,
  ShoppingBag,
  Zap,
  Youtube,
  Target,
  Users,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      {
        title:
          "Google Ads Services | Search, Shopping, PMax, YouTube — Amjid Kurmywal",
      },
      {
        name: "description",
        content:
          "End-to-end Google Ads services: Search, Shopping, Performance Max, YouTube, Remarketing, and Lead Generation.",
      },
      { property: "og:title", content: "Google Ads Services" },
      {
        property: "og:description",
        content: "Full-funnel Google Ads management built for ROI.",
      },
    ],
  }),
  component: ServicesPage,
});

const services = [
  {
    icon: Search,
    name: "Search Ads",
    desc: "Capture buyers at the moment of intent with tightly themed keywords, compelling ad copy, and conversion-optimized landing pages.",
    who: "Service businesses, SaaS, and eCommerce wanting high-intent traffic.",
    benefits: [
      "Lower CPA via SKAGs/STAGs",
      "Conversion tracking done right",
      "Continuous A/B testing",
    ],
    process: [
      "Keyword research & negatives",
      "Build ads & extensions",
      "Optimize weekly",
    ],
    result: "30–60% lower CPA in 60 days",
  },
  {
    icon: ShoppingBag,
    name: "Shopping Ads",
    desc: "Profitable feed-driven campaigns that put your products in front of ready-to-buy shoppers with the right title, price, and image.",
    who: "eCommerce stores on Shopify, WooCommerce or custom carts.",
    benefits: [
      "Optimized product feed",
      "Smart bidding strategy",
      "ROAS-first structure",
    ],
    process: [
      "Audit & feed cleanup",
      "Launch standard + smart",
      "Scale winners",
    ],
    result: "3–6x ROAS on profitable SKUs",
  },
  {
    icon: Zap,
    name: "Performance Max",
    desc: "Google's AI-powered campaign type — done right. Custom asset groups, audience signals, and feed strategy to actually win, not just spend.",
    who: "DTC brands ready to scale across all Google channels.",
    benefits: [
      "Asset group strategy",
      "Audience signal stacking",
      "Channel-level reporting",
    ],
    process: ["Asset & signal setup", "Launch & gather data", "Optimize & scale"],
    result: "Predictable scaling beyond standard Shopping",
  },
  {
    icon: Youtube,
    name: "YouTube Ads",
    desc: "Skippable, in-stream, and shorts campaigns built for both brand recall and direct response — with creative that actually converts.",
    who: "Brands with strong creative wanting demand & awareness.",
    benefits: [
      "Creative briefing",
      "Audience layering",
      "View-through tracking",
    ],
    process: [
      "Strategy & briefs",
      "Launch test creatives",
      "Scale top performers",
    ],
    result: "10–40% lift in branded search demand",
  },
  {
    icon: Target,
    name: "Remarketing",
    desc: "Recover lost revenue with smart remarketing across Display, YouTube, and Search — segmented by funnel stage and recency.",
    who: "Any site with traffic that doesn't convert on first visit.",
    benefits: [
      "Audience segmentation",
      "Dynamic remarketing",
      "Frequency capping",
    ],
    process: [
      "Audit audiences",
      "Build segments & creatives",
      "Launch & optimize",
    ],
    result: "10–25% incremental revenue",
  },
  {
    icon: Users,
    name: "Lead Generation",
    desc: "Quality leads, not vanity clicks. From form strategy to CRM hand-off, every step is optimized for sales-qualified pipeline.",
    who: "Service businesses, agencies, B2B SaaS, real estate.",
    benefits: [
      "Lead form optimization",
      "Offline conversion import",
      "CRM-ready tracking",
    ],
    process: [
      "Define SQL criteria",
      "Launch lead campaigns",
      "Feed quality back to Google",
    ],
    result: "30–60% lower CPL with higher quality",
  },
];

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="End-to-end Google Ads, built for revenue"
        subtitle="From quick wins to full-scale management — pick the engagement that fits your stage."
      />

      <section className="px-2 sm:px-6 lg:px-8 pb-20">
        <div className="mx-auto max-w-7xl space-y-8">
          {services.map((s, i) => (
            <div
              key={s.name}
              id={s.name.toLowerCase().replaceAll(" ", "-")}
              className="service-card scroll-mt-32 grid items-start gap-7 rounded-3xl border border-border/60 bg-gradient-to-br from-background/80 via-background/50 to-primary/[0.04] p-5 shadow-sm backdrop-blur-sm sm:p-7 md:grid-cols-2 md:gap-10 md:p-9"
            >
              {/* LEFT */}
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                {/* icon + name */}
                <div className="flex items-center gap-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/15 bg-primary/10">
                    <s.icon className="h-6 w-6 text-primary-glow" />
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-glow">
                    Service 0{i + 1}
                  </span>
                </div>

                <h2 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">{s.name}</h2>
                <p className="mt-3 leading-7 text-muted-foreground">{s.desc}</p>

                {/* who */}
                <div className="mt-5 rounded-xl border border-border/50 bg-background/50 px-4 py-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Ideal for
                  </div>
                  <p className="mt-1 text-sm leading-6 text-foreground/80">{s.who}</p>
                </div>

                {/* result pill */}
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/[0.07] px-4 py-3">
                  <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-primary-glow" />
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-primary-glow">
                      Expected result
                    </div>
                    <p className="mt-1 text-sm font-semibold leading-5 text-foreground">
                      {s.result}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <a
                    href="https://wa.me/923119091924"
                    target="_blank"
                    rel="noreferrer"
                    className="group relative isolate inline-flex items-center gap-2 overflow-hidden rounded-xl border border-primary/60 bg-background/60 px-5 py-2.5 font-semibold text-primary transition-all duration-300 hover:border-primary"
                  >
                    <span className="absolute inset-y-0 left-0 w-0 rounded-xl bg-gradient-to-r from-primary to-accent transition-all duration-300 ease-out group-hover:w-full" />
                    <span className="relative z-10 flex items-center gap-2 group-hover:text-primary-foreground">
                      Get Started <ArrowRight className="h-4 w-4" />
                    </span>
                  </a>
                </div>
              </div>

              {/* RIGHT */}
              <div className={`grid gap-4 ${i % 2 === 1 ? "md:order-1" : ""}`}>
                {/* benefits */}
                <div className="rounded-2xl border border-border/50 bg-background/55 p-5 sm:p-6">
                  <div className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-primary-glow">
                    Key benefits
                  </div>
                  <ul className="space-y-3">
                    {s.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary-glow mt-0.5 shrink-0" />
                        <span className="leading-5 text-foreground/85">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* process */}
                <div className="rounded-2xl border border-border/50 bg-background/55 p-5 sm:p-6">
                  <div className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-primary-glow">
                    How it works
                  </div>
                  <ol className="grid gap-3 sm:grid-cols-3 md:grid-cols-1 xl:grid-cols-3">
                    {s.process.map((p, idx) => (
                      <li key={p} className="flex items-start gap-3 text-sm">
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-xs font-bold text-primary-glow">
                          {idx + 1}
                        </span>
                        <span className="text-muted-foreground pt-0.5">{p}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}