import { createFileRoute } from '@tanstack/react-router';
import { PolicyPage } from '../components/bakery/information';
import { bakeryHead } from '../lib/bakery-meta';
export const Route = createFileRoute('/privacy')({ head: () => bakeryHead('Privacy Policy', 'Read the Mariyam Bakes privacy policy.'), component: Policy });
function Policy() { return <PolicyPage type="privacy"/>; }
