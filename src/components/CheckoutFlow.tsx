import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle,
  ShieldCheck,
} from "@phosphor-icons/react";
import { useCart } from "@/store/cart";
import { formatNaira } from "@/constants";

const STEPS = ["Shipping", "Payment", "Confirmed"];

const field =
  "w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-base text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none";
const label = "mb-1.5 block text-[13px] font-medium text-muted";

type Snapshot = {
  orderNumber: string;
  total: number;
  lines: { name: string; qty: number }[];
};

export function CheckoutFlow({ onCancel }: { onCancel: () => void }) {
  const { detailed, total, clear, closeCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);

  const placeOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const orderNumber = `MG-${Math.floor(100000 + Math.random() * 899999)}`;
    setSnapshot({
      orderNumber,
      total,
      lines: detailed.map(({ line, product }) => ({
        name: product.name,
        qty: line.qty,
      })),
    });
    clear();
    setStep(2);
  };

  const finish = () => {
    closeCart();
    setStep(0);
    setSnapshot(null);
    navigate("/catalog");
  };

  return (
    <div className="flex flex-1 flex-col overflow-y-auto px-5 py-5">
      <ol className="mb-6 flex items-center gap-2" aria-label="Checkout progress">
        {STEPS.map((name, index) => (
          <li key={name} className="flex flex-1 items-center gap-2">
            <span
              className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[13px] font-semibold ${
                index < step
                  ? "border-accent bg-accent/15 text-accent"
                  : index === step
                    ? "border-accent bg-accent text-[#04141a]"
                    : "border-line bg-canvas text-muted"
              }`}
              aria-current={index === step ? "step" : undefined}
            >
              {index < step ? <Check size={14} weight="bold" /> : index + 1}
            </span>
            <span
              className={`text-[13px] ${index === step ? "text-ink" : "text-muted"}`}
            >
              {name}
            </span>
            {index < STEPS.length - 1 && (
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            setStep(1);
          }}
        >
          <div>
            <label className={label} htmlFor="ship-name">
              Full name
            </label>
            <input
              id="ship-name"
              name="name"
              required
              autoComplete="name"
              className={field}
              placeholder="Ada Lovelace"
            />
          </div>
          <div>
            <label className={label} htmlFor="ship-email">
              Email
            </label>
            <input
              id="ship-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className={field}
              placeholder="ada@studio.com"
            />
          </div>
          <div>
            <label className={label} htmlFor="ship-address">
              Street address
            </label>
            <input
              id="ship-address"
              name="address"
              required
              autoComplete="street-address"
              className={field}
              placeholder="24 Circuit Row, Ikeja"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label} htmlFor="ship-city">
                City
              </label>
              <input
                id="ship-city"
                name="city"
                required
                autoComplete="address-level2"
                                 className={field}
                 placeholder="Lagos"
              />
            </div>
            <div>
                             <label className={label} htmlFor="ship-zip">
                 Postal code
               </label>
              <input
                id="ship-zip"
                name="zip"
                required
                inputMode="numeric"
                pattern="[0-9]{4,6}"
                autoComplete="postal-code"
                                 className={field}
                 placeholder="100001"
              />
            </div>
          </div>
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-base font-semibold text-[#04141a] transition-colors hover:bg-accent/85"
          >
            Continue to payment
            <ArrowRight size={16} weight="bold" />
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="w-full rounded-lg px-4 py-2 text-sm text-muted transition-colors hover:text-ink"
          >
            Back to cart
          </button>
        </form>
      )}

      {step === 1 && (
        <form className="space-y-4" onSubmit={placeOrder}>
          <p className="flex items-start gap-2 rounded-lg border border-line bg-canvas px-3 py-2.5 text-[13px] leading-relaxed text-muted">
            <ShieldCheck size={16} className="mt-0.5 shrink-0 text-accent" />
            Simulated checkout — no real payment is processed and no card details
            leave this page.
          </p>
          <div>
            <label className={label} htmlFor="card-number">
              Card number
            </label>
            <input
              id="card-number"
              name="card"
              required
              inputMode="numeric"
              pattern="[0-9 ]{12,19}"
              autoComplete="cc-number"
              className={field}
              placeholder="4242 4242 4242 4242"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label} htmlFor="card-expiry">
                Expiry
              </label>
              <input
                id="card-expiry"
                name="expiry"
                required
                pattern="(0[1-9]|1[0-2])/?[0-9]{2}"
                autoComplete="cc-exp"
                className={field}
                placeholder="08/29"
              />
            </div>
            <div>
              <label className={label} htmlFor="card-cvc">
                CVC
              </label>
              <input
                id="card-cvc"
                name="cvc"
                required
                inputMode="numeric"
                pattern="[0-9]{3,4}"
                autoComplete="cc-csc"
                className={field}
                placeholder="123"
              />
            </div>
          </div>
          <div className="rounded-lg border border-line bg-canvas px-3.5 py-3">
            <div className="flex justify-between text-sm text-muted">
              <span>Order total</span>
              <span className="text-base font-semibold text-ink">
                {formatNaira(total)}
              </span>
            </div>
          </div>
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-base font-semibold text-[#04141a] transition-colors hover:bg-accent/85"
          >
            Place order
            <CheckCircle size={16} weight="bold" />
          </button>
          <button
            type="button"
            onClick={() => setStep(0)}
            className="flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft size={14} weight="bold" />
            Back to shipping
          </button>
        </form>
      )}

      {step === 2 && snapshot && (
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-xl border border-accent/30 bg-accent/10 px-4 py-3">
            <CheckCircle size={22} weight="fill" className="mt-0.5 text-accent" />
            <div>
              <p className="font-display text-lg font-semibold text-ink">
                Order {snapshot.orderNumber} confirmed
              </p>
              <p className="text-sm text-muted">
                This is a simulated order — nothing was charged or shipped.
              </p>
            </div>
          </div>
          <ul className="divide-y divide-line rounded-xl border border-line bg-canvas">
            {snapshot.lines.map((line) => (
              <li
                key={line.name}
                className="flex justify-between gap-3 px-4 py-2.5 text-sm text-muted"
              >
                <span className="text-ink">{line.name}</span>
                <span>×{line.qty}</span>
              </li>
            ))}
            <li className="flex justify-between px-4 py-3 text-base font-semibold text-ink">
              <span>Total</span>
                             <span>{formatNaira(snapshot.total)}</span>
            </li>
          </ul>
          <button
            type="button"
            onClick={finish}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-base font-semibold text-[#04141a] transition-colors hover:bg-accent/85"
          >
            Continue shopping
            <ArrowRight size={16} weight="bold" />
          </button>
        </div>
      )}
    </div>
  );
}