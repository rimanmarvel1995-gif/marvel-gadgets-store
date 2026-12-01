import { useId, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  CaretDown,
  ListBullets,
  SquaresFour,
} from "@phosphor-icons/react";
import { PRODUCTS } from "@/data/products";
import type { Category, Product } from "@/data/products";
import { formatNaira } from "@/constants";

type View = "grid" | "list";
type FilterId = Category | "all";

const EASE = [0.22, 1, 0.36, 1] as const;
const PILL_SPRING = { type: "spring", stiffness: 380, damping: 32 } as const;

const PICKS: Product[] = PRODUCTS.slice(0, 6);

const CATEGORY_LABEL: Record<Category, string> = {
  laptops: "Laptops",
  "mice-keyboards": "Mice & keyboards",
  headsets: "Headsets",
  speakers: "Speakers",
  "power-banks": "Power banks",
};

const PRESENT: Category[] = PICKS.reduce<Category[]>(
  (acc, product) =>
    acc.includes(product.category) ? acc : [...acc, product.category],
  [],
);

const VIEWS = [
  { id: "grid" as View, label: "Grid", Icon: SquaresFour },
  { id: "list" as View, label: "List", Icon: ListBullets },
];

const specLines = (product: Product) =>
  Object.entries(product.specs)
    .slice(0, 2)
    .map(([key, value]) => [key, value] as const);

type PickCardProps = {
  product: Product;
  view: View;
  index: number;
  expanded: boolean;
  onToggle: () => void;
};

