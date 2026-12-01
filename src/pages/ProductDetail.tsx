import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Warning,
} from "@phosphor-icons/react";
import { CATEGORIES, PRODUCTS, getProduct } from "@/data/products";
import { ProductCard } from "@/pages/Catalog";
import { useCart } from "@/store/cart";
import {
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_FLAT,
  formatNaira,
} from "@/constants";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = getProduct(id);
  const { add } = useCart();
  const reduce = useReducedMotion();
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
        <h1 className="font-display text-3xl font-semibold text-ink">
          That product is not in the catalog
        </h1>
        <p className="mt-3 text-base text-muted">
          The link may be out of date. Browse the full catalog to find what you need.
        </p>
        <Link
          to="/catalog"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-[#04141a] transition-colors hover:bg-accent/85"
        >
          Back to catalog
          <ArrowRight size={16} weight="bold" />
        </Link>
      </main>
    );
  }

  const categoryLabel =
    CATEGORIES.find((entry) => entry.id === product.category)?.label ?? "Catalog";
  const soldOut = product.stock === 0;
  const low = product.stock > 0 && product.stock <= 3;

  const related = [
    ...PRODUCTS.filter(
      (entry) => entry.category === product.category && entry.id !== product.id,
    ),
    ...PRODUCTS.filter(
      (entry) => entry.category !== product.category && entry.deal,
    ),
  ].slice(0, 3);

  return (
    <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:py-12">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
        <Link to="/" className="transition-colors hover:text-ink">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          to={`/catalog?category=${product.category}`}
          className="transition-colors hover:text-ink"
        >
          {categoryLabel}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <motion.div
          initial={reduce ? undefined : { scale: 1.02 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
          className="overflow-hidden rounded-2xl border border-line bg-surface"
        >
          <img
            src={product.image}
            alt={product.name}
            width={1200}
            height={900}
            loading="eager"
            fetchPriority="high"
            className="aspect-[4/3] w-full object-cover"
          />
        </motion.div>

        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent">
            {product.brand}
          </p>
          <h1 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-semibold leading-tight text-ink">
            {product.name}
          </h1>

          <div className="mt-4 flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-semibold text-ink">
              {formatNaira(product.price)}
            </span>
            {product.oldPrice && (
              <>
                <span className="text-lg text-muted line-through">
                  {formatNaira(product.oldPrice)}
                </span>
                <span className="rounded bg-deal/15 px-2 py-1 text-[13px] font-semibold text-deal">
                  Save {formatNaira(product.oldPrice - product.price)}
                </span>
              </>
            )}
          </div>

          <p
            className={`mt-3 flex items-center gap-2 text-sm font-medium ${
              soldOut || low ? "text-deal" : "text-accent"
            }`}
          >
            {soldOut || low ? (
              <Warning size={16} weight="bold" />
            ) : (
              <CheckCircle size={16} weight="bold" />
            )}
            {soldOut
              ? "Out of stock"
              : low
                ? `Low stock — only ${product.stock} left`
                : `In stock — ${product.stock} ready to ship`}
          </p>

          <p className="mt-4 text-base leading-relaxed text-muted">
            {product.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-lg border border-line bg-surface">
              <button
                type="button"
                onClick={() => setQty((value) => Math.max(1, value - 1))}
                disabled={qty <= 1}
                aria-label="Decrease quantity"
                className="grid h-11 w-11 place-items-center text-muted transition-colors hover:text-ink disabled:opacity-40"
              >
                <Minus size={15} weight="bold" />
              </button>
              <span className="w-10 text-center text-base font-semibold text-ink">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((value) => Math.min(product.stock, value + 1))}
                disabled={soldOut || qty >= product.stock}
                aria-label="Increase quantity"
                className="grid h-11 w-11 place-items-center text-muted transition-colors hover:text-ink disabled:opacity-40"
              >
                <Plus size={15} weight="bold" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => add(product.id, qty)}
              disabled={soldOut}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-base font-semibold text-[#04141a] transition-colors hover:bg-accent/85 disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted disabled:ring-1 disabled:ring-line"
            >
              <ShoppingCart size={18} weight="bold" />
              {soldOut ? "Out of stock" : "Add to cart"}
            </button>
          </div>

          <dl className="mt-6 grid gap-3 border-t border-line pt-5 text-sm text-muted sm:grid-cols-2">
            <div className="flex items-start gap-2">
              <Truck size={18} className="mt-0.5 shrink-0 text-accent" />
              <div>
                <dt className="font-medium text-ink">Shipping</dt>
                <dd>
                  {`Free over ${formatNaira(FREE_SHIPPING_THRESHOLD)}, otherwise ${formatNaira(
                    SHIPPING_FLAT,
                  )} flat.`}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-accent" />
              <div>
                <dt className="font-medium text-ink">Warranty</dt>
                <dd>2 years, batteries and switches included.</dd>
              </div>
            </div>
          </dl>

          <div className="mt-8">
            <h2 className="font-display text-lg font-semibold text-ink">
              Specifications
            </h2>
            <table className="mt-3 w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                Technical specifications for {product.name}
              </caption>
              <tbody>
                {Object.entries(product.specs).map(([key, value], index) => (
                  <tr
                    key={key}
                    className={index % 2 === 0 ? "bg-surface" : "bg-transparent"}
                  >
                    <th
                      scope="row"
                      className="w-2/5 border-b border-line px-3 py-2.5 font-medium text-muted"
                    >
                      {key}
                    </th>
                    <td className="border-b border-line px-3 py-2.5 text-ink">
                      {value}
                    </td>
                  </tr>
                ))}
                {product.connection && (
                  <tr className="bg-surface">
                    <th
                      scope="row"
                      className="border-b border-line px-3 py-2.5 font-medium text-muted"
                    >
                      Connection
                    </th>
                    <td className="border-b border-line px-3 py-2.5 capitalize text-ink">
                      {product.connection}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <Link
            to={`/catalog?category=${product.category}`}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-ink"
          >
            <ArrowLeft size={15} weight="bold" />
            Back to catalog
          </Link>
        </div>
      </div>

      <section className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold text-ink">
            You might also need
          </h2>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-ink"
          >
            Browse all products
            <ArrowRight size={15} weight="bold" />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((entry) => (
            <ProductCard key={entry.id} product={entry} />
          ))}
        </div>
      </section>
    </main>
  );
}