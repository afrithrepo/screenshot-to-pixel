import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { Catalogue } from '../components/bakery/catalogue';
import { bakeryHead } from '../lib/bakery-meta';
export const Route = createFileRoute('/modern-bakes')({ validateSearch: z.object({ q: z.string().optional() }), head: () => bakeryHead('Modern Bakes', 'Homemade brownies, blondies, cupcakes and cakes. Little indulgences from Mariyam Bakes.'), component: Modern });
function Modern() { const { q } = Route.useSearch(); const navigate = Route.useNavigate(); return <Catalogue category="modern" query={q ?? ''} onQuery={q => { navigate({ search: { q } }).catch(console.error); }}/>; }
