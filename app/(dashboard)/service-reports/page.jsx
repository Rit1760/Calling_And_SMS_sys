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
import Drawer from '@/components/ui/Drawer/Drawer';
import { usePagination } from '@/hooks/usePagination';
import { useDebounce } from '@/hooks/useDebounce';
import { serviceReports } from '@/data/serviceReports';
import './ServiceReports.css';

export default function ServiceReportsPage() {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 250);
  const [active, setActive] = useState(null);

  const filtered = useMemo(
    () =>
      serviceReports.filter(
        (r) =>
          !debouncedSearch ||
          r.customer.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          r.machine.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          r.id.toLowerCase().includes(debouncedSearch.toLowerCase())
      ),
    [debouncedSearch]
  );

  const { page, setPage, totalPages, pageItems, total } = usePagination(filtered, 8);

  const columns = [
    { key: 'id', header: 'Report ID', render: (row) => <span className="sr-cell__id">{row.id}</span> },
    { key: 'customer', header: 'Customer', render: (row) => (
      <div>
        <p className="sr-cell__name">{row.customer}</p>
        <p className="sr-cell__sub">{row.company}</p>
      </div>
    ) },
    { key: 'machine', header: 'Machine' },
    { key: 'engineer', header: 'Engineer' },
    { key: 'date', header: 'Date' },
    { key: 'duration', header: 'Duration' },
    { key: 'outcome', header: 'Outcome', render: (row) => <Badge tone={statusTone(row.outcome === 'Resolved' ? 'Completed' : row.outcome)}>{row.outcome}</Badge> },
  ];

  return (
    <div className="page service-reports-page">
      <PageHeader
        title="Service Reports"
        description="Field reports submitted by engineers after every completed visit."
        actions={<Button icon={<Icon name="plus" size={16} />}>New Report</Button>}
      />

      <Card padded className="sr-toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by report ID, customer or machine…" />
      </Card>

      <Card padded className="sr-table-card">
        <Table columns={columns} data={pageItems} onRowClick={setActive} emptyTitle="No service reports found" />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} total={total} pageSize={8} />
      </Card>

      <Drawer open={!!active} onClose={() => setActive(null)} title={active?.id} subtitle={active?.customer}>
        {active && (
          <div className="sr-drawer">
            <div className="sr-drawer__row"><span>Company</span><p>{active.company}</p></div>
            <div className="sr-drawer__row"><span>Machine</span><p>{active.machine}</p></div>
            <div className="sr-drawer__row"><span>Engineer</span><p>{active.engineer}</p></div>
            <div className="sr-drawer__row"><span>Date</span><p>{active.date}</p></div>
            <div className="sr-drawer__row"><span>Duration</span><p>{active.duration}</p></div>
            <div className="sr-drawer__row"><span>Outcome</span><Badge tone={statusTone(active.outcome)}>{active.outcome}</Badge></div>
            <div className="sr-drawer__section">
              <h4>Work Done</h4>
              <p>{active.workDone}</p>
            </div>
            <div className="sr-drawer__section">
              <h4>Parts Used</h4>
              <p>{active.partsUsed}</p>
            </div>
            <div className="sr-drawer__signoff">
              <Icon name={active.customerSignoff ? 'successCircle' : 'clock'} size={16} />
              {active.customerSignoff ? 'Customer sign-off received' : 'Awaiting customer sign-off'}
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
