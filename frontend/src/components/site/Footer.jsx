import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Mail, MessageCircle, MapPin, Linkedin, Instagram, Facebook, ShieldCheck } from "lucide-react";
import logo from "@/assets/logo.png";
import { StarRating, reviewCountLabel } from "@/components/site/StarRating";
import { getReviews } from "@/lib/api";

const pages = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/contact", label: "Contact" },
];

const services = [
  "Search Ads",
  "Shopping Ads",
  "Performance Max",
  "YouTube Ads",
  "Remarketing",
  "Lead Generation",
];

// Real numbers from approved reviews. Shows nothing until there is at least one.
function RatingBadge() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    let active = true;
    getReviews()
      .then((data) => {
        if (active) setSummary(data.summary);
      })
      .catch((err) => console.error("Could not load the rating:", err));
    return () => {
      active = false;
    };
  }, []);

  if (!summary?.count) return null;

  const average = summary.average.toFixed(1);
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full glass px-2.5 py-1 text-[11px]">
      <span className="font-semibold">{average}</span>
      <StarRating rating={average} className="h-3.5" />
      <span className="text-muted-foreground">({reviewCountLabel(summary.count)})</span>
    </span>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-border/60">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <img
                src={logo}
                alt=""
                className="h-10 w-10 object-contain"
                style={{ filter: "hue-rotate(60deg) saturate(1.15)" }}
              />
              <div className="leading-tight">
                <div className="font-bold">Amjid Kurmywal</div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Google Ads Expert
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Google Ads Expert | Driving Real Results for eCommerce, Local & SaaS brands.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full glass px-2.5 py-1 text-[11px]">
                <ShieldCheck className="h-3.5 w-3.5 text-primary-glow" /> Google Certified
              </span>
              <RatingBadge />
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Quick Links
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
              {pages.map((p) => (
                <li key={p.to}>
                  <Link to={p.to} className="text-muted-foreground hover:text-foreground transition-colors">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Services
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
              {services.map((s) => (
                <li key={s} className="text-muted-foreground hover:text-foreground transition-colors">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Get in touch
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary-glow" />amjidkurmywal170@gmail.com</li>
              <li className="flex items-center gap-2"><MessageCircle className="h-4 w-4 text-primary-glow" /> WhatsApp: 0311 9091924</li>
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary-glow" /> Pakistan</li>
            </ul>
            <div className="mt-5 flex items-center gap-3">
              <a href="https://www.linkedin.com/in/amjid-kurmywal-9323133a8/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex h-9 w-9 items-center justify-center rounded-lg glass hover:text-primary-glow">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="https://www.instagram.com/amjidkrurmywal/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex h-9 w-9 items-center justify-center rounded-lg glass hover:text-primary-glow">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://www.facebook.com/profile.php?id=61595279667847" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="inline-flex h-9 w-9 items-center justify-center rounded-lg glass hover:text-primary-glow">
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground">
          <p>© 2025 Amjid Kurmywal. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-foreground">Privacy Policy</a>
            <a href="#" className="hover:text-foreground">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
