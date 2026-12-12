import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { Catalogue } from '../components/bakery/catalogue';
import { bakeryHead } from '../lib/bakery-meta';
export const Route = createFileRoute('/shop')({ validateSearch: z.object({ q: z.string().optional() }), head: () => bakeryHead('Our Menu', 'Discover traditional sweets, brownies, cupcakes and homemade bakes. Browse the Mariyam Bakes pre-order menu.'), component: Shop });
function Shop() { const { q } = Route.useSearch(); const navigate = Route.useNavigate(); return <Catalogue query={q ?? ''} onQuery={q => { navigate({ search: { q } }).catch(console.error); }}/>; }
