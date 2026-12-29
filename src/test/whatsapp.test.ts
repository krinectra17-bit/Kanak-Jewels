import { afterEach, describe, expect, it } from 'vitest';
import { INITIAL_PRODUCTS } from '../data/products.seed';
import { productRepository } from '../services/productRepository';
import {
  buildOrderCheckoutMessage,
  buildOrderCheckoutUrl,
  buildProductEnquiryUrl,
} from '../utils/whatsapp';

describe('WhatsApp concierge & checkout builders', () => {
  it('builds single-product enquiry link to +91 8000163516 without fake prices', () => {
    const product = INITIAL_PRODUCTS[0];
    const url = buildProductEnquiryUrl(product, 'https://kanakjewels.example');

    expect(url.startsWith('https://wa.me/918000163516?text=')).toBe(true);
    const decoded = decodeURIComponent(url.split('?text=')[1]);
    expect(decoded).toContain('KANAK JEWELS');
    expect(decoded).toContain(product.name);
    expect(decoded).toContain(`https://kanakjewels.example/product/${product.slug}`);
    expect(decoded).not.toContain('Listed Price:');
  });

  it('includes customer info, quantities, and links while omitting total when prices are null', () => {
    const items = [
      { product: INITIAL_PRODUCTS[0], quantity: 2, addedAt: '2026-01-01T00:00:00Z' },
      { product: INITIAL_PRODUCTS[3], quantity: 1, addedAt: '2026-01-01T00:00:00Z' },
    ];
    const message = buildOrderCheckoutMessage(
      items,
      {
        name: 'Ananya Sharma',
        phone: '+91 9876543210',
        address: '42 Heritage Lane, Jaipur, Rajasthan 302001',
      },
      'https://kanakjewels.example'
    );

    expect(message).toContain('Name: Ananya Sharma');
    expect(message).toContain('Phone: +91 9876543210');
    expect(message).toContain('Delivery Address: 42 Heritage Lane, Jaipur, Rajasthan 302001');
    expect(message).toContain('Royal Multicolour Necklace Set (Qty: 2)');
    expect(message).toContain('Ruby Drop Pendant & Earrings (Qty: 1)');
    expect(message).toContain(
      'https://kanakjewels.example/product/royal-multicolour-necklace-set'
    );
    expect(message).not.toContain('Total Amount:');
  });

  it('includes Total Amount when numeric prices are configured', () => {
    const pricedFirst = { ...INITIAL_PRODUCTS[0], price: 4500 };
    const pricedSecond = { ...INITIAL_PRODUCTS[1], price: 2200 };

    const url = buildOrderCheckoutUrl(
      [
        { product: pricedFirst, quantity: 2, addedAt: '2026-01-01T00:00:00Z' },
        { product: pricedSecond, quantity: 1, addedAt: '2026-01-01T00:00:00Z' },
      ],
      {
        name: 'Riya Patel',
        phone: '9876501234',
        address: '18 Ring Road, Surat 395002',
      },
      'https://kanakjewels.example'
    );

    const decoded = decodeURIComponent(url.split('?text=')[1]);
    expect(decoded).toContain('Total Amount:');
    expect(decoded).toContain('11,200');
  });
});

describe('Centralized ProductRepository CRUD', () => {
  afterEach(() => {
    productRepository.resetSeed();
  });

  it('loads all 6 seeded products and filters by category and search', () => {
    const all = productRepository.getAll();
    expect(all).toHaveLength(6);

    const bangles = productRepository.getAll({ categoryId: 'bangles' });
    expect(bangles).toHaveLength(1);
    expect(bangles[0].name).toBe('Silver Floral Designer Bangles');

    const ruby = productRepository.getAll({ search: 'ruby' });
    expect(ruby).toHaveLength(1);
    expect(ruby[0].slug).toBe('ruby-drop-pendant-earrings');
  });

  it('supports create, update, and remove for future admin integration', () => {
    const created = productRepository.create({
      ...INITIAL_PRODUCTS[0],
      slug: 'test-kundan-ring',
      sku: 'KJ-RG-999',
      name: 'Test Kundan Ring',
      price: 3400,
    });

    expect(productRepository.getAll()).toHaveLength(7);
    const updated = productRepository.update(created.id, { price: 3900 });
    expect(updated?.price).toBe(3900);

    const removed = productRepository.remove(created.id);
    expect(removed).toBe(true);
    expect(productRepository.getAll()).toHaveLength(6);
  });
});
