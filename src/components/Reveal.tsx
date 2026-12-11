import { useEffect, useRef, type ReactNode } from 'react';
import { watchReveals } from '../lib/reveals';

/** Wrapper de página/seção que liga os reveals dos filhos. */
export function Reveals({ children, className, as: Tag = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'main' | 'section' }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? watchReveals(ref.current) : undefined), []);
  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  );
}

/** Título com linhas que sobem em sequência. */
export function Lines({ lines, accentLast = false, className, id, as: Tag = 'h2' }: { lines: string[]; accentLast?: boolean; className?: string; id?: string; as?: 'h1' | 'h2' | 'h3' }) {
  return (
    <Tag id={id} className={`lines ${className ?? ''}`}>
      {lines.map((l, i) => (
        <span key={i} className="lines__row" data-reveal style={{ ['--i' as string]: i }}>
          <span className={accentLast && i === lines.length - 1 ? 'red' : undefined}>{l}</span>
        </span>
      ))}
    </Tag>
  );
}
