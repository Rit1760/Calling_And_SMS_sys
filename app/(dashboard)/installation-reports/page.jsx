'use client';

import { useMemo, useState } from 'react';
import PageHeader from '@/components/ui/PageHeader/PageHeader';
import Button from '@/components/ui/Button/Button';
import Card from '@/components/ui/Card/Card';
import SearchBar from '@/components/ui/SearchBar/SearchBar';
import Table from '@/components/ui/Table/Table';
import Pagination from '@/components/ui/Pagination/Pagination';
import Badge, { statusTone } from '@/components/ui/Badge/Badge';
import Icon from '@/components/ui/Icon/Icon';
import { usePagination } from '@/hooks/usePagination';
import { useDebounce } from '@/hooks/useDebounce';
import { installationReports } from '@/data/installationReports';
import './InstallationReports.css';

export default function InstallationReportsPage() {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 250);

  const filtered = useMemo(
    () =>
      installationReports.filter(
        (r) =>
          !debouncedSearch ||
          r.customer.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          r.machine.toLowerCase().includes(debouncedSearch.toLowerCase())
      ),
    [debouncedSearch]
  );

  const { page, setPage, totalPages, pageItems, total } = usePagination(filtered, 8);

  const columns = [
    { key: 'id', header: 'Report ID' },
    { key: 'customer', header: 'Customer', render: (row) => (
      <div>
        <p className="ir-cell__name">{row.customer}</p>
        <p className="ir-cell__sub">{row.company}</p>
      </div>
    ) },
    { key: 'machine', header: 'Machine', render: (row) => (
      <div>
        <p className="ir-cell__name">{row.machine}</p>
        <p className="ir-cell__sub">{row.model}</p>
      </div>
    ) },
    { key: 'engineer', header: 'Engineer' },
    { key: 'installDate', header: 'Install Date' },
    {
      key: 'checks',
      header: 'Checklist',
      render: (row) => (
        <div className="ir-checklist">
          <Icon name={row.powerVerified ? 'check' : 'close'} size={13} className={row.powerVerified ? 'ir-check--pass' : 'ir-check--fail'} title="Power verified" />
          <span className="ir-checklist__label">{row.trialRun}</span>
        </div>
      ),
    },
    { key: 'status', header: 'Status', render: (row) => <Badge tone={statusTone(row.status === 'Completed' ? 'Completed' : 'Pending')}>{row.status}</Badge> },
  ];

  return (
    <div className="page installation-reports-page">
      <PageHeader
        title="Installation Reports"
        description="Commissioning records for every new machine installed at a customer site."
        actions={<Button icon={<Icon name="plus" size={16} />}>New Report</Button>}
      />

      <Card padded className="ir-toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by customer or machine…" />
      </Card>

      <Card padded className="ir-table-card">
        <Table columns={columns} data={pageItems} emptyTitle="No installation reports found" />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} total={total} pageSize={8} />
      </Card>
    </div>
  );
}
