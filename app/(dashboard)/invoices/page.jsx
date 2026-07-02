'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import PageHeader from '@/components/ui/PageHeader/PageHeader';
import Button from '@/components/ui/Button/Button';
import Card from '@/components/ui/Card/Card';
import SearchBar from '@/components/ui/SearchBar/SearchBar';
import Select from '@/components/ui/Select/Select';
import Table from '@/components/ui/Table/Table';
import Pagination from '@/components/ui/Pagination/Pagination';
import Badge, { statusTone } from '@/components/ui/Badge/Badge';
import Icon from '@/components/ui/Icon/Icon';
import Modal from '@/components/ui/Modal/Modal';
import { usePagination } from '@/hooks/usePagination';
import { useDebounce } from '@/hooks/useDebounce';
import { invoices } from '@/data/invoices';
import './Invoices.css';

export default function InvoicesPage() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const debouncedSearch = useDebounce(search, 250);
  const [active, setActive] = useState(null);

  const filtered = useMemo(
    () =>
      invoices.filter((i) => {
        const matchesSearch = !debouncedSearch || i.customer.toLowerCase().includes(debouncedSearch.toLowerCase()) || i.id.toLowerCase().includes(debouncedSearch.toLowerCase());
        const matchesStatus = !status || i.status === status;
        return matchesSearch && matchesStatus;
      }),
    [debouncedSearch, status]
  );

  const { page, setPage, totalPages, pageItems, total } = usePagination(filtered, 8);

  const totalRevenue = filtered.filter((i) => i.status === 'Paid').reduce((sum, i) => sum + i.total, 0);
  const totalOutstanding = filtered.filter((i) => i.status !== 'Paid').reduce((sum, i) => sum + i.total, 0);

  const columns = [
    { key: 'id', header: 'Invoice ID' },
    { key: 'customer', header: 'Customer', render: (row) => (
      <div>
        <p className="inv-cell__name">{row.customer}</p>
        <p className="inv-cell__sub">{row.company}</p>
      </div>
    ) },
    { key: 'type', header: 'Type', render: (row) => <Badge tone="accent">{row.type}</Badge> },
    { key: 'issueDate', header: 'Issue Date' },
    { key: 'dueDate', header: 'Due Date' },
    { key: 'total', header: 'Amount', align: 'right', render: (row) => `₹${row.total.toLocaleString('en-IN')}` },
    { key: 'status', header: 'Status', render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge> },
  ];

  return (
    <div className="page invoices-page">
      <PageHeader
        title="Invoices"
        description="Billing for service calls, AMC renewals and installations."
        actions={<Button icon={<Icon name="plus" size={16} />} onClick={() => router.push('/invoices/new')}>New Invoice</Button>}
      />

      <div className="invoices-summary">
        <Card padded className="invoices-summary__card">
          <span>Total Collected</span>
          <strong className="invoices-summary__value--success">₹{totalRevenue.toLocaleString('en-IN')}</strong>
        </Card>
        <Card padded className="invoices-summary__card">
          <span>Outstanding</span>
          <strong className="invoices-summary__value--warning">₹{totalOutstanding.toLocaleString('en-IN')}</strong>
        </Card>
        <Card padded className="invoices-summary__card">
          <span>Total Invoices</span>
          <strong>{filtered.length}</strong>
        </Card>
      </div>

      <Card padded className="invoices-toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by invoice ID or customer…" className="invoices-toolbar__search" />
        <Select value={status} onChange={(e) => setStatus(e.target.value)} options={['Paid', 'Unpaid', 'Overdue']} placeholder="All Status" />
      </Card>

      <Card padded className="invoices-table-card">
        <Table columns={columns} data={pageItems} onRowClick={setActive} emptyTitle="No invoices found" />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} total={total} pageSize={8} />
      </Card>

      <Modal open={!!active} onClose={() => setActive(null)} title="" size="md">
        {active && (
          <div className="invoice-view">
            <div className="invoice-view__header">
              <div>
                <h2>INVOICE</h2>
                <p>{active.id}</p>
              </div>
              <Badge tone={statusTone(active.status)} size="lg">{active.status}</Badge>
            </div>
            <div className="invoice-view__parties">
              <div>
                <span>Billed To</span>
                <p>{active.customer}</p>
                <p className="invoice-view__muted">{active.company}</p>
              </div>
              <div>
                <span>Issued</span>
                <p>{active.issueDate}</p>
                <span>Due</span>
                <p>{active.dueDate}</p>
              </div>
            </div>
            <table className="invoice-view__table">
              <thead>
                <tr><th>Description</th><th style={{ textAlign: 'right' }}>Amount</th></tr>
              </thead>
              <tbody>
                <tr><td>{active.type} — {active.relatedTo}</td><td style={{ textAlign: 'right' }}>₹{active.amount.toLocaleString('en-IN')}</td></tr>
                <tr><td>GST / Tax</td><td style={{ textAlign: 'right' }}>₹{active.tax.toLocaleString('en-IN')}</td></tr>
              </tbody>
              <tfoot>
                <tr><td>Total</td><td style={{ textAlign: 'right' }}>₹{active.total.toLocaleString('en-IN')}</td></tr>
              </tfoot>
            </table>
            <div className="invoice-view__actions">
              <Button variant="secondary" icon={<Icon name="download" size={16} />}>Download PDF</Button>
              <Button icon={<Icon name="mail" size={16} />}>Email Invoice</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
