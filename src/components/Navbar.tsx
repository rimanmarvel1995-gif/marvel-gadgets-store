import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  List,
  MagnifyingGlass,
  ShoppingCart,
  X,
} from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BRAND, NAV_LINKS, PROMO_LINE } from "@/constants";
import { Logo } from "@/components/Logo";
import { useCart } from "@/store/cart";

export function Navbar() {
  const { count, openCart } = useCart();
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const term = query.trim();
    navigate(term ? `/catalog?q=${encodeURIComponent(term)}` : "/catalog");
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-md">
      <div className="border-b border-line/70 bg-surface/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 sm:px-8">
          <p className="text-[13px] leading-snug text-muted">
            <span className="font-medium text-accent">Semana de ofertas</span>{" "}
            <span className="hidden sm:inline">— </span>
            {PROMO_LINE}
          </p>
          <Link
            to="/catalog?deal=1"
            className="hidden shrink-0 text-[13px] font-medium text-ink underline decoration-accent/60 decoration-1 underline-offset-4 transition-colors hover:text-accent sm:block"
          >
            Ver ofertas
          </Link>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center gap-3 px-5 py-3 sm:px-8 lg:gap-6">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5"
          aria-label={`${BRAND} — página inicial`}
        >
          <Logo markSize={36} />
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Categorias">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-surface hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <form
          onSubmit={submitSearch}
          role="search"
          className="relative ml-auto hidden w-full max-w-xs items-center md:flex"
        >
          <label htmlFor="site-search" className="sr-only">
            Buscar produtos
          </label>
          <MagnifyingGlass
            size={16}
            className="pointer-events-none absolute left-3 text-muted"
          />
          <input
            id="site-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Busque notebooks, headsets…"
            className="w-full rounded-lg border border-line bg-surface py-2 pl-9 pr-3 text-base text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none md:text-sm"
          />
        </form>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <button
            type="button"
            onClick={openCart}
            className="relative flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium text-ink transition-colors hover:border-accent/50 hover:bg-raised"
            aria-label={`Abrir carrinho, ${count} ${count === 1 ? "item" : "itens"}`}
          >
            <ShoppingCart size={18} weight="bold" className="text-accent" />
            <span className="hidden sm:inline">Carrinho</span>
            <span className="grid min-w-5 place-items-center rounded-full bg-accent px-1.5 py-0.5 text-[13px] font-semibold leading-none text-[#04141a]">
              {count}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-surface text-ink transition-colors hover:border-accent/50 xl:hidden"
          >
            {open ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="border-t border-line bg-surface xl:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-4 px-5 py-5 sm:px-8">
              <form onSubmit={submitSearch} role="search" className="relative flex items-center">
                <label htmlFor="mobile-search" className="sr-only">
                  Buscar produtos
                </label>
                <MagnifyingGlass
                  size={16}
                  className="pointer-events-none absolute left-3 text-muted"
                />
                <input
                  id="mobile-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Buscar produtos"
                  className="w-full rounded-lg border border-line bg-canvas py-2.5 pl-9 pr-3 text-base text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                />
              </form>
              <ul className="divide-y divide-line">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      onClick={() => setOpen(false)}
                      className="block py-3 text-base text-ink transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}