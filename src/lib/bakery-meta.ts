export function bakeryHead(title: string, description: string) {
  return { meta: [{ title: `${title} | Mariyam Bakes` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | Mariyam Bakes` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
