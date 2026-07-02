'use client';

import { useState } from 'react';
import PageHeader from '@/components/ui/PageHeader/PageHeader';
import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Icon from '@/components/ui/Icon/Icon';
import Select from '@/components/ui/Select/Select';
import { useToast } from '@/context/ToastContext';
import './Reports.css';

const REPORT_TYPES = [
  { id: 'monthly', title: 'Monthly Summary', description: 'Calls, revenue and SLA performance for the selected month.', icon: 'calendar' },
  { id: 'weekly', title: 'Weekly Summary', description: 'Week-over-week call volume and resolution trends.', icon: 'calendar' },
  { id: 'yearly', title: 'Yearly Overview', description: 'Annual performance across every module.', icon: 'analytics' },
  { id: 'engineer', title: 'Engineer Performance', description: 'Calls handled, SLA compliance and ratings per engineer.', icon: 'engineer' },
  { id: 'customer', title: 'Customer Report', description: 'Service history and satisfaction by customer.', icon: 'customers' },
  { id: 'revenue', title: 'Revenue Report', description: 'Invoicing, collections and outstanding dues.', icon: 'invoices' },
  { id: 'calls', title: 'Service Calls Report', description: 'Full ticket log with status and priority breakdown.', icon: 'calls' },
];

export default function ReportsPage() {
  const { toast } = useToast();
  const [range, setRange] = useState('This Month');
  const [generating, setGenerating] = useState(null);

  const handleExport = (report, format) => {
    setGenerating(`${report.id}-${format}`);
    setTimeout(() => {
      setGenerating(null);
      toast.success('Report exported', `${report.title} exported as ${format.toUpperCase()}.`);
    }, 900);
  };

  return (
    <div className="page reports-page">
      <PageHeader
        title="Reports"
        description="Generate and export reports across calls, revenue, customers and engineers."
        actions={
          <Select value={range} onChange={(e) => setRange(e.target.value)} options={['This Week', 'This Month', 'This Quarter', 'This Year']} />
        }
      />

      <div className="reports-grid">
        {REPORT_TYPES.map((report) => (
          <Card key={report.id} padded hover className="report-card">
            <span className="report-card__icon"><Icon name={report.icon} size={20} /></span>
            <h3>{report.title}</h3>
            <p>{report.description}</p>
            <div className="report-card__actions">
              <Button
                size="sm"
                variant="secondary"
                loading={generating === `${report.id}-excel`}
                icon={<Icon name="download" size={14} />}
                onClick={() => handleExport(report, 'excel')}
              >
                Excel
              </Button>
              <Button
                size="sm"
                variant="secondary"
                loading={generating === `${report.id}-csv`}
                icon={<Icon name="download" size={14} />}
                onClick={() => handleExport(report, 'csv')}
              >
                CSV
              </Button>
              <Button
                size="sm"
                loading={generating === `${report.id}-pdf`}
                icon={<Icon name="download" size={14} />}
                onClick={() => handleExport(report, 'pdf')}
              >
                PDF
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
