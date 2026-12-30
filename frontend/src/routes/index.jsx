import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  Briefcase,
  LineChart,
  Search,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Youtube,
  Zap,
} from "lucide-react";
import React from "react";
import heroBg from "@/assets/hero-bg.jpg";
import roofingImage from "@/assets/roofing.png";
import { Counter } from "@/components/site/Counter";
import { SectionHeader } from "@/components/site/SectionHeader";
import { CTASection } from "@/components/site/CTASection";
import { FAQ } from "@/components/site/FAQ";
import { StarRating, reviewCountLabel } from "@/components/site/StarRating";
import { getReviews, reviewAvatarUrl } from "@/lib/api";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Amjid Kurmywal | Google Ads Expert — Scale With High-ROI Campaigns",
      },
      {
        name: "description",
        content:
          "Freelance Google Ads specialist driving 4.8x average ROAS for eCommerce, local & SaaS brands. Get a free Google Ads audit today.",
      },
      { property: "og:title", content: "Amjid Kurmywal | Google Ads Expert" },
      {
        property: "og:description",
        content:
          "Scale your business with high-ROI Google Ads — Search, Shopping, PMax & YouTube.",
      },
    ],
  }),
  component: HomePage,
});

const services = [
  {
    icon: Search,
    title: "Search Ads",
    desc: "High-intent traffic that converts.",
    chartLabel: "Search conversions",
    chartData: [24, 31, 28, 45, 40, 59, 68],
  },
  {
    icon: ShoppingBag,
    title: "Shopping Ads",
    desc: "Profitable scaling for eCommerce.",
    chartLabel: "Shopping revenue",
    chartData: [22, 28, 25, 43, 39, 56, 72],
  },
  {
    icon: Zap,
    title: "Performance Max",
    desc: "AI-driven omnichannel growth.",
    chartLabel: "Cross-channel growth",
    chartData: [18, 34, 29, 46, 42, 61, 74],
  },
  {
    icon: Youtube,
    title: "YouTube Ads",
    desc: "Brand + direct response at scale.",
    chartLabel: "Video engagement",
    chartData: [20, 27, 39, 34, 51, 57, 71],
  },
  {
    icon: Target,
    title: "Remarketing",
    desc: "Re-engage and recover lost revenue.",
    chartLabel: "Returning customers",
    chartData: [26, 33, 30, 48, 44, 62, 73],
  },
  {
    icon: Users,
    title: "Lead Generation",
    desc: "Quality leads, not vanity clicks.",
    chartLabel: "Qualified leads",
    chartData: [19, 29, 26, 43, 49, 58, 76],
  },
];

const stats = [
  { label: "Average ROAS", value: 4.8, suffix: "x", decimals: 1 },
  { label: "More Leads", value: 300, suffix: "%" },
  { label: "Revenue Generated", value: 5, prefix: "Rs ", suffix: "M+" },
  { label: "Campaigns Managed", value: 45, suffix: "+" },
];

const tools = [
  {
    name: "Google Ads",
    desc: "Campaign setup & bid strategy",
  },
  {
    name: "Analytics 4",
    desc: "Conversion tracking & insights",
  },
  {
    name: "Tag Manager",
    desc: "Event tagging & GTM deployment",
  },
  {
    name: "Looker Studio",
    desc: "Custom dashboards & reporting",
  },
  {
    name: "SEMrush",
    desc: "Keyword research & SEO audits",
  },
  {
    name: "Merchant Center",
    desc: "Product feed & shopping setup",
  },
];

const initials = (name) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

const reviewDate = (value) =>
  new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

