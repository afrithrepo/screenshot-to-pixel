import { useBakery } from './provider';
export function TreatArtwork({ kind = 'brownie', hero = false }: { kind?: 'brownie' | 'cupcake' | 'sweet' | 'cake'; hero?: boolean }) {
  const { t } = useBakery();
  return <div className={`treat-art ${kind} ${hero ? 'hero-art' : ''}`} role="img" aria-label={t('art')}>
    <div className="art-sun" /><div className="art-line art-line-one" /><div className="art-line art-line-two" />
    <div className="plate"><div className="plate-rim" />{kind === 'brownie' ? <><div className="brownie-piece piece-one"><i /><i /><i /></div><div className="brownie-piece piece-two"><i /><i /><i /></div><div className="brownie-piece piece-three"><i /><i /><i /></div></> : kind === 'cupcake' ? <><div className="cupcake-shape"><div className="frosting"><i /><i /><i /></div><div className="wrapper" /></div><div className="cupcake-shape second"><div className="frosting"><i /><i /><i /></div><div className="wrapper" /></div></> : kind === 'cake' ? <div className="cake-shape"><div className="cake-top" /><div className="cake-flower">✿</div></div> : <><div className="sweet-piece s-one"/><div className="sweet-piece s-two"/><div className="sweet-piece s-three"/><div className="sweet-piece s-four"/></>}</div>
    <div className="art-crumb crumb-one"/><div className="art-crumb crumb-two"/><div className="art-crumb crumb-three"/>
    {hero && <><span className="art-caption">{t('small')}</span><div className="art-seal"><span>{t('handmade')}</span><span className="seal-flower">✿</span></div></>}
    <span className="art-disclaimer">{t('art')}</span>
  </div>;
}
