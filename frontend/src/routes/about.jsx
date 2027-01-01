import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Eye,
  Layers,
  LineChart,
  ShoppingBag,
  Target,
} from "lucide-react";
import portrait from "@/assets/amjid-portrait.jpg";
import { Counter } from "@/components/site/Counter";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ValueVisual } from "@/components/site/ValueVisual";
import { CTASection } from "@/components/site/CTASection";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Amjid Kurmywal | Google Ads Specialist" },
      {
        name: "description",
        content:
          "1+ years managing 45+ Google Ads campaigns and generating Rs 5M+ in revenue. Data-first, ROI-focused, no long-term lock-in.",
      },
      { property: "og:title", content: "About Amjid Kurmywal" },
      {
        property: "og:description",
        content: "Google Ads specialist helping brands scale profitably.",
      },
    ],
  }),
  component: AboutPage,
});

const tools = [
  { name: "Google Ads", icon: Target },
  { name: "Analytics 4", icon: BarChart3 },
  { name: "Tag Manager", icon: Layers },
  { name: "Looker Studio", icon: LineChart },
  { name: "Merchant Center", icon: ShoppingBag },
  { name: "Search Console", icon: Eye },
];

const differentiators = [
  {
    visual: "data",
    title: "Data-first approach",
    desc: "Decisions backed by real numbers — never gut feel.",
  },
  {
    visual: "report",
    title: "Transparent reporting",
    desc: "Clear weekly dashboards. You always know what's working.",
  },
  {
    visual: "profit",
    title: "ROI-focused",
    desc: "Profit > clicks. Every change is tied to revenue impact.",
  },
  {
    visual: "monthly",
    title: "No long-term lock-in",
    desc: "Month-to-month engagements. You stay because of results.",
  },
];

const stats = [
  { value: 1, suffix: "+", label: "Years experience" },
  { value: 45, suffix: "+", label: "Campaigns managed" },
  { value: 5, prefix: "Rs ", suffix: "M+", label: "Revenue generated" },
  { value: 4.8, suffix: "x", decimals: 1, label: "Average ROAS" },
];

function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pb-16 pt-32 md:pt-40">
        <div className="absolute inset-0 grid-bg pointer-events-none" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-2 sm:px-6 md:grid-cols-2 lg:gap-16 lg:px-8">
          <img
            src={portrait}
            alt="Amjid Kurmywal"
            className="h-[380px] w-full rounded-3xl object-cover object-top md:h-[500px]"
          />

          <div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight lg:text-5xl">
              Hi, I'm <span className="text-primary">Amjid Kurmywal</span>
            </h1>
            <p className="mt-3 text-xl font-semibold">Google Ads Specialist</p>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              I help ambitious eCommerce, local, and SaaS brands turn ad spend
              into predictable revenue. Before scaling anything, I get to know
              your goals, margins, and customer journey.
            </p>

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
              {["Google Ads Certified", "GA4 + GTM Expert"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <BadgeCheck className="h-5 w-5 text-primary" />
                  {item}
                </li>
              ))}
            </ul>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground"
            >
              Work With Me <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="px-2 sm:px-6 lg:px-8">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 rounded-2xl bg-primary/[0.07] px-4 py-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse text-center">
              <dt className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </dt>
              <dd className="text-3xl font-bold text-primary md:text-4xl">
                <Counter
                  end={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* WHY ME */}
      <section className="px-2 pt-20 sm:px-6 lg:px-8">
        <SectionHeader title="What makes me different" />
        <div className="mx-auto mt-10 grid max-w-7xl gap-5 lg:grid-cols-2">
          {differentiators.map((d) => (
            <div
              key={d.title}
              className="service-card flex flex-col gap-5 rounded-2xl border border-border/60 bg-background/70 p-3 sm:flex-row sm:items-center"
            >
              <ValueVisual type={d.visual} />
              <div className="px-2 pb-3 sm:py-2 sm:pl-0 sm:pr-4">
                <h3 className="text-lg font-semibold tracking-tight">
                  {d.title}
                </h3>
                <p className="mt-2 leading-7 text-muted-foreground">{d.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STORY */}
      <section className="px-2 pt-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:gap-16">
          <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">
            From small budgets to 6-figure campaigns
          </h2>
          <div className="space-y-4 leading-7 text-muted-foreground">
            <p>
              I started as a freelancer, optimizing tiny budgets for local
              businesses. Within a year I was running campaigns for
              international eCommerce brands, and saw that most accounts waste
              30–50% of their spend on bad targeting, poor structure, or zero
              conversion tracking.
            </p>
            <p>
              Today I run a focused freelance practice with one mission:{" "}
              <span className="font-semibold text-foreground">
                make Google Ads work like a real revenue channel for every
                business I touch.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="px-2 pt-20 sm:px-6 lg:px-8">
        <SectionHeader title="Tools I use daily" />
        <ul className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-3">
          {tools.map((t) => (
            <li
              key={t.name}
              className="flex items-center gap-2.5 rounded-full border border-border/60 bg-background/70 px-4 py-2.5 text-sm font-medium"
            >
              <t.icon className="h-4 w-4 text-primary" />
              {t.name}
            </li>
          ))}
        </ul>
      </section>

      <CTASection />
    </>
  );
}
