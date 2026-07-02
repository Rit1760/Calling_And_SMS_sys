'use client';

import { useState } from 'react';
import PageHeader from '@/components/ui/PageHeader/PageHeader';
import Card from '@/components/ui/Card/Card';
import StatCard from '@/components/ui/StatCard/StatCard';
import Icon from '@/components/ui/Icon/Icon';
import Badge from '@/components/ui/Badge/Badge';
import LineChart from '@/components/charts/LineChart/LineChart';
import AreaChart from '@/components/charts/AreaChart/AreaChart';
import BarChart from '@/components/charts/BarChart/BarChart';
import DoughnutChart from '@/components/charts/DoughnutChart/DoughnutChart';
import {
  dashboardStats, weeklyCallsTrend, monthlyCallsTrend, revenueTrend,
  callStatusDistribution, callPriorityDistribution, engineerPerformance, customersByIndustry,
} from '@/data/analytics';
import './Analytics.css';

const RANGES = ['This Week', 'This Month'];

export default function AnalyticsPage() {
  const [range, setRange] = useState('This Month');
  const trend = range === 'This Week' ? weeklyCallsTrend : monthlyCallsTrend;

  return (
    <div className="page analytics-page">
      <PageHeader
        title="Analytics"
        description="Deep insights into service performance, revenue and team productivity."
        actions={
          <div className="analytics-range">
            {RANGES.map((r) => (
              <button key={r} className={range === r ? 'active' : ''} onClick={() => setRange(r)}>
                {r}
              </button>
            ))}
          </div>
        }
      />

      <div className="analytics-stats">
        <StatCard icon="calls" label="Total Calls" value={dashboardStats.todaysCalls * 12} tone="accent" delay={0} />
        <StatCard icon="clock" label="Avg. Resolution" value={dashboardStats.avgResolutionHours} decimals={1} suffix=" hrs" tone="info" delay={0.05} />
        <StatCard icon="invoices" label="Revenue (MTD)" value={dashboardStats.revenueMonth} prefix="₹" tone="success" delay={0.1} />
        <StatCard icon="star" label="CSAT" value={dashboardStats.customerSatisfaction} decimals={1} suffix=" / 5" tone="warning" delay={0.15} />
      </div>

      <div className="analytics-grid">
        <Card padded className="analytics-card analytics-card--wide">
          <div className="analytics-card__header">
            <h3>Calls Trend</h3>
            <Badge tone="success">Live</Badge>
          </div>
          <LineChart
            labels={trend.labels}
            datasets={[{ label: 'Created', data: trend.created }, { label: 'Resolved', data: trend.resolved }]}
            height={300}
          />
        </Card>

        <Card padded className="analytics-card">
          <h3>Call Status Distribution</h3>
          <DoughnutChart labels={callStatusDistribution.labels} values={callStatusDistribution.values} height={260} />
        </Card>

        <Card padded className="analytics-card">
          <h3>Priority Breakdown</h3>
          <BarChart labels={callPriorityDistribution.labels} datasets={[{ label: 'Tickets', data: callPriorityDistribution.values }]} height={260} />
        </Card>

        <Card padded className="analytics-card analytics-card--wide">
          <h3>Revenue Trend</h3>
          <AreaChart labels={revenueTrend.labels} datasets={[{ label: 'Revenue (₹)', data: revenueTrend.revenue, color: '#16a34a' }]} height={280} />
        </Card>

        <Card padded className="analytics-card">
          <h3>Customers by Industry</h3>
          <DoughnutChart labels={customersByIndustry.labels} values={customersByIndustry.values} height={260} />
        </Card>

        <Card padded className="analytics-card analytics-card--wide">
          <h3>Engineer Performance</h3>
          <div className="analytics-performance-table">
            <table>
              <thead>
                <tr><th>Engineer</th><th>Calls Handled</th><th>Avg. Resolution</th><th>Rating</th><th>SLA Compliance</th></tr>
              </thead>
              <tbody>
                {engineerPerformance.map((e) => (
                  <tr key={e.name}>
                    <td>{e.name}</td>
                    <td>{e.callsHandled}</td>
                    <td>{e.avgResolutionHrs}h</td>
                    <td><Icon name="star" size={13} className="analytics-star" /> {e.rating}</td>
                    <td>{e.slaCompliance}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
