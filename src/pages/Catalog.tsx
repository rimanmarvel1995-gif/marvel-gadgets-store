import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowCounterClockwise,
  CaretDown,
  Faders,
  Plus,
  ShoppingCart,
} from "@phosphor-icons/react";
import {
  BRANDS,
  CATEGORIES,
  PRODUCTS,
  type Category,
  type Connection,
  type Product,
} from "@/data/products";
import { useCart } from "@/store/cart";
import { formatNaira } from "@/constants";
import { cn } from "@/lib/utils";

function stockLabel(product: Product) {
  if (product.stock === 0) {
    return { text: "Esgotado", tone: "text-deal" };
  }
  if (product.stock <= 3) {
    return { text: `Últimas ${product.stock} unidades`, tone: "text-deal" };
  }
  return { text: "Em estoque", tone: "text-accent" };
}

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const reduce = useReducedMotion();
  const soldOut = product.stock === 0;
  const stock = stockLabel(product);

  return (
    <motion.article
      layout
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 28 }}
      className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-[0_1px_0_rgba(255,255,255,0.04)] transition-colors hover:border-accent/40"
    >
      <Link
        to={`/product/${product.id}`}
        className="block focus-visible:outline-none"
        aria-label={`Ver ${product.name}`}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-raised">
          <img
            src={product.image}
            alt={product.name}
            width={800}
            height={600}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
          />
          {product.deal && (
            <span className="absolute left-3 top-3 rounded bg-deal px-2 py-1 text-[13px] font-semibold text-[#1a1206]">
              Oferta
            </span>
          )}
          {soldOut && (
            <span className="absolute right-3 top-3 rounded bg-black/75 px-2 py-1 text-[13px] font-medium text-ink">
              Esgotado
            </span>
          )}
        </div>
        <div className="px-4 pt-4">
          <p className="text-[13px] uppercase tracking-[0.1em] text-muted">
            {product.brand}
          </p>
          <h3 className="mt-1 font-display text-base font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
            {product.name}
          </h3>
        </div>
      </Link>

      <div className="mt-auto px-4 pb-4 pt-3">
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-semibold text-ink">
            {formatNaira(product.price)}
          </span>
          {product.oldPrice && (
            <span className="text-sm text-muted line-through">
              {formatNaira(product.oldPrice)}
            </span>
          )}
        </div>
        <p className={cn("mt-1 text-[13px] font-medium", stock.tone)}>{stock.text}</p>
        <button
          type="button"
          onClick={() => add(product.id)}
          disabled={soldOut}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-line bg-canvas px-3 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent/60 hover:bg-accent/10 hover:text-accent disabled:cursor-not-allowed disabled:border-line disabled:bg-surface disabled:text-muted"
        >
          <Plus size={15} weight="bold" />
          {soldOut ? "Esgotado" : "Adicionar ao carrinho"}
        </button>
      </div>
    </motion.article>
  );
}

type FilterProps = {
  category: string;
  brand: string;
  conn: string;
  onCategory: (value: string) => void;
  onBrand: (value: string) => void;
  onConn: (value: string) => void;
};

