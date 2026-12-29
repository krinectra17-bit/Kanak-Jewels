import { useRef, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { STORE_CONFIG } from '../../data/storeConfig';
import { useStore } from '../../context/StoreContext';
import {
  buildOrderCheckoutMessage,
  buildOrderCheckoutUrl,
  calculateConfiguredTotals,
  formatCurrency,
} from '../../utils/whatsapp';

interface FieldErrors {
  name?: string;
  phone?: string;
  address?: string;
}

export function WhatsAppCheckoutForm() {
  const { cart, customerDetails, setCustomerDetails } = useStore();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const addressRef = useRef<HTMLTextAreaElement>(null);

  const totals = calculateConfiguredTotals(cart);

  const validate = (): boolean => {
    const nextErrors: FieldErrors = {};
    const trimmedName = customerDetails.name.trim();
    const digitsOnly = customerDetails.phone.replace(/\D/g, '');
    const trimmedAddress = customerDetails.address.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (trimmedAddress.length < 8) {
      nextErrors.address = 'Please enter your complete delivery address.';
    }

    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return false;
    }
    if (nextErrors.phone) {
      phoneRef.current?.focus();
      return false;
    }
    if (nextErrors.address) {
      addressRef.current?.focus();
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!validate()) return;

    const message = buildOrderCheckoutMessage(cart, customerDetails);
    const url = buildOrderCheckoutUrl(cart, customerDetails);

    setSubmittedMessage(message);
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopySummary = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="border-t border-rule pt-4">
        <h3 className="text-lg font-bold text-obsidian">
          Delivery &amp; WhatsApp Order Details
        </h3>
        <p className="mt-1 text-sm text-ink-muted">
          No online payment gateway. Your order details open directly in WhatsApp with our concierge at{' '}
          <span className="font-bold text-obsidian">{STORE_CONFIG.whatsappNumberE164}</span>.
        </p>
      </div>

      <div>
        <label htmlFor="checkout-name" className="block text-sm font-bold text-obsidian">
          Full Name <span className="text-danger">*</span>
        </label>
        <input
          ref={nameRef}
          id="checkout-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={customerDetails.name}
          onChange={(e) => {
            setCustomerDetails((prev) => ({ ...prev, name: e.target.value }));
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          placeholder="Enter your full name"
          aria-invalid={Boolean(errors.name)}
          className="mt-1.5 h-11 w-full rounded-lg border border-rose-border bg-ivory px-3.5 text-base text-obsidian placeholder:text-ink-subtle focus-visible:outline-2"
        />
        <p className="mt-1 min-h-5 text-xs font-medium text-danger" role="alert">
          {errors.name ?? ''}
        </p>
      </div>

      <div>
        <label htmlFor="checkout-phone" className="block text-sm font-bold text-obsidian">
          Phone Number <span className="text-danger">*</span>
        </label>
        <input
          ref={phoneRef}
          id="checkout-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          value={customerDetails.phone}
          onChange={(e) => {
            setCustomerDetails((prev) => ({ ...prev, phone: e.target.value }));
            if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
          }}
          placeholder="+91 98765 43210"
          aria-invalid={Boolean(errors.phone)}
          className="mt-1.5 h-11 w-full rounded-lg border border-rose-border bg-ivory px-3.5 text-base text-obsidian placeholder:text-ink-subtle focus-visible:outline-2"
        />
        <p className="mt-1 min-h-5 text-xs font-medium text-danger" role="alert">
          {errors.phone ?? ''}
        </p>
      </div>

      <div>
        <label htmlFor="checkout-address" className="block text-sm font-bold text-obsidian">
          Delivery Address <span className="text-danger">*</span>
        </label>
        <textarea
          ref={addressRef}
          id="checkout-address"
          name="address"
          rows={3}
          autoComplete="street-address"
          required
          value={customerDetails.address}
          onChange={(e) => {
            setCustomerDetails((prev) => ({ ...prev, address: e.target.value }));
            if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
          }}
          placeholder="House / flat no., street, city, state, PIN code"
          aria-invalid={Boolean(errors.address)}
          className="mt-1.5 w-full rounded-lg border border-rose-border bg-ivory px-3.5 py-2.5 text-base text-obsidian placeholder:text-ink-subtle focus-visible:outline-2"
        />
        <p className="mt-1 min-h-5 text-xs font-medium text-danger" role="alert">
          {errors.address ?? ''}
        </p>
      </div>

      <div>
        <label htmlFor="checkout-notes" className="block text-sm font-bold text-obsidian">
          Sizing or Styling Note <span className="font-normal text-ink-muted">(optional)</span>
        </label>
        <input
          id="checkout-notes"
          name="notes"
          type="text"
          value={customerDetails.notes ?? ''}
          onChange={(e) =>
            setCustomerDetails((prev) => ({ ...prev, notes: e.target.value }))
          }
          placeholder="Preferred bangle size, gift note, or cord preference"
          className="mt-1.5 h-11 w-full rounded-lg border border-rose-border bg-ivory px-3.5 text-base text-obsidian placeholder:text-ink-subtle focus-visible:outline-2"
        />
      </div>

      {/* Conditional Pricing Summary */}
      <div className="rounded-xl border border-rule bg-beige p-3.5 text-sm">
        {totals.hasAnyPrice ? (
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-obsidian">
              {totals.allPriced ? 'Configured Order Total' : 'Configured Items Subtotal'}
            </span>
            <span className="tabular-nums text-xl font-bold text-champagne-deep">
              {formatCurrency(totals.totalAmount, totals.currency)}
            </span>
          </div>
        ) : (
          <p className="text-ink-muted">
            Individual pricing and dispatch schedule will be confirmed by our concierge directly on WhatsApp.
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={cart.length === 0}
        className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp px-5 text-[15px] font-bold text-whatsapp-ink transition-colors duration-150 hover:bg-whatsapp-hover disabled:cursor-not-allowed disabled:opacity-50"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span>Place Order on WhatsApp</span>
      </button>

      {submittedUrl && submittedMessage && (
        <div
          className="rounded-xl border border-champagne/40 bg-champagne-wash p-4 text-sm text-obsidian"
          role="status"
        >
          <p className="font-bold text-rose-deep">WhatsApp order summary prepared.</p>
          <p className="mt-1 text-xs text-ink-muted">
            If WhatsApp did not open automatically, launch the link directly or copy the summary below.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={submittedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-giva-berry inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold text-white hover:opacity-95"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-rose-border bg-ivory px-3.5 text-xs font-bold text-champagne-deep hover:border-champagne-deep"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-whatsapp" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Summary</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}