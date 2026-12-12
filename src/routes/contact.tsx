import { createFileRoute } from '@tanstack/react-router';
import { ContactPage } from '../components/bakery/information';
import { bakeryHead } from '../lib/bakery-meta';
export const Route = createFileRoute('/contact')({ head: () => bakeryHead('Contact', 'Contact Mariyam Bakes for pre-orders, availability and delivery questions.'), component: ContactPage });
