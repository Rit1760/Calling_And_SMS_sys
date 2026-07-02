'use client';

import { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import '@/components/charts/chartSetup';
import { getChartColors } from '@/components/charts/chartSetup';
import { useTheme } from '@/context/ThemeContext';
import './BarChart.css';

export default function BarChart({ labels = [], datasets = [], height = 280, horizontal = false, stacked = false }) {
  const { theme } = useTheme();

  const { data, options } = useMemo(() => {
    const c = getChartColors();
    const colorList = [c.accent, c.success, c.warning, c.danger, c.info];

    return {
      data: {
        labels,
        datasets: datasets.map((ds, idx) => ({
          label: ds.label,
          data: ds.data,
          backgroundColor: ds.color || colorList[idx % colorList.length],
          borderRadius: 6,
          maxBarThickness: 34,
        })),
      },
      options: {
        indexAxis: horizontal ? 'y' : 'x',
        responsive: true,
        maintainAspectRatio: false,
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
          },
        },
        scales: {
          x: {
            stacked,
            grid: { display: horizontal, color: c.grid },
            ticks: { color: c.text, font: { size: 11 } },
          },
          y: {
            stacked,
            grid: { display: !horizontal, color: c.grid },
            ticks: { color: c.text, font: { size: 11 } },
            beginAtZero: true,
          },
        },
      },
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [labels, datasets, horizontal, stacked, theme]);

  return (
    <div className="chart-box" style={{ height }}>
      <Bar data={data} options={options} />
    </div>
  );
}
