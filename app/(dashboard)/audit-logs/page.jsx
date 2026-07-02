'use client';

import { useMemo, useState } from 'react';
import PageHeader from '@/components/ui/PageHeader/PageHeader';
import Card from '@/components/ui/Card/Card';
import SearchBar from '@/components/ui/SearchBar/SearchBar';
import Select from '@/components/ui/Select/Select';
import Button from '@/components/ui/Button/Button';
import Table from '@/components/ui/Table/Table';
import Pagination from '@/components/ui/Pagination/Pagination';
import Badge from '@/components/ui/Badge/Badge';
import Icon from '@/components/ui/Icon/Icon';
import { usePagination } from '@/hooks/usePagination';
import { useDebounce } from '@/hooks/useDebounce';
import { auditLogs } from '@/data/auditLogs';
import './AuditLogs.css';

const MODULES = [...new Set(auditLogs.map((l) => l.module))];

export default function AuditLogsPage() {
  const [search, setSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState('');
  const debouncedSearch = useDebounce(search, 250);

  const filtered = useMemo(
    () =>
      auditLogs.filter((l) => {
        const matchesSearch =
          !debouncedSearch ||
          l.user.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          l.action.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          l.target.toLowerCase().includes(debouncedSearch.toLowerCase());
        const matchesModule = !moduleFilter || l.module === moduleFilter;
        return matchesSearch && matchesModule;
      }),
    [debouncedSearch, moduleFilter]
  );

  const { page, setPage, totalPages, pageItems, total } = usePagination(filtered, 10);

  const columns = [
    { key: 'user', header: 'User' },
    { key: 'action', header: 'Action' },
    { key: 'target', header: 'Target', render: (row) => <span className="audit-cell__target">{row.target}</span> },
    { key: 'module', header: 'Module', render: (row) => <Badge tone="accent">{row.module}</Badge> },
    { key: 'at', header: 'Timestamp' },
    { key: 'ip', header: 'IP Address' },
  ];

  return (
    <div className="page audit-logs-page">
      <PageHeader
        title="Audit Logs"
        description="A complete trail of every important action taken across the system."
        actions={<Button variant="secondary" icon={<Icon name="download" size={16} />}>Export</Button>}
      />

      <Card padded className="audit-toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by user, action or target…" className="audit-toolbar__search" />
        <Select value={moduleFilter} onChange={(e) => setModuleFilter(e.target.value)} options={MODULES} placeholder="All Modules" />
      </Card>

      <Card padded className="audit-table-card">
        <Table columns={columns} data={pageItems} emptyTitle="No audit logs found" />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} total={total} pageSize={10} />
      </Card>
    </div>
  );
}
