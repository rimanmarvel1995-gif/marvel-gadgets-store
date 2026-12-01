import { Suspense, lazy, useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { BrandLoader } from "@/components/BrandLoader";
import { Logo } from "@/components/Logo";
import { CartProvider } from "@/store/cart";
import {
  BRAND,
  FREE_SHIPPING_THRESHOLD,
  NAV_LINKS,
  PROMO_LINE,
  formatNaira,
} from "@/constants";
import Home from "@/pages/Home";

const Catalog = lazy(() => import("@/pages/Catalog"));
const ProductDetail = lazy(() => import("@/pages/ProductDetail"));

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, search]);
  return null;
}

function Footer() {
  return (
    <footer className="border-t border-line bg-surface/50">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <Logo markSize={36} />
            <p className="mt-3 text-base leading-relaxed text-muted">
              {PROMO_LINE}
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">
                Shop
              </p>
              <ul className="mt-3 space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-muted transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">
                Support
              </p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li>30-day returns</li>
                <li>2-year warranty</li>
                <li>Free shipping over {formatNaira(FREE_SHIPPING_THRESHOLD)}</li>
                <li>Simulated storefront demo</li>
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-8 border-t border-line pt-5 text-[13px] text-muted">
          © {new Date().getFullYear()} {BRAND}. Products, brands and prices are
          fictional and shown for demonstration only.
        </p>
      </div>
    </footer>
  );
}

function AppShell() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <ScrollToTop />
      <Navbar />
      <div className="flex-1">
        <Suspense fallback={<BrandLoader />}>
          <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route
            path="*"
            element={
              <main className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
                <h1 className="font-display text-3xl font-semibold text-ink">
                  Page not found
                </h1>
                <p className="mt-3 text-base text-muted">
                  That page does not exist. Head back to the storefront to keep
                  browsing.
                </p>
                <Link
                  to="/"
                  className="mt-6 inline-block rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-[#04141a] transition-colors hover:bg-accent/85"
                >
                  Back to home
                </Link>
              </main>
            }
          />
          </Routes>
        </Suspense>
      </div>
      <Footer />
      <CartDrawer />
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <AppShell />
      <Toaster richColors position="bottom-right" closeButton theme="dark" />
    </CartProvider>
  );
}

export default App;