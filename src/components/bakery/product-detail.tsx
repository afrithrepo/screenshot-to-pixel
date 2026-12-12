import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ShoppingBag, Plus, Minus, ArrowLeft } from 'lucide-react';
import { products } from '../../data/products';
import { useBakery } from './provider';
import { ProductVisual, ProductCard } from './products';
export function ProductDetail({ id }: { id: string }) {
  const { t, language, add } = useBakery();
  const [quantity, setQuantity] = useState(1);
  const product = products.find(p => p.id === id);
  if (!product) return <main className="container page-content"><h1>{t('notFound')}</h1><Link className="button button-primary" to="/shop">{t('explore')}</Link></main>;
  return <main className="container detail-page"><Link to="/shop" className="text-link"><ArrowLeft size={16}/>{t('shop')}</Link><div className="detail-grid"><div className="detail-visual"><ProductVisual product={product} priority/></div><div className="detail-copy"><span className="eyebrow">{t(product.category)}</span><h1>{product.name[language]}</h1><p>{product.description[language]}</p><div className="detail-price">{product.price === null ? t('price') : `₹${product.price}`}</div><span className="preorder-pill">{t('preorder')}</span><div className="detail-actions"><div className="quantity-control"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label={t('decrease')} disabled={quantity <= 1}><Minus size={16}/></button><output aria-label={t('quantity')}>{quantity}</output><button onClick={() => setQuantity(Math.min(99, quantity + 1))} aria-label={t('increase')} disabled={quantity >= 99}><Plus size={16}/></button></div><button className="button button-primary" onClick={() => add(id, quantity)}><ShoppingBag size={18}/>{t('add')}</button></div><div className="detail-facts">{([{ key: 'ingredients', value: product.ingredients }, { key: 'shelf', value: product.shelfLife }, { key: 'lead', value: product.leadTime }] satisfies { key: 'ingredients' | 'shelf' | 'lead'; value: typeof product.ingredients }[]).map(f => <div key={f.key}><h3>{t(f.key)}</h3><p>{f.value ? f.value[language] : t('askDetail')}</p></div>)}</div><p className="catalogue-note">{t('confirmation')}</p></div></div><section className="section"><h2>{t('related')}</h2><div className="products-grid">{products.filter(p => p.id !== id && p.category === product.category).slice(0,4).map(p => <ProductCard key={p.id} product={p}/>)}</div></section></main>;
}
