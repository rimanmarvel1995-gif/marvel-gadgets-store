import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { PRODUCTS, type Product } from "@/data/products";
import {
  CART_STORAGE_KEY,
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_FLAT,
} from "@/constants";

export type CartLine = { productId: string; qty: number };
export type DetailedLine = { line: CartLine; product: Product };

type CartContextValue = {
  items: CartLine[];
  detailed: DetailedLine[];
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
  isOpen: boolean;
  add: (productId: string, qty?: number) => void;
  setQty: (productId: string, qty: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function readStored(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((entry) => {
      if (typeof entry !== "object" || entry === null) return [];
      const record = entry as Record<string, unknown>;
      const productId = typeof record.productId === "string" ? record.productId : null;
      const qty = typeof record.qty === "number" ? Math.floor(record.qty) : 0;
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product || qty < 1) return [];
      return [{ productId: product.id, qty: Math.min(qty, product.stock) }];
    });
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>(() => readStored());
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable — cart stays in memory for this session */
    }
  }, [items]);

  const add = useCallback((productId: string, qty = 1) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    if (product.stock <= 0) {
      toast.error(`${product.name} is out of stock.`);
      return;
    }
    setItems((current) => {
      const existing = current.find((line) => line.productId === productId);
      if (!existing) {
        return [...current, { productId, qty: Math.min(qty, product.stock) }];
      }
      return current.map((line) =>
        line.productId === productId
          ? { ...line, qty: Math.min(line.qty + qty, product.stock) }
          : line,
      );
    });
    toast.success(`${product.name} added to cart.`);
  }, []);

  const setQty = useCallback((productId: string, qty: number) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const next = Math.max(1, Math.min(qty, product.stock));
    setItems((current) =>
      current.map((line) =>
        line.productId === productId ? { ...line, qty: next } : line,
      ),
    );
  }, []);

  const remove = useCallback((productId: string) => {
    setItems((current) => current.filter((line) => line.productId !== productId));
  }, []);

  const clear = useCallback(() => setItems([]), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CartContextValue>(() => {
    const detailed: DetailedLine[] = items.flatMap((line) => {
      const product = PRODUCTS.find((p) => p.id === line.productId);
      return product ? [{ line, product }] : [];
    });
    const subtotal = detailed.reduce(
      (sum, entry) => sum + entry.product.price * entry.line.qty,
      0,
    );
    const count = detailed.reduce((sum, entry) => sum + entry.line.qty, 0);
    const shipping =
      subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;
    return {
      items,
      detailed,
      count,
      subtotal,
      shipping,
      total: subtotal + shipping,
      isOpen,
      add,
      setQty,
      remove,
      clear,
      openCart,
      closeCart,
    };
  }, [items, isOpen, add, setQty, remove, clear, openCart, closeCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}