import { products } from '../data/products';
import { copy, type Language } from '../i18n/translations';
export type CartItem = { id: string; quantity: number };
export type OrderDetails = { name: string; date: string; pin: string; address: string; instructions: string };
export function readCart(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];
  const items: CartItem[] = [];
  for (const row of value) {
    if (typeof row !== 'object' || row === null || !('id' in row) || !('quantity' in row)) continue;
    if (typeof row.id !== 'string' || typeof row.quantity !== 'number' || !Number.isInteger(row.quantity) || row.quantity < 1 || !products.some(p => p.id === row.id)) continue;
    if (!items.some(i => i.id === row.id)) items.push({ id: row.id, quantity: Math.min(99, row.quantity) });
  }
  return items;
}
export function updateQuantity(items: CartItem[], id: string, quantity: number): CartItem[] {
  if (!products.some(p => p.id === id)) return items;
  if (quantity <= 0) return items.filter(i => i.id !== id);
  const safe = Math.min(99, Math.max(1, Math.trunc(quantity)));
  return items.some(i => i.id === id) ? items.map(i => i.id === id ? { id, quantity: safe } : i) : [...items, { id, quantity: safe }];
}
export function subtotal(items: CartItem[]): number | null {
  if (items.some(i => products.find(p => p.id === i.id)?.price == null)) return null;
  return items.reduce((sum, i) => sum + (products.find(p => p.id === i.id)?.price ?? 0) * i.quantity, 0);
}
export function orderMessage(items: CartItem[], details: OrderDetails, language: Language): string {
  if (!items.length) throw new Error('Add products before creating an order request.');
  const lines = items.map(i => {
    const p = products.find(product => product.id === i.id);
    if (!p) throw new Error('Unknown product');
    return `• ${p.name[language]} × ${i.quantity} — ${p.price === null ? copy.price[language] : `₹${p.price} × ${i.quantity} = ₹${p.price * i.quantity}`}`;
  });
  const total = subtotal(items);
  return [copy.greeting[language], '', ...lines, '', `${copy.subtotal[language]}: ${total === null ? copy.toConfirm[language] : `₹${total}`}`, '', `${copy.name[language]}: ${details.name}`, `${copy.date[language]}: ${details.date}`, `${copy.pin[language]}: ${details.pin}`, `${copy.address[language]}: ${details.address}`, ...(details.instructions ? [`${copy.instructions[language]}: ${details.instructions}`] : []), '', copy.confirmation[language]].join('\n');
}
export function whatsappLink(number: string, message: string): string | null {
  return /^\d{10,15}$/.test(number) ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : null;
}
