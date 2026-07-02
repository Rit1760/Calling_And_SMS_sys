'use client';

import LineChart from '@/components/charts/LineChart/LineChart';
import './AreaChart.css';

/** Thin wrapper over LineChart with the fill enabled — used for revenue/trend visuals. */
export default function AreaChart(props) {
  return (
    <div className="area-chart">
      <LineChart {...props} filled />
    </div>
  );
}
