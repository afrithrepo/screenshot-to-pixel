import { describe, expect, it } from 'vitest';
import { readCart, updateQuantity, subtotal, orderMessage, whatsappLink } from '../lib/bakery-cart';
import { filterProducts } from '../data/products';
const details = { name: 'Test Customer', date: '2026-12-20', pin: '600001', address: 'Test address', instructions: 'Please confirm availability' };
describe('Bakery ordering rules', () => {
  it('adds quantities, updates and removes items', () => {
    const cart = updateQuantity([], 'brownies', 2);
    expect(cart).toEqual([{ id: 'brownies', quantity: 2 }]);
    expect(updateQuantity(cart, 'brownies', 3)).toEqual([{ id: 'brownies', quantity: 3 }]);
    expect(updateQuantity(cart, 'brownies', 0)).toEqual([]);
  });
  it('restores valid bag data without unknown products or invalid quantities', () => {
    expect(readCart([{ id: 'brownies', quantity: 2 }, { id: 'unknown', quantity: 1 }, { id: 'cakes', quantity: -1 }])).toEqual([{ id: 'brownies', quantity: 2 }]);
  });
  it('never presents unknown prices as a zero subtotal', () => { expect(subtotal([{ id: 'brownies', quantity: 2 }])).toBeNull(); });
  it('prevents an empty order message', () => { expect(() => orderMessage([], details, 'en')).toThrow(); });
  it('includes order items and customer details without implying confirmation', () => {
    const message = orderMessage([{ id: 'brownies', quantity: 2 }], details, 'en');
    expect(message).toContain('Brownies × 2'); expect(message).toContain('Subtotal: To be confirmed');
    for (const value of Object.values(details)) expect(message).toContain(value);
    expect(message).toContain('Your order will be confirmed after we check product availability and delivery details.');
  });
  it('creates a Tamil order with translated items and instructions', () => { const message = orderMessage([{ id: 'brownies', quantity: 1 }], details, 'ta'); expect(message).toContain('பிரவுனிகள் × 1'); expect(message).toContain('உங்கள் பெயர்: Test Customer'); });
  it('uses encoded wa.me links and never links an unconfigured number', () => { const link = whatsappLink('919489554569', 'Hello & தமிழ்'); expect(link).toBe('https://wa.me/919489554569?text=Hello%20%26%20%E0%AE%A4%E0%AE%AE%E0%AE%BF%E0%AE%B4%E0%AF%8D'); expect(whatsappLink('', 'Hello')).toBeNull(); });
  it('searches English and Tamil names and filters collections', () => { expect(filterProducts('brown', '')).toHaveLength(1); expect(filterProducts('பிரவுனிகள்', '')).toHaveLength(1); expect(filterProducts('', 'traditional').every(p => p.category === 'traditional')).toBe(true); expect(filterProducts('', 'traditional')).toHaveLength(5); });
});
