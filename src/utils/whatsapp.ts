import { STORE_CONFIG } from '../data/storeConfig';
import type { OrderCustomerDetails, Product } from '../types/product';

export interface ResolvedCartItem {
  product: Product;
  quantity: number;
  addedAt: string;
}

export function formatCurrency(amount: number, currency = 'INR'): string {
  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency} ${amount}`;
  }
}

export function getSafeOrigin(explicitOrigin?: string): string {
  if (explicitOrigin) return explicitOrigin.replace(/\/$/, '');
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return 'https://kanakjewels.com';
}

export function getProductUrl(slug: string, explicitOrigin?: string): string {
  return `${getSafeOrigin(explicitOrigin)}/product/${slug}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${STORE_CONFIG.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildProductEnquiryMessage(
  product: Product,
  explicitOrigin?: string
): string {
  const link = getProductUrl(product.slug, explicitOrigin);
  const lines = [
    `Hello ${STORE_CONFIG.brandName}, I would like to enquire about this piece:`,
    '',
    `Product: ${product.name}`,
    `SKU: ${product.sku}`,
    `Category: ${product.categoryLabel}`,
  ];

  if (product.price !== null) {
    lines.push(`Listed Price: ${formatCurrency(product.price, product.currency)}`);
  }

  lines.push(`Link: ${link}`, '', 'Please share pricing, availability, and ordering details.');
  return lines.join('\n');
}

export function buildProductEnquiryUrl(
  product: Product,
  explicitOrigin?: string
): string {
  return buildWhatsAppLink(buildProductEnquiryMessage(product, explicitOrigin));
}

export function calculateConfiguredTotals(items: ResolvedCartItem[]): {
  hasAnyPrice: boolean;
  allPriced: boolean;
  totalAmount: number;
  currency: string;
} {
  if (items.length === 0) {
    return { hasAnyPrice: false, allPriced: false, totalAmount: 0, currency: 'INR' };
  }

  const pricedItems = items.filter((item) => item.product.price !== null);
  const hasAnyPrice = pricedItems.length > 0;
  const allPriced = pricedItems.length === items.length;
  const totalAmount = pricedItems.reduce(
    (sum, item) => sum + (item.product.price ?? 0) * item.quantity,
    0
  );
  const currency = pricedItems[0]?.product.currency ?? 'INR';

  return { hasAnyPrice, allPriced, totalAmount, currency };
}

export function buildOrderCheckoutMessage(
  items: ResolvedCartItem[],
  customer: OrderCustomerDetails,
  explicitOrigin?: string
): string {
  const cleanName = customer.name.trim();
  const cleanPhone = customer.phone.trim();
  const cleanAddress = customer.address.trim();
  const cleanNotes = customer.notes?.trim() ?? '';

  const lines: string[] = [
    `NEW ORDER REQUEST — ${STORE_CONFIG.brandName}`,
    '',
    'Customer Details:',
    `Name: ${cleanName}`,
    `Phone: ${cleanPhone}`,
    `Delivery Address: ${cleanAddress}`,
  ];

  if (cleanNotes) {
    lines.push(`Notes: ${cleanNotes}`);
  }

  lines.push('', 'Ordered Jewellery:');

  items.forEach((item, index) => {
    const url = getProductUrl(item.product.slug, explicitOrigin);
    const priceNote =
      item.product.price !== null
        ? ` — ${formatCurrency(item.product.price * item.quantity, item.product.currency)}`
        : '';
    lines.push(`${index + 1}. ${item.product.name} (Qty: ${item.quantity})${priceNote}`);
    lines.push(`   Link: ${url}`);
  });

  const totals = calculateConfiguredTotals(items);
  if (totals.hasAnyPrice) {
    lines.push('');
    if (totals.allPriced) {
      lines.push(`Total Amount: ${formatCurrency(totals.totalAmount, totals.currency)}`);
    } else {
      lines.push(
        `Configured Subtotal (for priced pieces): ${formatCurrency(totals.totalAmount, totals.currency)}`
      );
      lines.push('Remaining pieces: Pricing to be confirmed on WhatsApp.');
    }
  } else {
    lines.push('', 'Please confirm pricing, availability, and dispatch timeline.');
  }

  return lines.join('\n');
}

export function buildOrderCheckoutUrl(
  items: ResolvedCartItem[],
  customer: OrderCustomerDetails,
  explicitOrigin?: string
): string {
  return buildWhatsAppLink(buildOrderCheckoutMessage(items, customer, explicitOrigin));
}

export function buildConciergeChatUrl(customPrompt?: string): string {
  const message =
    customPrompt ??
    `Hello ${STORE_CONFIG.brandName}, I would like personal assistance choosing a jewellery piece.`;
  return buildWhatsAppLink(message);
}
