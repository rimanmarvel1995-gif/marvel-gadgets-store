import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowCounterClockwise,
  ArrowRight,
  BatteryCharging,
  Headphones,
  Keyboard,
  Laptop,
  ShieldCheck,
  SpeakerHigh,
  Truck,
} from "@phosphor-icons/react";
import { CATEGORIES, DEALS, PRODUCTS, categoryCount } from "@/data/products";
import { InteractiveShowcase } from "@/components/InteractiveShowcase";
import { ProductCard } from "@/pages/Catalog";
import {
  FREE_SHIPPING_THRESHOLD,
  HERO_IMAGE,
  formatNaira,
} from "@/constants";

const CATEGORY_ICON = {
  laptops: Laptop,
  "mice-keyboards": Keyboard,
  headsets: Headphones,
  speakers: SpeakerHigh,
  "power-banks": BatteryCharging,
} as const;

const EASE = [0.22, 1, 0.36, 1] as const;

const TRUST = [
  {
    icon: Truck,
    title: "Free 2-day shipping",
    body: `Every order over ${formatNaira(FREE_SHIPPING_THRESHOLD)} arrives with no shipping fee.`,
  },
  {
    icon: ArrowCounterClockwise,
    title: "30 days to return",
    body: "Open the box and test it for a month. If it does not fit your desk, we refund it.",
  },
  {
    icon: ShieldCheck,
    title: "2-year warranty",
    body: "Every device carries two years of coverage, battery included.",
  },
];

export default function Home() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
  };
  const item = {
    hidden: { y: reduce ? 0 : 22 },
    show: { y: 0, transition: { duration: 0.7, ease: EASE } },
  };

  return (
    <main>
      <section className="relative isolate overflow-hidden border-b border-line">
        <motion.img
          src={HERO_IMAGE}
          alt="Dark desk with a running laptop, a mechanical keyboard and a headset stacked beside it under cyan light"
          width={1920}
          height={1080}
          loading="eager"
          fetchPriority="high"
          initial={reduce ? undefined : { scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: EASE }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10"
          aria-hidden="true"
        />

        <motion.div
          variants={container}
          initial={reduce ? "show" : "hidden"}
          animate="show"
          className="relative mx-auto flex min-h-[76vh] max-w-7xl flex-col justify-center px-5 py-24 sm:px-8 lg:min-h-[84vh]"
        >
          <motion.p
            variants={item}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-deal/40 bg-deal/15 px-3.5 py-1.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-deal"
          >
            Deal week · up to 32% off
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-5 max-w-3xl font-display text-[clamp(2.75rem,6.4vw,4.5rem)] font-semibold leading-[1.03] text-white"
          >
            Gear that keeps up with your pace.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-lg leading-relaxed text-white/85"
          >
            Laptops, mechanical keyboards, headsets, speakers and power banks —
            with the full spec sheet, tested units and pricing built for people
            who use them all day.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/catalog?deal=1"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-base font-semibold text-[#04141a] transition-colors hover:bg-accent/85"
            >
              Shop deals
              <ArrowRight size={17} weight="bold" />
            </Link>
            <Link
              to="/catalog"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-base font-medium text-white backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-white/10"
            >
              Browse all {PRODUCTS.length} products
            </Link>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-sm text-white/70"
          >
            <div>
              <dt className="sr-only">Minimum order for free shipping</dt>
              <dd>
                Free shipping over{" "}
                <span className="font-semibold text-white">
                  {formatNaira(FREE_SHIPPING_THRESHOLD)}
                </span>
              </dd>
            </div>
            <div>
              <dt className="sr-only">Return window</dt>
              <dd>30 days to return, no questions asked</dd>
            </div>
            <div>
              <dt className="sr-only">Warranty</dt>
              <dd>2-year warranty on every device</dd>
            </div>
          </motion.dl>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent">
              Shop by category
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
              {CATEGORIES.length} categories, {PRODUCTS.length} products
            </h2>
          </div>
          <p className="max-w-sm text-base text-muted">
            Every listing carries the full spec sheet, live stock and an honest
            price — no bundle hiding the real cost.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
          {CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICON[category.id];
            return (
              <Link
                key={category.id}
                to={`/catalog?category=${category.id}`}
                className="group flex flex-col justify-between gap-6 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-accent/45 hover:bg-raised"
              >
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-accent/10 text-accent ring-1 ring-accent/25 transition-transform duration-300 group-hover:scale-110">
                  <Icon size={22} weight="bold" />
                </span>
                <span>
                  <span className="block font-display text-lg font-semibold text-ink">
                    {category.label}
                  </span>
                  <span className="mt-1 block text-[13px] text-muted">
                    {categoryCount(category.id)} products
                  </span>
                  <span className="mt-3 hidden text-sm leading-relaxed text-muted sm:block">
                    {category.blurb}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <InteractiveShowcase />

      <section className="border-y border-line bg-surface/40">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-deal">
                Best deals this week
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
                {DEALS.length} price drops, no fine print
              </h2>
            </div>
            <Link
              to="/catalog?deal=1"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-ink"
            >
              See all deals
              <ArrowRight size={16} weight="bold" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DEALS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-6 rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:grid-cols-3">
          {TRUST.map((entry) => {
            const Icon = entry.icon;
            return (
              <div key={entry.title} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-raised text-accent ring-1 ring-line">
                  <Icon size={20} />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-ink">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-base leading-relaxed text-muted">
                    {entry.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}