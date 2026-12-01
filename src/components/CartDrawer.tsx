import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingCart,
  Trash,
  Truck,
  X,
} from "@phosphor-icons/react";
import { useCart } from "@/store/cart";
import { FREE_SHIPPING_THRESHOLD, formatNaira } from "@/constants";
import { CheckoutFlow } from "@/components/CheckoutFlow";

export function CartDrawer() {
  const {
    detailed,
    count,
    subtotal,
    shipping,
    total,
    isOpen,
    setQty,
    remove,
    closeCart,
  } = useCart();
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<"cart" | "checkout">("cart");

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [isOpen, closeCart]);

  useEffect(() => {
    if (!isOpen) setMode("cart");
  }, [isOpen]);

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCart}
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
            aria-hidden="true"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={
              reduce
                ? { duration: 0.15 }
                : { type: "spring", stiffness: 320, damping: 34 }
            }
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-line bg-surface shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingCart size={18} weight="bold" className="text-accent" />
                <h2 className="font-display text-lg font-semibold text-ink">
                  {mode === "checkout" ? "Checkout" : `Your cart (${count})`}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="grid h-9 w-9 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-accent/50 hover:text-ink"
              >
                <X size={16} weight="bold" />
              </button>
            </div>

            {mode === "checkout" ? (
              <CheckoutFlow onCancel={() => setMode("cart")} />
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-4">
                  {detailed.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
                      <span className="grid h-14 w-14 place-items-center rounded-full bg-raised text-muted ring-1 ring-line">
                        <ShoppingCart size={24} />
                      </span>
                      <p className="font-display text-lg font-semibold text-ink">
                        Your cart is empty
                      </p>
                      <p className="max-w-[26ch] text-base text-muted">
                        Add a laptop, deck or headset and it will show up here.
                      </p>
                      <button
                        type="button"
                        onClick={closeCart}
                        className="mt-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-[#04141a] transition-colors hover:bg-accent/85"
                      >
                        Continue shopping
                      </button>
                    </div>
                  ) : (
                    <ul className="space-y-4">
                      {detailed.map(({ line, product }) => (
                        <li
                          key={product.id}
                          className="flex gap-3 rounded-xl border border-line bg-canvas p-3"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            width={80}
                            height={80}
                            loading="lazy"
                            className="h-20 w-20 shrink-0 rounded-lg object-cover ring-1 ring-line"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-[13px] uppercase tracking-wide text-muted">
                              {product.brand}
                            </p>
                            <p className="truncate text-base font-medium text-ink">
                              {product.name}
                            </p>
                            <div className="mt-2 flex items-center justify-between gap-2">
                              <div className="flex items-center rounded-lg border border-line bg-surface">
                                <button
                                  type="button"
                                  onClick={() => setQty(product.id, line.qty - 1)}
                                  disabled={line.qty <= 1}
                                  aria-label={`Decrease quantity of ${product.name}`}
                                  className="grid h-9 w-9 place-items-center text-muted transition-colors hover:text-ink disabled:opacity-40"
                                >
                                  <Minus size={14} weight="bold" />
                                </button>
                                <span className="w-8 text-center text-sm font-medium text-ink">
                                  {line.qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setQty(product.id, line.qty + 1)}
                                  disabled={line.qty >= product.stock}
                                  aria-label={`Increase quantity of ${product.name}`}
                                  className="grid h-9 w-9 place-items-center text-muted transition-colors hover:text-ink disabled:opacity-40"
                                >
                                  <Plus size={14} weight="bold" />
                                </button>
                              </div>
                              <p className="text-base font-semibold text-ink">
                                {formatNaira(product.price * line.qty)}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => remove(product.id)}
                            aria-label={`Remove ${product.name} from cart`}
                            className="self-start rounded-md p-1.5 text-muted transition-colors hover:text-deal"
                          >
                            <Trash size={16} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {detailed.length > 0 && (
                  <div className="border-t border-line bg-canvas/60 px-5 py-4">
                    <p className="mb-3 flex items-center gap-2 text-[13px] text-muted">
                      <Truck size={16} className="text-accent" />
                      {remaining > 0
                        ? `Add ${formatNaira(remaining)} more for free shipping.`
                        : "Free shipping unlocked on this order."}
                    </p>
                    <dl className="space-y-1.5 text-sm">
                      <div className="flex justify-between text-muted">
                        <dt>Subtotal</dt>
                        <dd className="text-ink">{formatNaira(subtotal)}</dd>
                      </div>
                      <div className="flex justify-between text-muted">
                        <dt>Shipping</dt>
                        <dd className="text-ink">
                                                     {shipping === 0 ? "Free" : formatNaira(shipping)}
                        </dd>
                      </div>
                      <div className="flex justify-between border-t border-line pt-2 text-base font-semibold text-ink">
                        <dt>Total</dt>
                        <dd>{formatNaira(total)}</dd>
                      </div>
                    </dl>
                    <button
                      type="button"
                      onClick={() => setMode("checkout")}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-base font-semibold text-[#04141a] transition-colors hover:bg-accent/85"
                    >
                      Checkout
                      <ArrowRight size={16} weight="bold" />
                    </button>
                    <button
                      type="button"
                      onClick={closeCart}
                      className="mt-2 w-full rounded-lg px-4 py-2 text-sm text-muted transition-colors hover:text-ink"
                    >
                      Keep shopping
                    </button>
                  </div>
                )}
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}