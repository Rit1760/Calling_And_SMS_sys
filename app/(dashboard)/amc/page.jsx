'use client';

import { useMemo, useState } from 'react';
import PageHeader from '@/components/ui/PageHeader/PageHeader';
import Button from '@/components/ui/Button/Button';
import Card from '@/components/ui/Card/Card';
import SearchBar from '@/components/ui/SearchBar/SearchBar';
import Select from '@/components/ui/Select/Select';
import Table from '@/components/ui/Table/Table';
import Pagination from '@/components/ui/Pagination/Pagination';
import Badge, { statusTone } from '@/components/ui/Badge/Badge';
import ProgressBar from '@/components/ui/ProgressBar/ProgressBar';
import Icon from '@/components/ui/Icon/Icon';
import { usePagination } from '@/hooks/usePagination';
import { useDebounce } from '@/hooks/useDebounce';
import { useToast } from '@/context/ToastContext';
import { amcContracts } from '@/data/amc';
import './AMC.css';

export default function AmcPage() {
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const debouncedSearch = useDebounce(search, 250);

  const filtered = useMemo(
    () =>
      amcContracts.filter((a) => {
        const matchesSearch = !debouncedSearch || a.customer.toLowerCase().includes(debouncedSearch.toLowerCase()) || a.machine.toLowerCase().includes(debouncedSearch.toLowerCase());
        const matchesStatus = !status || a.status === status;
        return matchesSearch && matchesStatus;
      }),
    [debouncedSearch, status]
  );

  const { page, setPage, totalPages, pageItems, total } = usePagination(filtered, 8);

  const columns = [
    { key: 'id', header: 'Contract ID' },
    { key: 'customer', header: 'Customer', render: (row) => (
      <div>
        <p className="amc-cell__name">{row.customer}</p>
        <p className="amc-cell__sub">{row.company}</p>
      </div>
    ) },
    { key: 'machine', header: 'Machine' },
    { key: 'contractType', header: 'Type', render: (row) => <Badge tone="accent">{row.contractType}</Badge> },
    {
      key: 'visits',
      header: 'Visits Used',
      render: (row) => (
        <div className="amc-progress">
          <ProgressBar value={row.visitsCompleted} max={row.visitsTotal} tone="accent" size="sm" />
          <span>{row.visitsCompleted}/{row.visitsTotal}</span>
        </div>
      ),
    },
    { key: 'endDate', header: 'Expires On' },
    { key: 'value', header: 'Value', align: 'right', render: (row) => `₹${row.value.toLocaleString('en-IN')}` },
    { key: 'status', header: 'Status', render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge> },
    {
      key: 'actions', header: '', align: 'right',
      render: (row) => (
        <Button
          size="sm"
          variant="secondary"
          onClick={() => toast.success('Reminder sent', `AMC renewal reminder sent to ${row.customer} via SMS & email.`)}
        >
          Send Reminder
        </Button>
      ),
    },
  ];

  return (
    <div className="page amc-page">
      <PageHeader
        title="AMC Contracts"
        description="Annual maintenance contracts, renewal status and visit utilization."
        actions={<Button icon={<Icon name="plus" size={16} />}>New Contract</Button>}
      />

      <Card padded className="amc-toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by customer or machine…" className="amc-toolbar__search" />
        <Select value={status} onChange={(e) => setStatus(e.target.value)} options={['Active', 'Expiring Soon', 'Expired']} placeholder="All Status" />
      </Card>

      <Card padded className="amc-table-card">
        <Table columns={columns} data={pageItems} emptyTitle="No AMC contracts found" />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} total={total} pageSize={8} />
      </Card>
    </div>
  );
}
