import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

/** Reads live CSS custom properties so charts follow the active theme (light/dark). */
export function getChartColors() {
  if (typeof window === 'undefined') {
    return {
      accent: '#2563eb', success: '#16a34a', warning: '#d97706', danger: '#dc2626', info: '#0891b2',
      text: '#565c66', grid: '#e6e8ec', surface: '#ffffff',
    };
  }
  const styles = getComputedStyle(document.documentElement);
  const read = (name, fallback) => styles.getPropertyValue(name)?.trim() || fallback;
  return {
    accent: read('--color-accent', '#2563eb'),
    success: read('--color-success', '#16a34a'),
    warning: read('--color-warning', '#d97706'),
    danger: read('--color-danger', '#dc2626'),
    info: read('--color-info', '#0891b2'),
    text: read('--color-text-secondary', '#565c66'),
    grid: read('--color-border', '#e6e8ec'),
    surface: read('--color-surface', '#ffffff'),
  };
}

export const CHART_PALETTE = ['#2563eb', '#0891b2', '#7c3aed', '#d97706', '#16a34a', '#dc2626', '#be123c', '#0f766e'];

export default ChartJS;
