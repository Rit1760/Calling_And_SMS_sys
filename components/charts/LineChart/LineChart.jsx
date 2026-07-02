'use client';

import { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import '@/components/charts/chartSetup';
import { getChartColors } from '@/components/charts/chartSetup';
import { useTheme } from '@/context/ThemeContext';
import './LineChart.css';

/**
 * datasets: [{ label, data, color? }]
 */
export default function LineChart({ labels = [], datasets = [], height = 280, filled = false }) {
  const { theme } = useTheme();

  const { data, options } = useMemo(() => {
    const c = getChartColors();
    const colorList = [c.accent, c.success, c.warning, c.danger, c.info];

    return {
      data: {
        labels,
        datasets: datasets.map((ds, idx) => {
          const color = ds.color || colorList[idx % colorList.length];
          return {
            label: ds.label,
            data: ds.data,
            borderColor: color,
            backgroundColor: filled ? `${color}22` : color,
            pointBackgroundColor: color,
            pointRadius: 3,
            pointHoverRadius: 5,
            tension: 0.4,
            fill: filled,
            borderWidth: 2.5,
          };
        }),
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            display: datasets.length > 1,
            position: 'top',
            align: 'end',
            labels: { color: c.text, usePointStyle: true, boxWidth: 8, font: { size: 12 } },
          },
          tooltip: {
            backgroundColor: c.surface,
            titleColor: c.text,
            bodyColor: c.text,
            borderColor: c.grid,
            borderWidth: 1,
            padding: 10,
            boxPadding: 4,
            usePointStyle: true,
          },
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: c.text, font: { size: 11 } } },
          y: { grid: { color: c.grid }, ticks: { color: c.text, font: { size: 11 } }, beginAtZero: true },
        },
      },
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [labels, datasets, filled, theme]);

  return (
    <div className="chart-box" style={{ height }}>
      <Line data={data} options={options} />
    </div>
  );
}
