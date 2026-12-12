import { Link } from '@tanstack/react-router';
import { Plus, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { type Product } from '../../data/products';
import { useBakery } from './provider';
import { TreatArtwork } from './artwork';
export function ProductVisual({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { language } = useBakery();
  return product.image ? <img className="product-photo" src={product.image} width={600} height={600} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} alt={product.name[language]}/> : <TreatArtwork kind={product.artwork}/>;
}
export function ProductCard({ product }: { product: Product }) {
  const { language, t, add } = useBakery();
  return <motion.article className="product-card" whileHover={{ y: -4 }} transition={{ duration: .2 }}><Link className="product-visual-link" to="/products/$id" params={{ id: product.id }} aria-label={`${t('details')}: ${product.name[language]}`}><ProductVisual product={product}/><span className="product-category">{t(product.category)}</span><span className="product-arrow"><ArrowUpRight size={20}/></span></Link><div className="product-info"><Link to="/products/$id" params={{ id: product.id }}><h3>{product.name[language]}</h3></Link><p>{product.description[language]}</p><div className="product-bottom"><span>{product.price === null ? t('price') : `₹${product.price}`}</span><button onClick={() => add(product.id)} aria-label={`${t('add')}: ${product.name[language]}`}><Plus size={16}/><span>{t('add')}</span></button></div></div></motion.article>;
}
