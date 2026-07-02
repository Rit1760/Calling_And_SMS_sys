'use client';

import { useMemo } from 'react';
import { Doughnut } from 'react-chartjs-2';
import '@/components/charts/chartSetup';
import { CHART_PALETTE, getChartColors } from '@/components/charts/chartSetup';
import { useTheme } from '@/context/ThemeContext';
import './DoughnutChart.css';

export default function DoughnutChart({ labels = [], values = [], height = 260, colors, centerLabel }) {
  const { theme } = useTheme();

  const { data, options } = useMemo(() => {
    const c = getChartColors();
    const palette = colors || CHART_PALETTE;

    return {
      data: {
        labels,
        datasets: [
          {
            data: values,
            backgroundColor: palette,
            borderColor: c.surface,
            borderWidth: 2,
            hoverOffset: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '68%',
        plugins: {
          legend: {
            position: centerLabel ? 'bottom' : 'right',
            labels: { color: c.text, usePointStyle: true, boxWidth: 8, font: { size: 12 }, padding: 14 },
          },
          tooltip: {
            backgroundColor: c.surface,
            titleColor: c.text,
            bodyColor: c.text,
            borderColor: c.grid,
            borderWidth: 1,
            padding: 10,
          },
        },
      },
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [labels, values, colors, theme, centerLabel]);

  const total = values.reduce((a, b) => a + b, 0);

  return (
    <div className="doughnut-chart" style={{ height }}>
      <Doughnut data={data} options={options} />
      {centerLabel && (
        <div className="doughnut-chart__center">
          <span className="doughnut-chart__value">{total}</span>
          <span className="doughnut-chart__label">{centerLabel}</span>
        </div>
      )}
    </div>
  );
}
