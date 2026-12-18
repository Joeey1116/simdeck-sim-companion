/**
 * SimDeck theme — "cockpit at night".
 * Near-black panels, one warm amber accent for primary actions and a
 * sky cyan reserved for live data / links. Large, high-contrast type.
 */
export const colors = {
  bg: '#070C16',
  bgRaised: '#0E1830',
  card: '#101A2C',
  cardBorder: '#24365A',
  inset: '#0A1220',
  text: '#E8EEF6',
  textDim: '#9FB0C3',
  textFaint: '#63758C',
  amber: '#FFB454',
  amberDim: '#8A6428',
  cyan: '#4CC9F0',
  cyanDim: '#2C5A70',
  green: '#3FB950',
  blue: '#58A6FF',
  red: '#F85149',
  magenta: '#D371F7',
  dangerBg: '#2A1215',
  dangerBorder: '#5C2326',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const radius = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 24,
};

export const fontSize = {
  caption: 12,
  small: 14,
  body: 16,
  large: 19,
  title: 28,
  hero: 34,
};

/** Max content width so the app stays readable at iPad / desktop widths. */
export const CONTENT_MAX_WIDTH = 920;

export function flightCategoryColor(cat: string | undefined): string {
  switch ((cat ?? '').toUpperCase()) {
    case 'VFR':
      return colors.green;
    case 'MVFR':
      return colors.blue;
    case 'IFR':
      return colors.red;
    case 'LIFR':
      return colors.magenta;
    default:
      return colors.textDim;
  }
}
