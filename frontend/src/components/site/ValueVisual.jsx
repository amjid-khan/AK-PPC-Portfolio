import { Check, MousePointerClick, TrendingUp, Wallet } from "lucide-react";

const surface = "border border-border/60 bg-background shadow-sm";

function DataVisual() {
  return (
    <div className="flex h-24 items-end gap-2.5">
      {[35, 50, 42, 68, 100].map((height, i, all) => (
        <span
          key={i}
          className={`w-6 rounded-md ${i === all.length - 1 ? "bg-primary" : "bg-primary/25"}`}
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  );
}

function ReportVisual() {
  return (
    <div className={`w-40 rounded-xl p-3 ${surface}`}>
      <p className="text-[11px] font-semibold">Weekly report</p>
      {["w-20", "w-14", "w-24"].map((width) => (
        <div key={width} className="mt-2.5 flex items-center gap-2">
          <Check className="h-3.5 w-3.5 text-success" strokeWidth={3} />
          <span className={`h-1.5 rounded-full bg-foreground/10 ${width}`} />
        </div>
      ))}
    </div>
  );
}

function ProfitVisual() {
  return (
    <div className="flex items-center gap-3">
      <div className="text-center">
        <span className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-2xl bg-primary text-primary-foreground">
          <Wallet className="h-8 w-8" />
          <span
            className={`absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full text-success ${surface}`}
          >
            <TrendingUp className="h-4 w-4" />
          </span>
        </span>
        <span className="mt-2 block text-[11px] font-medium">Profit</span>
      </div>
      <span className="mb-6 text-2xl font-bold text-primary">&gt;</span>
      <div className="text-center">
        <span
          className={`mx-auto flex h-12 w-12 items-center justify-center rounded-xl text-muted-foreground ${surface}`}
        >
          <MousePointerClick className="h-5 w-5" />
        </span>
        <span className="mt-2 block text-[11px] text-muted-foreground">
          Clicks
        </span>
      </div>
    </div>
  );
}

function MonthlyVisual() {
  return (
    <div className={`w-36 overflow-hidden rounded-xl ${surface}`}>
      <p className="bg-primary py-1.5 text-center text-[11px] font-semibold text-primary-foreground">
        Month to month
      </p>
      <div className="grid grid-cols-5 gap-2 p-3">
        {Array.from({ length: 15 }, (_, i) => (
          <span
            key={i}
            className={`h-3.5 rounded ${i === 14 ? "bg-primary" : "bg-foreground/10"}`}
          />
        ))}
      </div>
    </div>
  );
}

const visuals = {
  data: DataVisual,
  report: ReportVisual,
  profit: ProfitVisual,
  monthly: MonthlyVisual,
};

/** Decorative sketch for each "why me" point on the About page. */
export function ValueVisual({ type }) {
  const Visual = visuals[type];
  return (
    <div
      aria-hidden="true"
      className="flex h-40 shrink-0 items-center justify-center rounded-xl bg-primary/[0.07] sm:w-52"
    >
      <Visual />
    </div>
  );
}
