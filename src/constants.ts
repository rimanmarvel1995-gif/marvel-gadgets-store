export const BRAND = "Marvel Gadgets";

/** Formats a whole-naira amount, e.g. 1950000 → ₦1,950,000. */
export const formatNaira = (value: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(value);

/** Flat delivery fee applied below the free-delivery threshold (NGN). */
export const SHIPPING_FLAT = 3500;

/** Orders at or above this subtotal ship free (NGN). */
export const FREE_SHIPPING_THRESHOLD = 150000;

export const PROMO_LINE = `Free 2-day shipping on orders over ${formatNaira(
  FREE_SHIPPING_THRESHOLD,
)} — 30-day returns, 2-year warranty.`;

export const CART_STORAGE_KEY = "mg-cart";

export type NavLink = { label: string; href: string };

export const NAV_LINKS: NavLink[] = [
  { label: "Notebooks", href: "/catalog?category=laptops" },
  { label: "Mice & Keyboards", href: "/catalog?category=mice-keyboards" },
  { label: "Headsets", href: "/catalog?category=headsets" },
  { label: "Speakers", href: "/catalog?category=speakers" },
  { label: "Power Banks", href: "/catalog?category=power-banks" },
  { label: "All products", href: "/catalog" },
];

export const HERO_IMAGE =
  "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/generated-images/f783946e-ce85-4fb7-b6ea-9dfe45beaebe/marvel-gadgets-hero-83981cfc-1796145869714.webp";