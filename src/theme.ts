/**
 * SimDeck theme — "cockpit at night".
 * Near-black panels, one warm amber accent for primary actions and a
 * sky cyan reserved for live data / links. Large, high-contrast type.
 */
export const colors = {
  bg: '#0A0E14',
  bgRaised: '#101722',
  card: '#131C29',
  cardBorder: '#22304A',
  inset: '#0D141F',
  text: '#E8EEF6',
  textDim: '#9FB0C3',
  textFaint: '#63758C',
  amber: '#FFB454',
  amberDim: '#8A6428',
  cyan: '#5EC8EB',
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
  sm: 8,
  md: 12,
  lg: 16,
};

export const fontSize = {
  caption: 12,
  small: 14,
  body: 16,
  large: 19,
  title: 24,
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
