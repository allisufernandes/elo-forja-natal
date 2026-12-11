/** Geometria do símbolo (viewBox 200×200): o losango-elo e as quatro pessoas. */
export const MARK = {
  black: 'M72.5 122.5 L50 100 L100 50 L125 75',
  red: 'M125 75 L150 100 L100 150 L72.5 122.5',
  dots: [
    { x: 100, y: 16, tone: 'ink' },
    { x: 16, y: 100, tone: 'ink' },
    { x: 184, y: 100, tone: 'red' },
    { x: 100, y: 184, tone: 'red' },
  ] as const,
  r: 15,
  stroke: 23,
};
