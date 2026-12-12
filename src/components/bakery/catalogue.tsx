import { Link } from '@tanstack/react-router';
import { Search } from 'lucide-react';
import { filterProducts, type Category } from '../../data/products';
import { useBakery } from './provider';
import { ProductCard } from './products';
export function Catalogue({ category = '', query = '', onQuery }: { category?: Category | ''; query?: string; onQuery?: (q: string) => void }) {
  const { t } = useBakery();
  const results = filterProducts(query, category);
  return <main className="container catalogue-page"><div className="section-heading centered"><span className="eyebrow">{t('eyebrow')}</span><h1>{category ? t(category) : t('menuTitle')}</h1><p>{category ? t(category === 'modern' ? 'modernDesc' : 'traditionalDesc') : t('collectionDesc')}</p></div><div className="catalogue-tools"><nav className="category-tabs" aria-label={t('collections')}><Link to="/shop" className={!category ? 'selected' : ''}>{t('all')}</Link><Link to="/modern-bakes" className={category === 'modern' ? 'selected' : ''}>{t('modern')}</Link><Link to="/traditional-treats" className={category === 'traditional' ? 'selected' : ''}>{t('traditional')}</Link></nav>{onQuery && <label className="search-box"><Search size={18}/><input value={query} onChange={e => onQuery(e.target.value)} placeholder={t('search')} aria-label={t('search')}/></label>}</div><div className="products-grid">{results.map(p => <ProductCard key={p.id} product={p}/>)}</div>{!results.length && <p className="empty-results">{t('noProducts')}</p>}<p className="catalogue-note">{t('catalogNote')}</p><div className="ordering-note"><span className="eyebrow">{t('preorder')}</span><h2>{t('ordering')}</h2><p>{t('orderingDesc')}</p></div></main>;
}
