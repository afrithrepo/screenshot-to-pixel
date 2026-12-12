import { createFileRoute } from '@tanstack/react-router';
import { ProductDetail } from '../components/bakery/product-detail';
import { products } from '../data/products';
import { bakeryHead } from '../lib/bakery-meta';
export const Route = createFileRoute('/products/$id')({ head: ({ params }) => { const product = products.find(p => p.id === params.id); return bakeryHead(product?.name.en ?? 'Treat not found', product?.description.en ?? 'Explore our homemade treats.'); }, component: Product });
function Product() { const { id } = Route.useParams(); return <ProductDetail id={id}/>; }
