import type { Bilingual } from '../i18n/translations';
export type Category = 'modern' | 'traditional';
export type Product = {
  id: string; name: Bilingual; description: Bilingual; category: Category;
  price: number | null; image: string | null; artwork: 'brownie' | 'cupcake' | 'sweet' | 'cake';
  ingredients: Bilingual | null; shelfLife: Bilingual | null; leadTime: Bilingual | null;
  availability: 'confirm'; preorder: boolean;
};
const modernDescription = { en: 'A homemade bake for your little moments of joy. Product details to be confirmed.', ta: 'உங்கள் மகிழ்ச்சித் தருணங்களுக்கான வீட்டுப் பேக்கிங் இனிப்பு. தயாரிப்பு விவரங்கள் உறுதி செய்யப்பட வேண்டும்.' };
const traditionalDescription = { en: 'A cherished regional sweet, made with a taste of home. Product details to be confirmed.', ta: 'வீட்டுச் சுவையுடன் தயாரிக்கும் பாரம்பரிய ஊர் இனிப்பு. தயாரிப்பு விவரங்கள் உறுதி செய்யப்பட வேண்டும்.' };
function product(id: string, en: string, ta: string, category: Category, artwork: Product['artwork']): Product {
  return { id, name: { en, ta }, category, artwork, description: category === 'modern' ? modernDescription : traditionalDescription,
    price: null, image: null, ingredients: null, shelfLife: null, leadTime: null, availability: 'confirm', preorder: true };
}
export const products: Product[] = [
  product('brownies', 'Brownies', 'பிரவுனிகள்', 'modern', 'brownie'),
  product('inji-kothu-paniyaram', 'Inji Kothu Paniyaram', 'இஞ்சி கொத்து பணியாரம்', 'traditional', 'sweet'),
  product('cupcakes', 'Cupcakes', 'கப்கேக்குகள்', 'modern', 'cupcake'),
  product('madakku-paniyaram', 'Madakku Paniyaram', 'மடக்கு பணியாரம்', 'traditional', 'sweet'),
  product('blondies', 'Blondies', 'பிளாண்டிகள்', 'modern', 'brownie'),
  product('cakes', 'Cakes', 'கேக்குகள்', 'modern', 'cake'),
  product('ottu-maavu', 'Ottu Maavu', 'ஒட்டு மாவு', 'traditional', 'sweet'),
  product('thothal', 'Thothal', 'தொதல்', 'traditional', 'sweet'),
  product('vengayya-paniyaram', 'Vengayya Paniyaram', 'வெங்காயப் பணியாரம்', 'traditional', 'sweet'),
];
export function filterProducts(query: string, category: string) {
  const q = query.toLocaleLowerCase().trim();
  return products.filter(p => (!category || p.category === category) && `${p.name.en} ${p.name.ta}`.toLocaleLowerCase().includes(q));
}
