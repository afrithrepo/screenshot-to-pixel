import { Heart, Wheat, MessageCircle, MapPin, Clock3 } from 'lucide-react';
import { useBakery } from './provider';
import { WhatsAppContact } from './layout';
import { settings } from '../../data/settings';
export function StoryPage() {
  const { t } = useBakery();
  return <main className="container information-page"><div className="section-heading centered"><span className="eyebrow">{t('storyEyebrow')}</span><h1>{t('storyTitle')}</h1><Heart className="story-page-heart" size={42} strokeWidth={1}/></div><div className="prose"><p className="prose-lead">{t('storyDesc')}</p><p>{t('storyMore')}</p><div className="prose-divider"><Wheat size={32} strokeWidth={1}/></div><h2>{t('ordering')}</h2><p>{t('orderingDesc')}</p><WhatsAppContact/></div></main>;
}
export function ContactPage() {
  const { t } = useBakery();
  return <main className="container information-page"><div className="section-heading centered"><span className="eyebrow">{t('contact')}</span><h1>{t('contactTitle')}</h1><p>{t('contactDesc')}</p></div><div className="contact-grid"><article><MessageCircle size={32} strokeWidth={1}/><h2>WhatsApp</h2>{settings.whatsappNumber ? <><p>+{settings.whatsappNumber}</p><WhatsAppContact/></> : <p>{t('unavailable')}</p>}</article><article><MapPin size={32} strokeWidth={1}/><h2>{t('location')}</h2><p>{t('region')}</p><p>{t('delivery')}</p></article><article><Clock3 size={32} strokeWidth={1}/><h2>{t('preorder')}</h2><p>{t('confirmation')}</p></article></div><div className="ordering-note"><h2>{t('ordering')}</h2><p>{t('orderingDesc')}</p></div></main>;
}
export function PolicyPage({ type }: { type: 'privacy' | 'terms' }) {
  const { t } = useBakery();
  return <main className="container information-page"><div className="section-heading centered"><span className="eyebrow">{t('brand')}</span><h1>{t(type)}</h1><span className="preorder-pill">{t('draft')}</span></div><div className="prose"><p>{t(type === 'privacy' ? 'privacyText' : 'termsText')}</p><p>{t('confirmation')}</p><WhatsAppContact/></div></main>;
}
