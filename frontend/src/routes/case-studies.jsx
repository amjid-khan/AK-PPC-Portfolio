import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";
import roofingImage from "@/assets/roofing.png";

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title: "Case Studies | Real Google Ads Results — Amjid Kurmywal" },
      {
        name: "description",
        content:
          "A real roofing lead generation campaign with Google Ads spend, phone call, lead form, and cost-per-call results.",
      },
      { property: "og:title", content: "Google Ads Case Studies" },
      {
        property: "og:description",
        content: "Google Ads roofing campaign results from Sep 15 to Oct 19, 2026.",
      },
    ],
  }),
  component: CaseStudiesPage,
});

const cases = [
  {
    industry: "Local · Roofing In USA",
    client: "Roofing Lead Generation",
    image: roofingImage,
    reportingPeriod: "Sep 15 – Oct 19, 2026",
    summary:
      "Generated 67 phone calls and 11 lead form submissions on $2,948.41 in ad spend. The account averaged $3.24 CPC and $44.01 per phone call.",
    metrics: [
      { label: "Ad spend", value: "$2,948.41" },
      { label: "Phone calls", value: "67" },
      { label: "Lead forms", value: "11" },
      { label: "Avg. CPC", value: "$3.24" },
      { label: "Cost per call", value: "$44.01" },
    ],
  },
];

function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="Real campaigns. Real numbers."
        subtitle="A real roofing lead generation campaign, with results taken from the Google Ads dashboard."
      />

      <section className="px-2 sm:px-6 lg:px-8 pb-20">
        <div className="mx-auto max-w-7xl">
          {cases.map((c) => (
            <article
              key={c.client}
              className="overflow-hidden rounded-3xl border border-border/60 bg-background/60 shadow-xl shadow-primary/5 backdrop-blur-sm dark:border-white/15"
            >
              <div className="grid md:grid-cols-[1.2fr_0.8fr]">
                <div className="border-b border-border/50 bg-slate-50 p-3 dark:bg-slate-950/70 md:border-b-0 md:border-r md:p-4">
                  <div className="overflow-hidden rounded-xl border border-border/50 bg-white shadow-sm">
                    <img
                      src={c.image}
                      alt={`Google Ads campaign dashboard for ${c.client}, ${c.reportingPeriod}`}
                      className="block h-auto w-full"
                    />
                  </div>
                  <p className="mt-3 text-center text-xs font-medium text-muted-foreground">
                    Google Ads results · {c.reportingPeriod}
                  </p>
                  <div className="mt-4 px-1">
                    <h3 className="text-sm font-semibold">The challenge</h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                      For a local roofing business, the goal is to turn ad spend
                      into real enquiries—not just clicks. Tracking calls and
                      lead forms alongside CPC and cost per call keeps lead
                      activity and costs visible together.
                    </p>
                  </div>
                </div>

                <div className="space-y-4 p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-glow">
                        {c.industry}
                      </span>
                      <h2 className="mt-2 text-xl font-bold tracking-tight">
                        {c.client}
                      </h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Google Ads lead generation performance
                      </p>
                    </div>
                  </div>

                  <div>
                    <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      <TrendingUp className="h-4 w-4 text-primary-glow" />
                      Results
                    </div>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {c.metrics.map((metric, metricIndex) => (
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
                    {c.summary}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start justify-between gap-3 border-t border-border/50 bg-background/30 px-5 py-4 sm:flex-row sm:items-center sm:px-7">
                <p className="text-sm text-muted-foreground">
                  Ready to get similar results?
                </p>
                <a
                  href="https://wa.me/923119091924"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm font-semibold text-primary"
                >
                  Let's Talk
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}