function TestimonialsSection() {
  // null while loading
  const [reviews, setReviews] = React.useState(null);
  const [summary, setSummary] = React.useState(null);

  React.useEffect(() => {
    let active = true;
    getReviews()
      .catch((err) => {
        console.error("Could not load reviews:", err);
        return { reviews: [] };
      })
      .then((data) => {
        if (!active) return;
        setReviews(data.reviews);
        setSummary(data.summary);
      });
    return () => {
      active = false;
    };
  }, []);

  // Nothing approved yet, or the API is down: hide the whole section.
  if (reviews?.length === 0) return null;

  return (
    <section className="px-2 sm:px-6 lg:px-8 py-20">
      <SectionHeader
        eyebrow="Wall of love"
        title="Clients who scaled with me"
      />
      {summary?.count ? (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="text-2xl font-bold">{summary.average.toFixed(1)}</span>
          <StarRating rating={summary.average.toFixed(1)} className="h-5" />
          <span className="text-sm text-muted-foreground">
            Based on {reviewCountLabel(summary.count)}
          </span>
        </div>
      ) : null}
      {reviews ? (
        <TestimonialSlider testimonials={reviews} />
      ) : (
        <div
          role="status"
          aria-label="Loading reviews"
          className="mx-auto mt-10 grid max-w-7xl gap-5 md:grid-cols-3"
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`h-56 rounded-2xl border border-border/60 bg-background/30 motion-safe:animate-pulse ${
                i > 0 ? "hidden md:block" : ""
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}

// Initials stay visible until the photo loads, and for reviewers without one.
function ReviewerAvatar({ id, name }) {
  const [loaded, setLoaded] = React.useState(false);

  return (
    <span
      aria-hidden="true"
      className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/15 text-xs font-semibold text-primary-glow"
    >
      {initials(name)}
      <img
        src={reviewAvatarUrl(id)}
        alt=""
        onLoad={() => setLoaded(true)}
        className={`absolute inset-0 h-full w-full object-cover ${loaded ? "" : "opacity-0"}`}
      />
    </span>
  );
}

function TestimonialSlider({ testimonials }) {
  const [current, setCurrent] = React.useState(0);
  const total = testimonials.length;
  const visible = Math.min(3, total);
  // Desktop shows three at once, so it only needs controls beyond that.
  const desktopArrows = total > 3 ? "md:inline-flex" : "";
  const columns = ["", "md:mx-auto md:max-w-md", "md:grid-cols-2", "md:grid-cols-3"][visible];

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  const getVisible = () => {
    const items = [];
    for (let i = 0; i < visible; i++) {
      items.push(testimonials[(current + i) % total]);
    }
    return items;
  };

  return (
    <div className="mt-10 mx-auto max-w-7xl">
      <div className="flex items-center gap-4">
        <button
          onClick={prev}
          aria-label="Previous reviews"
          className={`hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border/60 bg-background/50 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground ${desktopArrows}`}
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <div className={`grid min-w-0 flex-1 grid-cols-1 gap-5 ${columns}`}>
          {getVisible().map((t, i) => (
            <div
              key={t._id}
              className={`flex h-full min-h-56 min-w-0 flex-col rounded-2xl border border-border/60 bg-background/30 p-5 backdrop-blur-sm sm:p-6 ${
                i > 0 ? "hidden md:flex" : ""
              }`}
            >
              {/* The stars drop below the name when the card is too narrow for both. */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 flex-1 basis-32 items-center gap-3">
                  <ReviewerAvatar id={t._id} name={t.name} />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{t.name}</div>
                    <div className="truncate text-xs text-muted-foreground">
                      {t.business}
                    </div>
                  </div>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <StarRating rating={t.rating} />
                  <time dateTime={t.createdAt} className="text-xs text-muted-foreground">
                    {reviewDate(t.createdAt)}
                  </time>
                </div>
              </div>

              <p className="mt-5 flex-1 break-words border-t border-border/40 pt-4 text-sm leading-relaxed text-foreground/80">
                {t.review}
              </p>
            </div>
          ))}
        </div>

        <button
          onClick={next}
          aria-label="Next reviews"
          className={`hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border/60 bg-background/50 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground ${desktopArrows}`}
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div
        className={`mt-5 items-center justify-center gap-4 md:mt-6 ${
          total > 1 ? "flex" : "hidden"
        } ${total > 3 ? "" : "md:hidden"}`}
      >
        <button
          onClick={prev}
          aria-label="Previous reviews"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border/60 bg-background/50 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground md:hidden"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Show review ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? "w-6 bg-primary-glow" : "w-1.5 bg-border/60"
              }`}
            />
          ))}
        </div>
        <button
          onClick={next}
          aria-label="Next reviews"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border/60 bg-background/50 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground md:hidden"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pt-32 lg:pt-28 pb-14 md:pb-18">
        <img
          src={heroBg}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-40"
          width={1920}
          height={1080}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-background/65 via-background/75 to-background" />
        <div className="absolute inset-0 grid-bg pointer-events-none" />

        {/* background orbs */}
        <div className="absolute top-18 -left-16 h-72 w-72 rounded-full bg-primary/35 blur-3xl animate-orb" />
        <div className="absolute -bottom-8 right-0 h-80 w-80 rounded-full bg-accent/30 blur-3xl animate-orb" />

        <div className="relative mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            {/* LEFT CONTENT */}
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium uppercase tracking-[0.15em] text-primary-glow">
                <Sparkles className="h-3.5 w-3.5" />
               GOOGLE ADS SPECIALIST | GLOBAL PPC EXPERT
              </span>

              <h1 className="mt-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl lg:text-[clamp(2rem,3.2vw,2.75rem)]">
                <span className="block">
                  <span className="hero-gradient-text">Google Ads Specialist</span>
                </span>
                <span className="block">Helping Businesses</span>
                <span className="block lg:whitespace-nowrap">
                  Generate More Leads &amp; Sales
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground text-balance md:text-xl lg:mx-0">
               I help eCommerce brands, local businesses, and SaaS companies across the USA, UK, Saudi Arabia, and worldwide generate quality leads, increase sales, and maximize ROI through strategic, data-driven Google Ads campaigns.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-row sm:items-start">
                <Link
                  to="/case-studies"
                  className="group relative isolate inline-flex w-full items-center justify-center gap-1.5 overflow-hidden whitespace-nowrap rounded-xl border border-primary/60 bg-background/60 px-2.5 py-3 text-[13px] font-semibold text-primary transition-all duration-300 hover:border-primary sm:w-auto sm:gap-2 sm:px-6 sm:text-base"
                >
                  <span className="absolute inset-y-0 left-0 w-0 rounded-xl bg-gradient-to-r from-primary to-accent transition-all duration-300 ease-out group-hover:w-full" />
                  <span className="relative z-10 flex items-center gap-2 group-hover:text-primary-foreground">
                   View Case Studies <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>

                <a
                  href="https://wa.me/923119091924"
                  target="_blank"
                  rel="noreferrer"
                  className="group relative isolate inline-flex w-full items-center justify-center overflow-hidden whitespace-nowrap rounded-xl border border-primary/60 bg-background/60 px-2.5 py-3 text-[13px] font-semibold text-primary transition-all duration-300 hover:border-primary hover:bg-primary/5 sm:w-auto sm:px-6 sm:text-base"
                >
                  <span className="absolute inset-y-0 left-0 w-0 rounded-xl bg-gradient-to-r from-primary to-accent transition-all duration-300 ease-out group-hover:w-full" />
                  <span className="relative z-10 group-hover:text-primary-foreground">Hire a Google Ads Expert</span>
                </a>
              </div>

              <div className="mt-8 grid grid-cols-1 items-center gap-3 sm:flex sm:flex-wrap">
                {[
                  { icon: Award, label: "1+ Years Experience" },
                  { icon: Briefcase, label: "45+ Campaigns" },
                  { icon: BadgeCheck, label: "Google Ads Certified" },
                ].map((b) => (
                  <div
                    key={b.label}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full glass px-3 py-1.5 text-xs sm:w-auto"
                  >
                    <b.icon className="h-3.5 w-3.5 text-primary-glow" />
                    {b.label}
                  </div>
                ))}
              </div>
            </div>

            {/* GOOGLE ADS CAMPAIGN VISUAL */}
            <div
              className="relative hidden min-h-[420px] items-center justify-center lg:flex"
              aria-hidden="true"
            >
              <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl" />
              <div className="absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10" />
              <div className="absolute left-1/2 top-1/2 h-[255px] w-[255px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-accent/20 ad-orbit" />

              <div className="ad-main-card ad-float relative z-10 w-full max-w-[410px] rounded-2xl border border-border/60 bg-background/80 p-5 shadow-[0_24px_80px_-32px_rgba(124,58,237,0.55)] backdrop-blur-xl">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary-glow">
                      <Search className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold">Google Ads</p>
                      <p className="text-[10px] text-muted-foreground">
                        Search campaign preview
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[9px] font-medium text-primary-glow">
                    CAMPAIGN
                  </span>
                </div>

                <div className="ad-preview-card rounded-xl border border-border/70 bg-background/80 p-4 shadow-sm">
                  <div className="ad-search-field mb-3 flex h-9 items-center gap-2 rounded-full border border-border/70 bg-background px-3">
                    <Search className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="text-[11px] text-muted-foreground">
                      best marketing for your business
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[9px] text-muted-foreground">
                    <span className="rounded border border-success/60 px-1 py-0.5 font-semibold text-success">
                      Sponsored
                    </span>
                    <span>yourbusiness.com</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-primary">
                    Grow Your Business with Smarter Ads
                  </p>
                  <p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">
                    Reach the right customers, grow quality leads, and make
                    every click count with expert campaign strategy.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {["Targeted reach", "Quality leads", "Clear results"].map(
                      (item) => (
                        <span
                          key={item}
                          className="ad-preview-chip rounded-full bg-secondary/70 px-2 py-1 text-[9px] text-muted-foreground"
                        >
                          {item}
                        </span>
                      ),
                    )}
                  </div>
                </div>

                <div className="ad-growth-banner mt-3 flex items-center justify-between rounded-xl bg-primary/5 px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-success/60 ad-ping" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                    </span>
                    <span className="whitespace-nowrap text-[10px] font-medium">
                      Campaigns optimized for growth
                    </span>
                  </div>
                  <TrendingUp className="h-4 w-4 text-success" />
                </div>
              </div>

              <div className="ad-floating-card ad-float-slow absolute right-0 top-8 z-20 w-40 rounded-xl border border-border/60 bg-background/90 p-3 shadow-lg backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-medium">Performance</span>
                  <TrendingUp className="h-3.5 w-3.5 text-success" />
                </div>
                <div className="mt-2 flex h-12 items-end gap-1">
                  {[30, 44, 38, 62, 55, 78, 92].map((height, index) => (
                    <span
                      key={index}
                      className="ad-chart-bar flex-1 rounded-t-sm bg-gradient-to-t from-primary to-accent"
                      style={{
                        height: `${height}%`,
                        animationDelay: `${index * 100}ms`,
                      }}
                    />
                  ))}
                </div>
                <span className="mt-1 block text-[9px] text-muted-foreground">
                  Campaign growth
                </span>
              </div>

              <div className="ad-floating-card ad-float-delay absolute bottom-[-1rem] left-[-2rem] z-20 rounded-xl border border-border/60 bg-background/90 p-3 shadow-lg backdrop-blur-xl">
                <p className="mb-2 text-[9px] font-medium text-muted-foreground">
                  REACH YOUR CUSTOMERS
                </p>
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary-glow">
                    <Search className="h-3.5 w-3.5" />
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-success/10 text-success">
                    <ShoppingBag className="h-3.5 w-3.5" />
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Youtube className="h-3.5 w-3.5" />
                  </span>
                  <span className="ml-1 text-[10px] font-medium">
                    Across channels
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-2 sm:px-6 lg:px-8 py-10 relative">
        <SectionHeader
          eyebrow="What I do"
          title="Performance-driven Google Ads services"
          subtitle="From single-campaign launches to full-funnel scale — built for revenue, not vanity metrics."
        />

        <div className="mt-10 mx-auto max-w-7xl grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, index) => {
            const chartPoints = s.chartData
              .map((value, pointIndex) => {
                const x = 8 + (pointIndex * 304) / (s.chartData.length - 1);
                const y = 88 - value;
                return `${x},${y}`;
              })
              .join(" ");
            const chartArea = `8,96 ${chartPoints} 312,96`;

            return (
            <div
              key={s.title}
              className="service-card rounded-2xl border border-border/60 bg-background/70 p-3 shadow-sm"
            >
              <div className="h-full">
                <div className="flex items-start gap-3">
                  <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary-glow">
                    <s.icon className="h-4 w-4 text-primary-glow" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold tracking-tight">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {s.desc}
                    </p>
                  </div>
                </div>

                <div className="service-chart-panel mt-3 overflow-hidden rounded-xl border border-border/50 bg-gradient-to-br from-background/80 via-muted/40 to-primary/[0.06] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold tracking-wide">
                        {s.chartLabel}
                      </p>
                      <p className="text-[9px] text-muted-foreground">
                        Illustrative weekly trend
                      </p>
                    </div>
                    <span className="rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 text-[9px] font-medium text-primary-glow">
                      Sample
                    </span>
                  </div>

                  <svg
                    className="mt-2 h-16 w-full overflow-visible"
                    viewBox="0 0 320 100"
                    preserveAspectRatio="none"
                    role="img"
                    aria-label={`Illustrative ${s.chartLabel.toLowerCase()} trend across seven weeks`}
                  >
                    <defs>
                      <linearGradient
                        id={`service-chart-fill-${index}`}
                        x1="0"
                        x2="0"
                        y1="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="var(--color-primary)"
                          stopOpacity="0.34"
                        />
                        <stop
                          offset="100%"
                          stopColor="var(--color-primary)"
                          stopOpacity="0.01"
                        />
                      </linearGradient>
                      <linearGradient
                        id={`service-chart-line-${index}`}
                        x1="0"
                        x2="1"
                        y1="0"
                        y2="0"
                      >
                        <stop offset="0%" stopColor="var(--color-primary)" />
                        <stop offset="100%" stopColor="var(--color-primary-glow)" />
                      </linearGradient>
                    </defs>
                    {[20, 50, 80].map((y) => (
                      <line
                        key={y}
                        x1="8"
                        x2="312"
                        y1={y}
                        y2={y}
                        stroke="currentColor"
                        strokeOpacity="0.12"
                        strokeDasharray="3 5"
                      />
                    ))}
                    <polygon
                      points={chartArea}
                      fill={`url(#service-chart-fill-${index})`}
                    />
                    <polyline
                      points={chartPoints}
                      fill="none"
                      stroke="var(--color-primary-glow)"
                      strokeOpacity="0.2"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                    />
                    <polyline
                      points={chartPoints}
                      fill="none"
                      stroke={`url(#service-chart-line-${index})`}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                    />
                    {chartPoints.split(" ").slice(0, -1).map((point) => {
                      const [cx, cy] = point.split(",");
                      return (
                        <circle
                          key={point}
                          cx={cx}
                          cy={cy}
                          r="2.5"
                          fill="var(--color-primary-glow)"
                          stroke="var(--color-background)"
                          strokeWidth="1.5"
                          opacity="0.8"
                          vectorEffect="non-scaling-stroke"
                        />
                      );
                    })}
                    {chartPoints.split(" ").slice(-1).map((point) => {
                      const [cx, cy] = point.split(",");
                      return (
                        <g key={point}>
                          <circle
                            cx={cx}
                            cy={cy}
                            r="8"
                            fill="var(--color-primary-glow)"
                            opacity="0.2"
                          />
                          <circle
                            cx={cx}
                            cy={cy}
                            r="4.5"
                            fill="var(--color-primary-glow)"
                            stroke="var(--color-background)"
                            strokeWidth="2"
                            vectorEffect="non-scaling-stroke"
                          />
                        </g>
                      );
                    })}
                  </svg>
                  <div className="flex justify-between text-[9px] text-muted-foreground">
                    <span>Week 1</span>
                    <span>Week 3</span>
                    <span>Week 5</span>
                    <span>Week 7</span>
                  </div>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      </section>

      {/* STATS */}
      <section className="px-2 sm:px-6 lg:px-8 py-10">
        <div className="stats-panel mx-auto max-w-7xl rounded-3xl glass-strong p-8 md:p-12 relative overflow-hidden">
          <div className="absolute -top-20 -left-10 h-60 w-60 rounded-full bg-primary/20 blur-3xl" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl md:text-5xl font-bold gradient-text">
                  <Counter
                    end={s.value}
                    prefix={s.prefix}
                    suffix={s.suffix}
                    decimals={s.decimals ?? 0}
                  />
                </div>
                <div className="mt-2 text-xs md:text-sm uppercase tracking-wider text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED CASE STUDY */}
      <section className="px-2 sm:px-6 lg:px-8 py-20">
          <SectionHeader
            eyebrow="Featured"
            title="Real roofing leads from Google Ads"
            subtitle="A real campaign snapshot with results from the Google Ads dashboard."
          />
          <div className="mx-auto mt-10 max-w-7xl overflow-hidden rounded-3xl border border-border/60 bg-background/60 shadow-xl shadow-primary/5 backdrop-blur-sm dark:border-white/15">
            <div className="grid md:grid-cols-[1.2fr_0.8fr]">
              <div className="border-b border-border/50 bg-slate-50 p-3 dark:bg-slate-950/70 md:border-b-0 md:border-r md:p-4">
                <div className="overflow-hidden rounded-xl border border-border/50 bg-white shadow-sm">
                  <img
                    src={roofingImage}
                    alt="Google Ads roofing campaign dashboard showing spend, phone calls, lead forms, average CPC, and cost per call"
                    className="block h-auto w-full"
                  />
                </div>
                <p className="mt-3 text-center text-xs font-medium text-muted-foreground">
                  Google Ads results · Sep 15 – Oct 19, 2026
                </p>
                <div className="mt-4 px-1">
                  <h3 className="text-sm font-semibold">The challenge</h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                    Turn roofing ad spend into real enquiries—not just clicks.
                    Tracking calls and lead forms alongside CPC and cost per call
                    keeps lead activity and costs visible together.
                  </p>
                </div>
              </div>

              <div className="space-y-4 p-4 sm:p-5">
                <div>
                  <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-glow">
                    Local · Roofing
                  </span>
                  <h3 className="mt-2 text-xl font-bold tracking-tight">
                    Roofing Lead Generation
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Google Ads lead generation performance
                  </p>
                </div>

                <div>
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <TrendingUp className="h-4 w-4 text-primary-glow" />
                    Results
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {[
                      { label: "Ad spend", value: "$2,948.41" },
                      { label: "Phone calls", value: "67" },
                      { label: "Lead forms", value: "11" },
                      { label: "Avg. CPC", value: "$3.24" },
                      { label: "Cost per call", value: "$44.01" },
                    ].map((metric, metricIndex) => (
                      <div
                        key={metric.label}
                        className={`rounded-xl border p-2.5 ${
                          metricIndex === 0
                            ? "border-primary/25 bg-gradient-to-br from-primary/10 to-accent/5"
                            : "border-border/50 bg-background/50"
                        }`}
                      >
                        <div className="text-xs text-muted-foreground">
                          {metric.label}
                        </div>
                        <div className="mt-1 text-base font-bold tracking-tight sm:text-lg">
                          {metricIndex === 0 ? (
                            <span className="gradient-text">{metric.value}</span>
                          ) : (
                            metric.value
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="rounded-xl border border-border/50 bg-background/40 p-2.5 text-xs leading-5 text-muted-foreground">
                  Generated 67 phone calls and 11 lead form submissions on
                  $2,948.41 in ad spend. Average CPC was $3.24 and cost per phone
                  call was $44.01.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start justify-between gap-3 border-t border-border/50 bg-background/30 px-5 py-4 sm:flex-row sm:items-center sm:px-7">
              <p className="text-sm text-muted-foreground">
                Ready to get similar results?
              </p>
              <Link
                to="/case-studies"
                className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm font-semibold text-primary"
              >
                See case study <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <TestimonialsSection />

      {/* TRUST */}
      <section className="px-2 sm:px-6 lg:px-8 py-16">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">
            Certified & trusted by top platforms
          </p>
          <div className="mt-6 flex w-full flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
            {tools.map((t) => (
              <div
                key={t.name}
                className="inline-flex w-full items-start gap-2 rounded-xl glass px-3 py-2.5 text-left sm:w-auto sm:px-4"
              >
                <LineChart className="mt-0.5 h-4 w-4 shrink-0 text-primary-glow" />
                <div>
                  <p className="text-sm font-medium leading-tight">{t.name}</p>
                  <p className="text-xs text-muted-foreground leading-tight">
                    {t.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-2 sm:px-6 lg:px-8 py-20">
        <SectionHeader eyebrow="FAQ" title="Quick answers" />
        <div className="mt-10">
          <FAQ />
        </div>
      </section>

      <CTASection />
    </>
  );
}