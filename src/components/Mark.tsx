import { useId } from 'react';
import { MARK } from '../lib/mark-geo';
import { SantaHat } from './Season';

type Props = {
  className?: string;
  /** cor das partes "pretas" (ex.: branco em fundo escuro) */
  ink?: string;
  dots?: boolean;
  draw?: boolean;
  title?: string;
};

export function RingDefs({ id, ink = '#141414' }: { id: string; ink?: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-k`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={{ stopColor: ink, stopOpacity: 0.88 }} />
        <stop offset="1" style={{ stopColor: ink }} />
      </linearGradient>
      <linearGradient id={`${id}-r`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FF1A12" />
        <stop offset="0.55" stopColor="#E00000" />
        <stop offset="1" stopColor="#9E0000" />
      </linearGradient>
    </defs>
  );
}

export function Mark({ className, ink = '#141414', dots = true, draw = false, title }: Props) {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      className={`mark ${draw ? 'mark--draw' : ''} ${className ?? ''}`}
      viewBox="0 0 200 200"
      overflow="visible"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <RingDefs id={id} ink={ink} />
      <g fill="none" strokeWidth={MARK.stroke} strokeLinecap="round" strokeLinejoin="round">
        <path className="mark__k" pathLength={1} d={MARK.black} stroke={`url(#${id}-k)`} />
        <path className="mark__r" pathLength={1} d={MARK.red} stroke={`url(#${id}-r)`} />
      </g>
      {dots &&
        MARK.dots.map((d, i) => (
          <circle
            key={i}
            className="mark__dot"
            style={{ ['--i' as string]: i }}
            cx={d.x}
            cy={d.y}
            r={MARK.r}
            fill={d.tone === 'ink' ? ink : '#D10000'}
          />
        ))}
      {dots && <SantaHat />}
    </svg>
  );
}

export function Wordmark({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={`wordmark ${light ? 'wordmark--light' : ''} ${className ?? ''}`}>
      <span className="wordmark__elo">ELO</span> <span className="wordmark__forja">FORJA</span>
    </span>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="logo">
      <Mark className="logo__mark" ink={light ? '#FAFAFA' : '#141414'} />
      <Wordmark light={light} />
    </span>
  );
}
