import { createFileRoute } from '@tanstack/react-router';
import { StoryPage } from '../components/bakery/information';
import { bakeryHead } from '../lib/bakery-meta';
export const Route = createFileRoute('/our-story')({ head: () => bakeryHead('Our Story', 'Meet Mariyam Bakes, a home-based bakery in Tamil Nadu inspired by traditional sweets and homemade goodness.'), component: StoryPage });
