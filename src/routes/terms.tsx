import { createFileRoute } from '@tanstack/react-router';
import { PolicyPage } from '../components/bakery/information';
import { bakeryHead } from '../lib/bakery-meta';
export const Route = createFileRoute('/terms')({ head: () => bakeryHead('Terms and Ordering Policy', 'Read the Mariyam Bakes terms and ordering policy.'), component: Policy });
function Policy() { return <PolicyPage type="terms"/>; }