function PickCard({ product, view, index, expanded, onToggle }: PickCardProps) {
  const reduce = useReducedMotion();
  const detailId = useId();
  const isGrid = view === "grid";
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  return (
    <motion.article
      layout={!reduce}
      initial={reduce ? false : { y: 16 }}
      animate={{
        y: 0,
        transition: {
          duration: 0.45,
          ease: EASE,
          delay: reduce ? 0 : Math.min(index, 5) * 0.05,
        },
      }}
      exit={reduce ? undefined : { opacity: 0, scale: 0.95 }}
      whileHover={reduce ? undefined : { y: -3 }}
      transition={{ duration: 0.35, ease: EASE }}
      className={`group relative rounded-xl border border-line bg-surface transition-colors hover:border-accent/45 ${
        isGrid ? "flex flex-col" : "flex flex-row items-stretch"
      }`}
    >
      <motion.button
        layout={!reduce}
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={detailId}
        className={`relative overflow-hidden bg-raised text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent ${
          isGrid ? "w-full rounded-t-xl" : "h-24 w-24 shrink-0 rounded-l-xl sm:h-28 sm:w-28"
        }`}
      >
        <span className="sr-only">
          {expanded
            ? `Hide details for ${product.name}`
            : `Show details for ${product.name}`}
        </span>
        <img
          src={product.image}
          alt={product.name}
          width={640}
          height={480}
          loading="lazy"
          className={`object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
            isGrid ? "h-44 w-full sm:h-48" : "h-full w-full"
          }`}
        />
        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-deal px-2 py-0.5 text-[13px] font-semibold text-[#20160a]">
            {`-${discount}%`}
          </span>
        )}
      </motion.button>

      <div
        className={`flex min-w-0 flex-1 flex-col ${isGrid ? "p-4" : "justify-center p-4 sm:p-5"}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent">
              {product.brand}
            </p>
            <h3 className="mt-1 font-display text-base font-semibold leading-snug text-ink sm:text-lg">
              {product.name}
            </h3>
            <div className="mt-2 flex flex-wrap items-baseline gap-2">
              <span className="font-display text-lg font-semibold text-ink">
                {formatNaira(product.price)}
              </span>
              {product.oldPrice ? (
                <span className="text-[13px] font-medium text-deal line-through">
                  {formatNaira(product.oldPrice)}
                </span>
              ) : null}
            </div>
          </div>

          <button
            type="button"
            onClick={onToggle}
            aria-expanded={expanded}
            aria-controls={detailId}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line bg-raised text-muted transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="sr-only">
              {expanded ? "Collapse details" : "Expand details"}
            </span>
            <motion.span
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: reduce ? 0 : 0.25, ease: EASE }}
              className="grid place-items-center"
            >
              <CaretDown size={15} weight="bold" />
            </motion.span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="detail"
              id={detailId}
              initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -4 }}
              transition={{ duration: reduce ? 0 : 0.24, ease: EASE }}
              className="mt-3 border-t border-line pt-3"
            >
              <dl className="space-y-1">
                {specLines(product).map(([label, value]) => (
                  <div key={label} className="flex items-baseline gap-3 text-sm">
                    <dt className="text-muted">{label}</dt>
                    <dd className="ml-auto text-right font-medium text-ink">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 text-[13px] text-muted">
                {product.stock > 0
                  ? `${product.stock} in stock, ships in 48 hours`
                  : "Out of stock, join the waitlist"}
              </p>
              <Link
                to={`/product/${product.id}`}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-ink"
              >
                View product
                <ArrowRight size={14} weight="bold" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 shadow-[0_22px_48px_-24px_rgba(6,182,212,0.55)] transition-opacity duration-300 group-hover:opacity-100"
      />
    </motion.article>
  );
}

export function InteractiveShowcase() {
  const reduce = useReducedMotion();
  const [view, setView] = useState<View>("grid");
  const [filter, setFilter] = useState<FilterId>("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const shown =
    filter === "all" ? PICKS : PICKS.filter((p) => p.category === filter);

  const filters: { id: FilterId; label: string }[] = [
    { id: "all", label: `All (${PICKS.length})` },
    ...PRESENT.map((category) => ({
      id: category as FilterId,
      label: `${CATEGORY_LABEL[category]} (${PICKS.filter((p) => p.category === category).length})`,
    })),
  ];

  return (
    <section id="quick-picks" className="border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <LayoutGroup>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent">
                Interactive showcase
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
                Quick picks, your way
              </h2>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-muted">
                Six picks from the current shelf. Flip the layout, narrow by
                category, and open any card for the spec line and live stock
                before you commit.
              </p>
            </div>

            <div
              role="group"
              aria-label="Card layout"
              className="inline-flex items-center gap-1 rounded-full border border-line bg-raised p-1"
            >
              {VIEWS.map((option) => {
                const active = view === option.id;
                const Icon = option.Icon;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setView(option.id)}
                    aria-pressed={active}
                    className={`relative inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      active ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {active &&
                      (reduce ? (
                        <span
                          aria-hidden
                          className="absolute inset-0 rounded-full bg-accent/20 ring-1 ring-accent/40"
                        />
                      ) : (
                        <motion.span
                          aria-hidden
                          layoutId="view-pill"
                          transition={PILL_SPRING}
                          className="absolute inset-0 rounded-full bg-accent/20 ring-1 ring-accent/40 will-change-transform"
                        />
                      ))}
                    <span className="relative flex items-center gap-1.5">
                      <Icon size={15} weight="bold" />
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-2">
            {filters.map((entry) => {
              const active = filter === entry.id;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => {
                    setFilter(entry.id);
                    setOpenId(null);
                  }}
                  aria-pressed={active}
                  className={`relative overflow-hidden rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    active
                      ? "border-accent/45 text-ink"
                      : "border-line text-muted hover:border-accent/35 hover:text-ink"
                  }`}
                >
                  {active &&
                    (reduce ? (
                      <span aria-hidden className="absolute inset-0 bg-accent/15" />
                    ) : (
                      <motion.span
                        aria-hidden
                        layoutId="filter-pill"
                        transition={PILL_SPRING}
                        className="absolute inset-0 bg-accent/15 will-change-transform"
                      />
                    ))}
                  <span className="relative">{entry.label}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            layout={!reduce}
            className={
              view === "grid"
                ? "mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
                : "mt-6 flex flex-col gap-3"
            }
          >
            <AnimatePresence mode="popLayout">
              {shown.map((product, index) => (
                <PickCard
                  key={product.id}
                  product={product}
                  view={view}
                  index={index}
                  expanded={openId === product.id}
                  onToggle={() =>
                    setOpenId((current) =>
                      current === product.id ? null : product.id,
                    )
                  }
                />
              ))}
            </AnimatePresence>
          </motion.div>

          <p className="mt-5 text-[13px] text-muted">
            {`Showing ${shown.length} of ${PICKS.length} picks · prices in NGN, VAT included`}
          </p>
        </LayoutGroup>
      </div>
    </section>
  );
}