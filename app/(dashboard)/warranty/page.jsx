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
import Icon from '@/components/ui/Icon/Icon';
import { usePagination } from '@/hooks/usePagination';
import { useDebounce } from '@/hooks/useDebounce';
import { warranties } from '@/data/warranty';
import './Warranty.css';

export default function WarrantyPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const debouncedSearch = useDebounce(search, 250);

  const filtered = useMemo(
    () =>
      warranties.filter((w) => {
        const matchesSearch = !debouncedSearch || w.customer.toLowerCase().includes(debouncedSearch.toLowerCase()) || w.machine.toLowerCase().includes(debouncedSearch.toLowerCase());
        const matchesStatus = !status || w.status === status;
        return matchesSearch && matchesStatus;
      }),
    [debouncedSearch, status]
  );

  const { page, setPage, totalPages, pageItems, total } = usePagination(filtered, 8);

  const columns = [
    { key: 'id', header: 'Warranty ID' },
    { key: 'customer', header: 'Customer' },
    { key: 'machine', header: 'Machine', render: (row) => (
      <div>
        <p className="warranty-cell__name">{row.machine}</p>
        <p className="warranty-cell__sub">{row.serialNo}</p>
      </div>
    ) },
    { key: 'type', header: 'Type', render: (row) => <Badge tone="accent">{row.type}</Badge> },
    { key: 'startDate', header: 'Start Date' },
    { key: 'endDate', header: 'End Date' },
    { key: 'claimsMade', header: 'Claims', align: 'center' },
    { key: 'status', header: 'Status', render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge> },
  ];

  return (
    <div className="page warranty-page">
      <PageHeader
        title="Warranty"
        description="Track warranty coverage and claim history for every installed machine."
        actions={<Button icon={<Icon name="plus" size={16} />}>Register Warranty</Button>}
      />

      <Card padded className="warranty-toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by customer or machine…" className="warranty-toolbar__search" />
        <Select value={status} onChange={(e) => setStatus(e.target.value)} options={['Active', 'Expiring Soon', 'Expired']} placeholder="All Status" />
      </Card>

      <Card padded className="warranty-table-card">
        <Table columns={columns} data={pageItems} emptyTitle="No warranty records found" />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} total={total} pageSize={8} />
      </Card>
    </div>
  );
}
