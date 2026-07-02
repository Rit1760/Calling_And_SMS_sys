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
import Avatar from '@/components/ui/Avatar/Avatar';
import Icon from '@/components/ui/Icon/Icon';
import CallBoard from '@/components/modules/calls/CallBoard';
import { usePagination } from '@/hooks/usePagination';
import { useDebounce } from '@/hooks/useDebounce';
import { calls, CALL_PRIORITIES, CALL_STATUSES } from '@/data/calls';
import { engineers } from '@/data/engineers';
import './Calls.css';

export default function CallsPage() {
  const router = useRouter();
  const [view, setView] = useState('board');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [engineer, setEngineer] = useState('');
  const debouncedSearch = useDebounce(search, 250);

  const filtered = useMemo(
    () =>
      calls.filter((c) => {
        const matchesSearch =
          !debouncedSearch ||
          c.subject.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          c.id.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          c.customer.toLowerCase().includes(debouncedSearch.toLowerCase());
        const matchesStatus = !status || c.status === status;
        const matchesPriority = !priority || c.priority === priority;
        const matchesEngineer = !engineer || c.engineer === engineer;
        return matchesSearch && matchesStatus && matchesPriority && matchesEngineer;
      }),
    [debouncedSearch, status, priority, engineer]
  );

  const { page, setPage, totalPages, pageItems, total } = usePagination(filtered, 8);

  const columns = [
    {
      key: 'id',
      header: 'Ticket',
      render: (row) => (
        <div>
          <p className="calls-cell__id">{row.id}</p>
          <p className="calls-cell__subject">{row.subject}</p>
        </div>
      ),
    },
    { key: 'customer', header: 'Customer', render: (row) => (
      <div>
        <p className="calls-cell__customer">{row.customer}</p>
        <p className="calls-cell__sub">{row.company}</p>
      </div>
    ) },
    {
      key: 'engineer',
      header: 'Engineer',
      render: (row) =>
        row.engineer ? (
          <div className="calls-cell__engineer">
            <Avatar name={row.engineer} size={26} />
            <span>{row.engineer}</span>
          </div>
        ) : (
          <span className="calls-cell__unassigned">Unassigned</span>
        ),
    },
    { key: 'priority', header: 'Priority', render: (row) => <Badge tone={statusTone(row.priority)}>{row.priority}</Badge> },
    { key: 'status', header: 'Status', render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge> },
    { key: 'updatedAt', header: 'Updated', render: (row) => new Date(row.updatedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) },
  ];

  return (
    <div className="page calls-page">
      <PageHeader
        title="Call Management"
        description="Track, assign and resolve every service ticket across your customer base."
        actions={
          <>
            <div className="calls-view-toggle">
              <button className={view === 'board' ? 'active' : ''} onClick={() => setView('board')} aria-label="Board view">
                <Icon name="grid" size={16} />
              </button>
              <button className={view === 'table' ? 'active' : ''} onClick={() => setView('table')} aria-label="Table view">
                <Icon name="reports" size={16} />
              </button>
            </div>
            <Button icon={<Icon name="plus" size={16} />} onClick={() => router.push('/calls/new')}>
              New Ticket
            </Button>
          </>
        }
      />

      <Card padded className="calls-toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search tickets by ID, subject or customer…" className="calls-toolbar__search" />
        <Select value={status} onChange={(e) => setStatus(e.target.value)} options={CALL_STATUSES} placeholder="All Statuses" />
        <Select value={priority} onChange={(e) => setPriority(e.target.value)} options={CALL_PRIORITIES} placeholder="All Priorities" />
        <Select value={engineer} onChange={(e) => setEngineer(e.target.value)} options={engineers.map((e) => e.name)} placeholder="All Engineers" />
      </Card>

      {view === 'board' ? (
        <CallBoard calls={filtered} />
      ) : (
        <Card padded className="calls-table-card">
          <Table columns={columns} data={pageItems} onRowClick={(row) => router.push(`/calls/${row.id}`)} emptyTitle="No tickets found" />
          <Pagination page={page} totalPages={totalPages} onChange={setPage} total={total} pageSize={8} />
        </Card>
      )}
    </div>
  );
}
