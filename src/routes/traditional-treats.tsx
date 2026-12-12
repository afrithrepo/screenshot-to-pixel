import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { Catalogue } from '../components/bakery/catalogue';
import { bakeryHead } from '../lib/bakery-meta';
export const Route = createFileRoute('/traditional-treats')({ validateSearch: z.object({ q: z.string().optional() }), head: () => bakeryHead('Traditional Treats', 'Explore cherished traditional hometown sweets from Mariyam Bakes, Tamil Nadu.'), component: Traditional });
function Traditional() { const { q } = Route.useSearch(); const navigate = Route.useNavigate(); return <Catalogue category="traditional" query={q ?? ''} onQuery={q => { navigate({ search: { q } }).catch(console.error); }}/>; }