function FilterPanel({
  category,
  brand,
  conn,
  onCategory,
  onBrand,
  onConn,
}: FilterProps) {
  const categoryProducts = category
    ? PRODUCTS.filter((product) => product.category === (category as Category))
    : PRODUCTS;
  const visibleBrands = BRANDS.filter((entry) =>
    categoryProducts.some((product) => product.brand === entry),
  );
  const showConn = category !== "laptops" && category !== "power-banks";

  return (
    <div className="space-y-6">
      <div>
                  <p className="mb-2.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">
            Categoria
          </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onCategory("")}
            aria-pressed={category === ""}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm transition-colors",
              category === ""
                ? "border-accent bg-accent/15 text-accent"
                : "border-line bg-canvas text-muted hover:border-accent/40 hover:text-ink",
            )}
          >
            Todas
          </button>
          {CATEGORIES.map((entry) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => onCategory(entry.id)}
              aria-pressed={category === entry.id}
              className={cn(
                "rounded-full border px-3 py-1.5 text-sm transition-colors",
                category === entry.id
                  ? "border-accent bg-accent/15 text-accent"
                  : "border-line bg-canvas text-muted hover:border-accent/40 hover:text-ink",
              )}
            >
              {entry.short}
            </button>
          ))}
        </div>
      </div>

      {visibleBrands.length > 1 && (
        <div>
          <p className="mb-2.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">
            Marca
          </p>
          <ul className="space-y-1">
            {visibleBrands.map((entry) => {
              const active = brand === entry.toLowerCase();
              return (
                <li key={entry}>
                  <button
                    type="button"
                    onClick={() => onBrand(active ? "" : entry.toLowerCase())}
                    aria-pressed={active}
                    className={cn(
                      "flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-sm transition-colors",
                      active
                        ? "bg-accent/10 text-accent"
                        : "text-muted hover:bg-canvas hover:text-ink",
                    )}
                  >
                    {entry}
                    <span className="text-[13px] text-muted">
                      {categoryProducts.filter((p) => p.brand === entry).length}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {showConn && (
        <div>
          <p className="mb-2.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">
            Conexão
          </p>
          <div className="flex gap-2">
            {[
              { value: "", label: "Todas" },
              { value: "wired", label: "Com fio" },
              { value: "wireless", label: "Sem fio" },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => onConn(option.value)}
                aria-pressed={conn === option.value}
                className={cn(
                  "flex-1 rounded-md border px-2 py-1.5 text-sm transition-colors",
                  conn === option.value
                    ? "border-accent bg-accent/15 text-accent"
                    : "border-line bg-canvas text-muted hover:border-accent/40 hover:text-ink",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Catalog() {
  const [params, setParams] = useSearchParams();
  const reduce = useReducedMotion();

  const category = params.get("category") ?? "";
  const brand = params.get("brand") ?? "";
  const conn = params.get("conn") ?? "";
  const query = params.get("q") ?? "";
  const dealOnly = params.get("deal") === "1";
  const sort = params.get("sort") ?? "featured";

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next);
  };

  const reset = () => setParams(new URLSearchParams());

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (category && product.category !== (category as Category)) return false;
      if (brand && product.brand.toLowerCase() !== brand) return false;
      if (conn && product.connection !== (conn as Connection)) return false;
      if (dealOnly && !product.deal) return false;
      if (term) {
        const haystack = [
          product.name,
          product.brand,
          product.description,
          ...Object.values(product.specs),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      return true;
    });
    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    if (sort === "name") return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [category, brand, conn, dealOnly, query, sort]);

  const activeChips = [
    category && {
      key: "category",
      label: CATEGORIES.find((c) => c.id === category)?.short ?? category,
    },
    brand && { key: "brand", label: BRANDS.find((b) => b.toLowerCase() === brand) ?? brand },
    conn && { key: "conn", label: conn === "wired" ? "Com fio" : "Sem fio" },
    dealOnly && { key: "deal", label: "Só ofertas" },
    query && { key: "q", label: `“${query}”` },
  ].filter(Boolean) as { key: string; label: string }[];

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
      <header>
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent">
          Catálogo
        </p>
        <h1 className="mt-2 font-display text-[clamp(2rem,4.4vw,3rem)] font-semibold leading-tight text-ink">
          {category
            ? (CATEGORIES.find((c) => c.id === category)?.label ?? "Todos os produtos")
            : "Todos os aparelhos da loja"}
        </h1>
        <p className="mt-2 max-w-2xl text-base text-muted">
          Filtre por categoria, marca e conexão. Estoque e preços se atualizam na
          hora conforme você afina a lista.
        </p>
      </header>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        <div className="lg:w-64 lg:shrink-0">
          <details className="rounded-xl border border-line bg-surface lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
              <span className="flex items-center gap-2">
                <Faders size={16} className="text-accent" />
                Filtros
              </span>
              <CaretDown size={14} className="text-muted" />
            </summary>
            <div className="border-t border-line p-4">
              <FilterPanel
                category={category}
                brand={brand}
                conn={conn}
                onCategory={(value) => update("category", value)}
                onBrand={(value) => update("brand", value)}
                onConn={(value) => update("conn", value)}
              />
            </div>
          </details>

          <div className="hidden rounded-xl border border-line bg-surface p-4 lg:block">
            <FilterPanel
              category={category}
              brand={brand}
              conn={conn}
              onCategory={(value) => update("category", value)}
              onBrand={(value) => update("brand", value)}
              onConn={(value) => update("conn", value)}
            />
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
            <p className="text-sm text-muted" aria-live="polite">
              <span className="font-semibold text-ink">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "produto" : "produtos"}
            </p>
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-[13px] text-muted">
                Ordenar por
              </label>
              <select
                id="sort"
                value={sort}
                onChange={(event) => update("sort", event.target.value)}
                className="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
              >
                <option value="featured">Destaques</option>
                <option value="price-asc">Preço: menor para maior</option>
                <option value="price-desc">Preço: maior para menor</option>
                <option value="name">Nome A–Z</option>
              </select>
            </div>
          </div>

          {activeChips.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => update(chip.key, "")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[13px] text-accent transition-colors hover:bg-accent/20"
                >
                  {chip.label}
                  <span aria-hidden="true">×</span>
                  <span className="sr-only">Remover filtro</span>
                </button>
              ))}
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 px-2 py-1 text-[13px] text-muted transition-colors hover:text-ink"
              >
                <ArrowCounterClockwise size={14} />
                Limpar filtros
              </button>
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="mt-10 rounded-xl border border-line bg-surface px-6 py-14 text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-raised text-muted ring-1 ring-line">
                <ShoppingCart size={22} />
              </span>
              <h2 className="mt-4 font-display text-xl font-semibold text-ink">
                Nenhum produto com esses filtros
              </h2>
              <p className="mx-auto mt-2 max-w-sm text-base text-muted">
                Tente outra marca ou outro tipo de conexão — ou limpe os filtros para
                ver todos os {PRODUCTS.length} produtos.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-[#04141a] transition-colors hover:bg-accent/85"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {filtered.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="flex"
                  >
                    <div className="flex w-full [&>article]:w-full">
                      <ProductCard product={product} />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </main>
  );
}

export { stockLabel };