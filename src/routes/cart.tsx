import { createFileRoute } from '@tanstack/react-router';
import { CartPage } from '../components/bakery/cart';
import { bakeryHead } from '../lib/bakery-meta';
export const Route = createFileRoute('/cart')({ head: () => bakeryHead('Your Bag', 'Prepare your homemade sweets pre-order and send a request via WhatsApp.'), component: CartPage });
