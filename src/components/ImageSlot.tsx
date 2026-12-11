import type { Img } from '../content';
import { Mark } from './Mark';

/**
 * Espaço de imagem. Com `src`, mostra a foto (com entrada suave); sem `src`, mostra um mockup
 * com a orientação e o tamanho recomendado, para o cliente saber o que enviar.
 */
export function ImageSlot({ img, className, dark = false, i = 0 }: { img: Img; className?: string; dark?: boolean; i?: number }) {
  const style = { aspectRatio: img.ratio, ['--i' as string]: i };
  if (img.src) {
    return (
      <figure className={`slot slot--img ${className ?? ''}`} style={style} data-reveal>
        <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
      </figure>
    );
  }
  return (
    <figure className={`slot slot--mock ${dark ? 'slot--dark' : ''} ${className ?? ''}`} style={style} data-reveal role="img" aria-label={`Espaço reservado para imagem: ${img.hint}`}>
      <div className="slot__inner">
        <Mark className="slot__mark" ink={dark ? '#FAFAFA' : '#141414'} />
        <span className="mono slot__tag">Imagem</span>
        <span className="slot__hint">{img.hint}</span>
        <span className="mono slot__size">{img.size} · {img.ratio.replace(/ /g, '')}</span>
      </div>
      <span className="slot__corner slot__corner--tl" aria-hidden="true" />
      <span className="slot__corner slot__corner--br" aria-hidden="true" />
    </figure>
  );
}
