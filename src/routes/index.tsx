import { createFileRoute } from '@tanstack/react-router';
import { HomePage } from '../components/bakery/home';
import { bakeryHead } from '../lib/bakery-meta';
export const Route = createFileRoute('/')({ head: () => bakeryHead('Homemade Goodness, Rooted in Tradition', 'Explore homemade traditional Tamil sweets and modern bakes from Mariyam Bakes. Made with care in Tamil Nadu. Pre-order through WhatsApp.'), component: HomePage });
