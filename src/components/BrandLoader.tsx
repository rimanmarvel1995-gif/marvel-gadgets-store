import { motion, useReducedMotion } from "framer-motion";
import { BRAND } from "@/constants";
import { LogoMark } from "@/components/Logo";

/**
 * Route-level loading state. Sits inside the page area (never a fullscreen
 * curtain) so navigation chrome stays usable and `/` keeps rendering eagerly.
 */
export function BrandLoader() {
  const reduce = useReducedMotion();

  return (
    <div
      role="status"
      aria-label={`Loading ${BRAND}`}
      className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-5 py-16 text-center"
    >
      <motion.div
        animate={
          reduce
            ? undefined
            : { scale: [1, 1.07, 1], opacity: [0.88, 1, 0.88] }
        }
        transition={
          reduce
            ? undefined
            : { duration: 1.6, ease: "easeInOut", repeat: Infinity }
        }
      >
        <LogoMark size={48} />
      </motion.div>
      <p className="text-[13px] text-muted">{`Loading ${BRAND}…`}</p>
      <span className="sr-only">Loading</span>
    </div>
  );
}