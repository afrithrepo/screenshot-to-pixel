import { useState, type FormEvent } from 'react';
import { Link } from '@tanstack/react-router';
import { ShoppingBag, Plus, Minus, Trash2, MessageCircle, ArrowRight } from 'lucide-react';
import { products } from '../../data/products';
import { settings } from '../../data/settings';
import { orderMessage, subtotal, whatsappLink, type OrderDetails } from '../../lib/bakery-cart';
import { useBakery } from './provider';
import { ProductVisual } from './products';
export function CartPage() {
  const { t, language, cart, change } = useBakery();
  const [details, setDetails] = useState<OrderDetails>({ name: '', date: '', pin: '', address: '', instructions: '' });
  const [previewed, setPreviewed] = useState(false);
  const message = previewed && cart.length ? orderMessage(cart, details, language) : '';
  const total = subtotal(cart);
  const configured = whatsappLink(settings.whatsappNumber, '') !== null;
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!cart.length) return;
    setPreviewed(true);
  }
  const generated = message ? whatsappLink(settings.whatsappNumber, message) : null;
  return <main className="container cart-page"><span className="eyebrow">{t('small')}</span><h1>{t('bag')}</h1>{cart.length === 0 ? <div className="empty-bag"><ShoppingBag size={50} strokeWidth={1}/><h2>{t('empty')}</h2><p>{t('emptyDesc')}</p><Link to="/shop" className="button button-primary">{t('explore')}<ArrowRight size={18}/></Link></div> : <div className="cart-grid"><div><div className="cart-items">{cart.map(item => { const product = products.find(p => p.id === item.id); if (!product) return null; return <article className="cart-item" key={item.id}><Link to="/products/$id" params={{ id: product.id }} className="cart-image"><ProductVisual product={product}/></Link><div className="cart-item-copy"><span className="eyebrow">{t(product.category)}</span><Link to="/products/$id" params={{ id: product.id }}><h3>{product.name[language]}</h3></Link><p>{product.price === null ? t('price') : `₹${product.price}`}</p><div className="cart-item-actions"><div className="quantity-control"><button aria-label={`${t('decrease')}: ${product.name[language]}`} disabled={item.quantity <= 1} onClick={() => change(item.id, item.quantity - 1)}><Minus size={14}/></button><output aria-label={t('quantity')}>{item.quantity}</output><button aria-label={`${t('increase')}: ${product.name[language]}`} disabled={item.quantity >= 99} onClick={() => change(item.id, item.quantity + 1)}><Plus size={14}/></button></div><button className="remove-button" onClick={() => change(item.id, 0)} aria-label={`${t('remove')}: ${product.name[language]}`}><Trash2 size={15}/>{t('remove')}</button></div></div></article>; })}</div><div className="cart-subtotal"><h3>{t('subtotal')}</h3><strong>{total === null ? t('toConfirm') : `₹${total}`}</strong></div><p className="catalogue-note">{t('confirmation')}</p><Link className="text-link" to="/shop">{t('viewAll')}<ArrowRight size={17}/></Link></div><form className="order-form" onSubmit={submit}><h2>{t('orderDetails')}</h2><label>{t('name')}<input required name="name" autoComplete="name" value={details.name} onChange={e => setDetails({ ...details, name: e.target.value })}/></label><div className="form-row"><label>{t('date')}<input required type="date" name="date" value={details.date} onChange={e => setDetails({ ...details, date: e.target.value })}/></label><label>{t('pin')}<input required name="pin" inputMode="numeric" autoComplete="postal-code" pattern="[1-9][0-9]{5}" maxLength={6} value={details.pin} onChange={e => setDetails({ ...details, pin: e.target.value })}/></label></div><label>{t('address')}<textarea required name="address" autoComplete="street-address" value={details.address} onChange={e => setDetails({ ...details, address: e.target.value })}/></label><label>{t('instructions')}<textarea name="instructions" value={details.instructions} onChange={e => setDetails({ ...details, instructions: e.target.value })}/></label><p className="order-confirmation">{t('confirmation')}</p>{!configured && <p className="config-note">{t('unavailable')}</p>}<button className="button button-primary" type="submit">{t('preview')}<ArrowRight size={18}/></button></form></div>}{message && cart.length > 0 && <section className="message-preview"><h2>{t('message')}</h2><pre>{message}</pre>{generated && <a className="button button-primary" href={generated} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>{t('order')}</a>}<p>{t('confirmation')}</p></section>}</main>;
}
