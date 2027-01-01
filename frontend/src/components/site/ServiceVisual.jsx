import {
  Check,
  Footprints,
  Headphones,
  Mail,
  MapPin,
  Monitor,
  Play,
  Search,
  ShoppingBag,
  Watch,
  Youtube,
  Zap,
} from "lucide-react";

const surface = "border border-border/60 bg-background shadow-sm";

function Line({ className = "" }) {
  return (
    <span className={`block h-1.5 rounded-full bg-foreground/10 ${className}`} />
  );
}

function SearchVisual() {
  return (
    <div className="w-full max-w-60">
      <div
        className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-xs ${surface}`}
      >
        <Search className="h-3.5 w-3.5 text-primary" />
        plumber near me
      </div>
      <div className={`mt-2.5 rounded-xl p-3 ${surface}`}>
        <span className="text-[11px] font-semibold text-primary">Sponsored</span>
        <Line className="mt-2 w-3/4 bg-primary/50" />
        <Line className="mt-2 w-full" />
      </div>
    </div>
  );
}

function ShoppingVisual() {
  return (
    <div className="flex items-center gap-2.5">
      {[Watch, Footprints, Headphones].map((Icon, i) => {
        const active = i === 1;
        return (
          <div
            key={i}
            className={`rounded-xl p-2 ${surface} ${active ? "w-24 border-primary/50" : "w-[4.5rem]"}`}
          >
            <div
              className={`flex items-center justify-center rounded-lg ${
                active
                  ? "h-16 bg-primary text-primary-foreground"
                  : "h-12 bg-primary/10 text-primary"
              }`}
            >
              <Icon className={active ? "h-7 w-7" : "h-5 w-5"} />
            </div>
            <Line className="mt-2 w-full" />
            <Line className="mt-1.5 w-1/2 bg-primary/50" />
          </div>
        );
      })}
    </div>
  );
}

const channels = [
  { Icon: Search, x: 30, y: 24 },
  { Icon: Youtube, x: 18, y: 70 },
  { Icon: Mail, x: 30, y: 116 },
  { Icon: ShoppingBag, x: 210, y: 24 },
  { Icon: MapPin, x: 222, y: 70 },
  { Icon: Monitor, x: 210, y: 116 },
];

function PerformanceMaxVisual() {
  return (
    <div className="relative h-[140px] w-60">
      <svg viewBox="0 0 240 140" className="absolute inset-0 text-primary/40">
        {channels.map(({ x, y }) => (
          <path
            key={`${x}-${y}`}
            d={`M120 70 C ${(120 + x) / 2} 70, ${(120 + x) / 2} ${y}, ${x} ${y}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        ))}
      </svg>
      {channels.map(({ Icon, x, y }) => (
        <span
          key={`${x}-${y}`}
          className={`absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-primary ${surface}`}
          style={{ left: x, top: y }}
        >
          <Icon className="h-4 w-4" />
        </span>
      ))}
      <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
        <Zap className="h-6 w-6" />
      </span>
    </div>
  );
}

function YouTubeVisual() {
  return (
    <div className={`w-full max-w-56 rounded-xl p-2 ${surface}`}>
      <div className="relative flex h-24 items-center justify-center rounded-lg bg-primary/15">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none">
          <Play className="ml-0.5 h-5 w-5 fill-current" />
        </span>
        <span
          className={`absolute bottom-2 right-2 rounded-md px-2 py-0.5 text-[11px] font-medium ${surface}`}
        >
          Skip ad
        </span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-foreground/10">
        <div className="h-full w-2/5 rounded-full bg-primary" />
      </div>
    </div>
  );
}

function RemarketingVisual() {
  return (
    <div className="relative h-[130px] w-60">
      <svg
        viewBox="0 0 240 130"
        className="absolute inset-0 text-primary"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M44 42 C 74 4, 166 4, 194 38" strokeDasharray="2 7" />
        <path d="M184 36 L195 40 L198 28" />
      </svg>
      <div className="absolute bottom-0 left-0 w-[5.5rem] text-center">
        <span
          className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl text-muted-foreground ${surface}`}
        >
          <ShoppingBag className="h-6 w-6" />
        </span>
        <span className="mt-2 block text-[11px] text-muted-foreground">
          Left the site
        </span>
      </div>
      <div className="absolute bottom-0 right-0 w-[5.5rem] text-center">
        <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
          <ShoppingBag className="h-6 w-6" />
          <span
            className={`absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full text-success ${surface}`}
          >
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
          </span>
        </span>
        <span className="mt-2 block text-[11px] font-medium">Came back</span>
      </div>
    </div>
  );
}

function LeadVisual() {
  return (
    <div className={`w-full max-w-52 rounded-xl p-3.5 ${surface}`}>
      {["Name", "Phone"].map((label) => (
        <div
          key={label}
          className="mb-2 flex items-center justify-between rounded-lg border border-border/60 px-3 py-2 text-[11px] text-muted-foreground"
        >
          {label}
          <Check className="h-3.5 w-3.5 text-success" strokeWidth={3} />
        </div>
      ))}
      <div className="rounded-lg bg-primary py-2 text-center text-[11px] font-semibold text-primary-foreground">
        Get a quote
      </div>
    </div>
  );
}

const visuals = {
  search: SearchVisual,
  shopping: ShoppingVisual,
  pmax: PerformanceMaxVisual,
  youtube: YouTubeVisual,
  remarketing: RemarketingVisual,
  leads: LeadVisual,
};

/** Decorative sketch of what each campaign type looks like to a customer. */
export function ServiceVisual({ type, className = "h-44" }) {
  const Visual = visuals[type];
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center overflow-hidden rounded-xl bg-primary/[0.07] px-4 ${className}`}
    >
      <Visual />
    </div>
  );
}
