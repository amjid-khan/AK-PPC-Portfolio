import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ServiceVisual } from "@/components/site/ServiceVisual";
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
    visual: "search",
    name: "Search Ads",
    desc: "Capture buyers at the moment of intent with tightly themed keywords, compelling ad copy, and conversion-optimized landing pages.",
    who: "Service businesses, SaaS, and eCommerce wanting high-intent traffic.",
    benefits: [
      "Lower CPA via SKAGs/STAGs",
      "Conversion tracking done right",
      "Continuous A/B testing",
    ],
    result: "30–60% lower CPA in 60 days",
  },
  {
    visual: "shopping",
    name: "Shopping Ads",
    desc: "Profitable feed-driven campaigns that put your products in front of ready-to-buy shoppers with the right title, price, and image.",
    who: "eCommerce stores on Shopify, WooCommerce or custom carts.",
    benefits: [
      "Optimized product feed",
      "Smart bidding strategy",
      "ROAS-first structure",
    ],
    result: "3–6x ROAS on profitable SKUs",
  },
  {
    visual: "pmax",
    name: "Performance Max",
    desc: "Google's AI-powered campaign type — done right. Custom asset groups, audience signals, and feed strategy to actually win, not just spend.",
    who: "DTC brands ready to scale across all Google channels.",
    benefits: [
      "Asset group strategy",
      "Audience signal stacking",
      "Channel-level reporting",
    ],
    result: "Predictable scaling beyond standard Shopping",
  },
  {
    visual: "youtube",
    name: "YouTube Ads",
    desc: "Skippable, in-stream, and shorts campaigns built for both brand recall and direct response — with creative that actually converts.",
    who: "Brands with strong creative wanting demand & awareness.",
    benefits: [
      "Creative briefing",
      "Audience layering",
      "View-through tracking",
    ],
    result: "10–40% lift in branded search demand",
  },
  {
    visual: "remarketing",
    name: "Remarketing",
    desc: "Recover lost revenue with smart remarketing across Display, YouTube, and Search — segmented by funnel stage and recency.",
    who: "Any site with traffic that doesn't convert on first visit.",
    benefits: [
      "Audience segmentation",
      "Dynamic remarketing",
      "Frequency capping",
    ],
    result: "10–25% incremental revenue",
  },
  {
    visual: "leads",
    name: "Lead Generation",
    desc: "Quality leads, not vanity clicks. From form strategy to CRM hand-off, every step is optimized for sales-qualified pipeline.",
    who: "Service businesses, agencies, B2B SaaS, real estate.",
    benefits: [
      "Lead form optimization",
      "Offline conversion import",
      "CRM-ready tracking",
    ],
    result: "30–60% lower CPL with higher quality",
  },
];

const steps = [
  {
    title: "Audit & setup",
    desc: "I review your account, keywords, audiences, and conversion tracking.",
  },
  {
    title: "Launch",
    desc: "Campaigns go live with tested ads and a clear structure.",
  },
  {
    title: "Optimize & scale",
    desc: "I cut what wastes budget and put more behind what works.",
  },
];

function ServiceCard({ service: s }) {
  return (
    <article
      id={s.name.toLowerCase().replaceAll(" ", "-")}
      className="service-card group flex scroll-mt-32 flex-col rounded-2xl border border-border/60 bg-background/70 p-3 target:border-primary"
    >
      <ServiceVisual type={s.visual} className="h-52" />

      <div className="flex flex-1 flex-col px-2 pb-3 pt-6 sm:px-4">
        <h2 className="text-2xl font-bold tracking-tight">{s.name}</h2>
        <p className="mt-2 leading-7 text-muted-foreground">{s.desc}</p>

        <ul className="mt-5 space-y-2.5">
          {s.benefits.map((b) => (
            <li key={b} className="flex items-center gap-3 text-sm">
              <Check className="h-4 w-4 shrink-0 text-primary" strokeWidth={3} />
              {b}
            </li>
          ))}
        </ul>

        <p className="mb-6 mt-5 text-sm leading-6 text-muted-foreground">
          <span className="font-semibold text-foreground">Ideal for: </span>
          {s.who}
        </p>

        <div className="mt-auto flex flex-col gap-4 border-t border-border/60 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Expected result</p>
            <p className="mt-1 flex items-start gap-2 text-sm font-semibold">
              <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-success" />
              {s.result}
            </p>
          </div>
          <a
            href="https://wa.me/923119091924"
            target="_blank"
            rel="noreferrer"
            aria-label={`Get started with ${s.name} on WhatsApp`}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-primary/60 px-5 py-2.5 text-sm font-semibold text-primary"
          >
            Get Started <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  );
}

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="End-to-end Google Ads, built for revenue"
        subtitle="From quick wins to full-scale management — pick the engagement that fits your stage."
      />

      <section className="px-2 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
          {services.map((s) => (
            <ServiceCard key={s.name} service={s} />
          ))}
        </div>
      </section>

      <section className="px-2 pt-20 sm:px-6 lg:px-8">
        <SectionHeader title="How it works" />
        <ol className="mx-auto mt-10 grid max-w-5xl gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="text-center">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
                {step.desc}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <CTASection />
    </>
  );
}
