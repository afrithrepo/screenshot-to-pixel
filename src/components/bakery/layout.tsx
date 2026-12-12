import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowUpRight, Menu, X, ShoppingBag, MessageCircle, Heart } from 'lucide-react';
import { useBakery } from './provider';
import { settings } from '../../data/settings';
import { whatsappLink } from '../../lib/bakery-cart';
import type { CopyKey } from '../../i18n/translations';
const nav: { to: '/' | '/shop' | '/traditional-treats' | '/our-story' | '/contact'; key: CopyKey }[] = [{ to: '/', key: 'home' }, { to: '/shop', key: 'shop' }, { to: '/traditional-treats', key: 'traditional' }, { to: '/our-story', key: 'story' }, { to: '/contact', key: 'contact' }];
export function Brand() {
  const { t, language } = useBakery();
  const logo = language === 'en' ? settings.englishLogoUrl : settings.tamilLogoUrl;
  return <Link to="/" className="brand" aria-label={t('brand')}>{logo ? <img src={logo} width={180} height={80} alt={t('brand')} /> : <><span className="brand-name">{t('brand')}</span><span className="brand-tagline">{t('tagline')}</span></>}</Link>;
}
export function Header() {
  const { t, language, setLanguage, cart, ready } = useBakery();
  const [open, setOpen] = useState(false);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  return <><div className="announcement"><Heart size={12}/><span>{t('top')}</span><Heart size={12}/></div><header className="site-header"><div className="container header-inner"><Brand/><nav className="desktop-nav" aria-label={t('openMenu')}>{nav.map(n => <Link key={n.key} to={n.to} activeProps={{ className: 'nav-active' }}>{t(n.key)}</Link>)}</nav><div className="header-actions"><div className="language-switch"><button onClick={() => setLanguage('en')} aria-pressed={language === 'en'}>EN</button><span> / </span><button onClick={() => setLanguage('ta')} aria-pressed={language === 'ta'}>தமிழ்</button></div><Link to="/cart" className="bag-link" aria-label={`${t('bag')} (${count})`}><ShoppingBag size={21}/><span className="bag-count">{count}</span></Link><button className="mobile-toggle" aria-label={open ? t('close') : t('openMenu')} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={22}/> : <Menu size={22}/>}</button></div></div>{open && <nav className="mobile-nav" aria-label={t('openMenu')}>{nav.map(n => <Link key={n.key} to={n.to} onClick={() => setOpen(false)}>{t(n.key)}</Link>)}</nav>}</header>{ready && <span data-testid="app-ready" hidden/>}</>;
}
export function WhatsAppContact({ className = 'button button-outline' }: { className?: string }) {
  const { t } = useBakery();
  const url = whatsappLink(settings.whatsappNumber, t('greeting'));
  return url ? <a className={className} href={url} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>{t('chat')}</a> : <Link className={className} to="/contact"><MessageCircle size={18}/>{t('chat')}</Link>;
}
export function Footer() {
  const { t } = useBakery();
  return <><footer className="footer"><div className="container footer-grid"><div className="footer-brand"><Brand/><p>{t('footerDesc')}</p><span className="footer-heart">♡</span></div><div><h3>{t('quick')}</h3><Link to="/shop">{t('shop')}</Link><Link to="/our-story">{t('story')}</Link><Link to="/contact">{t('contact')}</Link></div><div><h3>{t('collections')}</h3><Link to="/modern-bakes">{t('modern')}</Link><Link to="/traditional-treats">{t('traditional')}</Link><Link to="/terms">{t('terms')}</Link></div><div><h3>{t('connect')}</h3><WhatsAppContact className="footer-contact"/>{settings.instagramUrl ? <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={14}/></a> : <span className="muted">{t('instagram')}</span>}<span className="muted">{t('region')}</span></div></div><div className="container footer-bottom"><span>© 2026 {t('brand')}. {t('rights')}</span><div><Link to="/privacy">{t('privacy')}</Link><Link to="/terms">{t('terms')}</Link></div></div></footer><WhatsAppContact className="floating-contact"/></>;
}
