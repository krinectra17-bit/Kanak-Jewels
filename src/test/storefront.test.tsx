import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from '../App';

describe('Kanak Jewels storefront end-to-end flows', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.pushState({}, '', '/');
  });

  it('renders KANAK JEWELS branding exclusively without Aditi Ornaments or fake prices', () => {
    render(<App />);
    expect(screen.getAllByText('KANAK JEWELS').length).toBeGreaterThan(0);
    expect(document.body.textContent).not.toMatch(/aditi ornaments/i);
    expect(document.body.textContent).not.toMatch(/praavy/i);
  });

  it('navigates to catalogue, filters by category & search, and manages wishlist & cart checkout', async () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    render(<App />);

    // Open Shop Catalogue via primary hero CTA
    const exploreLink = screen.getByRole('link', { name: 'Explore Catalogue' });
    fireEvent.click(exploreLink);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'All Jewellery' })).toBeInTheDocument();
    });

    // All 6 products present
    expect(screen.getByText('Royal Multicolour Necklace Set')).toBeInTheDocument();
    expect(screen.getByText('Silver Floral Designer Bangles')).toBeInTheDocument();
    expect(screen.getByText('Butterfly Pendant Necklace')).toBeInTheDocument();
    expect(screen.getByText('Ruby Drop Pendant & Earrings')).toBeInTheDocument();
    expect(screen.getByText('Infinity Silver Pendant')).toBeInTheDocument();
    expect(screen.getByText('Cherry Charm Necklace')).toBeInTheDocument();

    // Filter by Bangles category
    fireEvent.click(screen.getByRole('button', { name: 'Bangles' }));
    expect(screen.getByText('Showing 1 piece')).toBeInTheDocument();
    expect(screen.getByText('Silver Floral Designer Bangles')).toBeInTheDocument();

    // Reset filters and search for "Cherry"
    fireEvent.click(screen.getByRole('button', { name: 'All Categories' }));
    const searchInput = screen.getByLabelText('Search products in catalogue');
    fireEvent.change(searchInput, { target: { value: 'Cherry' } });
    expect(screen.getByText('Showing 1 piece')).toBeInTheDocument();
    expect(screen.getByText('Cherry Charm Necklace')).toBeInTheDocument();

    // Wishlist toggle
    const wishlistBtn = screen.getByRole('button', {
      name: 'Save Cherry Charm Necklace to wishlist',
    });
    fireEvent.click(wishlistBtn);
    expect(
      screen.getByRole('button', { name: 'Remove Cherry Charm Necklace from wishlist' })
    ).toBeInTheDocument();

    // Add to Bag (opens Cart Drawer)
    fireEvent.click(screen.getByRole('button', { name: /Add to Bag/i }));

    const dialog = await screen.findByRole('dialog', {
      name: 'Shopping Bag and WhatsApp Checkout',
    });
    expect(within(dialog).getByText('Cherry Charm Necklace')).toBeInTheDocument();

    // Increase quantity to 2
    fireEvent.click(
      within(dialog).getByRole('button', {
        name: 'Increase quantity of Cherry Charm Necklace',
      })
    );
    expect(within(dialog).getByLabelText('Quantity')).toHaveTextContent('2');

    // Fill WhatsApp checkout details and submit
    fireEvent.change(within(dialog).getByLabelText(/Full Name/i), {
      target: { value: 'Meera Kapoor' },
    });
    fireEvent.change(within(dialog).getByLabelText(/Phone Number/i), {
      target: { value: '9820198201' },
    });
    fireEvent.change(within(dialog).getByLabelText(/Delivery Address/i), {
      target: { value: '14 Lotus Enclave, Udaipur 313001' },
    });

    fireEvent.click(within(dialog).getByRole('button', { name: 'Place Order on WhatsApp' }));

    expect(openSpy).toHaveBeenCalledTimes(1);
    const launchedUrl = openSpy.mock.calls[0]?.[0] as string;
    expect(launchedUrl).toContain('https://wa.me/918000163516?text=');
    const decodedText = decodeURIComponent(launchedUrl.split('?text=')[1]);
    expect(decodedText).toContain('Meera Kapoor');
    expect(decodedText).toContain('9820198201');
    expect(decodedText).toContain('14 Lotus Enclave, Udaipur 313001');
    expect(decodedText).toContain('Cherry Charm Necklace (Qty: 2)');
    expect(decodedText).toContain('/product/cherry-charm-necklace');
    expect(decodedText).not.toContain('Total Amount:');

    openSpy.mockRestore();
  });
});
