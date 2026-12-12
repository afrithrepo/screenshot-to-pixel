import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { copy, type CopyKey, type Language } from '../../i18n/translations';
import { readCart, updateQuantity, type CartItem } from '../../lib/bakery-cart';
type BakeryState = { language: Language; setLanguage: (language: Language) => void; t: (key: CopyKey) => string; cart: CartItem[]; change: (id: string, quantity: number) => void; add: (id: string, quantity?: number) => void; ready: boolean; notice: string; };
const Context = createContext<BakeryState | null>(null);
export function BakeryProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [notice, setNotice] = useState('');
  useEffect(() => {
    try {
      const savedLanguage = localStorage.getItem('mariyam-language');
      if (savedLanguage === 'ta' || savedLanguage === 'en') setLanguage(savedLanguage);
      const saved = localStorage.getItem('mariyam-bag');
      if (saved) setCart(readCart(JSON.parse(saved)));
    } catch { setStorageError(true); }
    setReady(true);
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
    if (ready) { try { localStorage.setItem('mariyam-language', language); localStorage.setItem('mariyam-bag', JSON.stringify(cart)); } catch { setStorageError(true); } }
  }, [language, cart, ready]);
  useEffect(() => { if (!notice) return; const timer = window.setTimeout(() => setNotice(''), 2500); return () => window.clearTimeout(timer); }, [notice]);
  const t = (key: CopyKey) => copy[key][language];
  const value: BakeryState = { language, setLanguage, t, cart, ready, notice, change: (id, quantity) => setCart(prev => updateQuantity(prev, id, quantity)), add: (id, quantity = 1) => { setCart(prev => updateQuantity(prev, id, (prev.find(i => i.id === id)?.quantity ?? 0) + quantity)); setNotice(copy.added[language]); } };
  return <Context.Provider value={value}><div className={language === 'ta' ? 'bakery tamil' : 'bakery'}>{children}{storageError && <div className="storage-note" role="status">{t('storage')}</div>}{notice && <div className="toast" role="status">{notice}</div>}</div></Context.Provider>;
}
export function useBakery() { const context = useContext(Context); if (!context) throw new Error('BakeryProvider is required'); return context; }
