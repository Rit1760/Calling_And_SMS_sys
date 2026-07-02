'use client';

import { useRouter } from 'next/navigation';
import Icon from '@/components/ui/Icon/Icon';
import Button from '@/components/ui/Button/Button';
import Card from '@/components/ui/Card/Card';
import StatCard from '@/components/ui/StatCard/StatCard';
import Badge from '@/components/ui/Badge/Badge';
import AreaChart from '@/components/charts/AreaChart/AreaChart';
import BarChart from '@/components/charts/BarChart/BarChart';
import DoughnutChart from '@/components/charts/DoughnutChart/DoughnutChart';
import RecentActivity from '@/components/dashboard/RecentActivity/RecentActivity';
import EngineerStatusList from '@/components/dashboard/EngineerStatusList/EngineerStatusList';
import QuickActions from '@/components/dashboard/QuickActions/QuickActions';
import MiniCalendar from '@/components/dashboard/MiniCalendar/MiniCalendar';
import { useAuth } from '@/context/AuthContext';
import {
  dashboardStats,
  monthlyCallsTrend,
  callStatusDistribution,
  callPriorityDistribution,
  engineerPerformance,
  recentActivity,
} from '@/data/analytics';
import { engineers } from '@/data/engineers';
import './Dashboard.css';

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function DashboardPage() {
  const router = useRouter();
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0] || 'there';

  return (
    <div className="page dashboard-page">
      {/* Welcome header */}
      <div className="dashboard-welcome">
        <div>
          <h1 className="dashboard-welcome__title">
            {greeting()}, {firstName} 👋
          </h1>
          <p className="dashboard-welcome__subtitle">
            Here&apos;s what&apos;s happening across your service operations today,{' '}
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}.
          </p>
        </div>
        <div className="dashboard-welcome__actions">
          <Button variant="secondary" icon={<Icon name="download" size={16} />} onClick={() => router.push('/reports')}>
            Export Report
          </Button>
          <Button icon={<Icon name="plus" size={16} />} onClick={() => router.push('/calls/new')}>
            New Ticket
          </Button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="dashboard-stats">
        <StatCard icon="calls" label="Today's Calls" value={dashboardStats.todaysCalls} tone="accent" delay={0} />
        <StatCard icon="serviceReport" label="Open Calls" value={dashboardStats.openCalls} tone="info" delay={0.05} />
        <StatCard icon="clock" label="Pending Calls" value={dashboardStats.pendingCalls} tone="warning" delay={0.1} />
        <StatCard icon="successCircle" label="Completed" value={dashboardStats.completedCalls} tone="success" trend={{ direction: 'up', value: '12%' }} delay={0.15} />
        <StatCard icon="invoices" label="Revenue (MTD)" value={dashboardStats.revenueMonth} prefix="₹" tone="accent" trend={{ direction: 'up', value: '8.3%' }} delay={0.2} />
        <StatCard icon="star" label="CSAT Score" value={dashboardStats.customerSatisfaction} decimals={1} suffix=" / 5" tone="success" delay={0.25} />
      </div>

      {/* Main grid */}
      <div className="dashboard-grid">
        <div className="dashboard-grid__main">
          <Card className="dashboard-card" padded>
            <div className="dashboard-card__header">
              <div>
                <h3 className="dashboard-card__title">Calls Overview</h3>
                <p className="dashboard-card__subtitle">Created vs. resolved calls over the last 6 months</p>
              </div>
              <Badge tone="success">+9.2% vs last month</Badge>
            </div>
            <AreaChart
              labels={monthlyCallsTrend.labels}
              datasets={[
                { label: 'Created', data: monthlyCallsTrend.created },
                { label: 'Resolved', data: monthlyCallsTrend.resolved },
              ]}
              height={300}
            />
          </Card>

          <div className="dashboard-split">
            <Card className="dashboard-card" padded>
              <h3 className="dashboard-card__title">Call Status</h3>
              <p className="dashboard-card__subtitle">Current distribution across all tickets</p>
              <DoughnutChart
                labels={callStatusDistribution.labels}
                values={callStatusDistribution.values}
                centerLabel="Total Calls"
                height={260}
              />
            </Card>
            <Card className="dashboard-card" padded>
              <h3 className="dashboard-card__title">Priority Breakdown</h3>
              <p className="dashboard-card__subtitle">Open tickets grouped by priority</p>
              <BarChart
                labels={callPriorityDistribution.labels}
                datasets={[{ label: 'Tickets', data: callPriorityDistribution.values }]}
                height={260}
              />
            </Card>
          </div>

          <Card className="dashboard-card" padded>
            <h3 className="dashboard-card__title">Engineer Performance</h3>
            <p className="dashboard-card__subtitle">Calls handled this month, top performers first</p>
            <BarChart
              labels={engineerPerformance.map((e) => e.name.split(' ')[0])}
              datasets={[{ label: 'Calls Handled', data: engineerPerformance.map((e) => e.callsHandled) }]}
              height={280}
            />
          </Card>

          <RecentActivity items={recentActivity} />
        </div>

        <div className="dashboard-grid__side">
          <EngineerStatusList engineers={engineers} />
          <QuickActions />
          <MiniCalendar />
        </div>
      </div>
    </div>
  );
}
