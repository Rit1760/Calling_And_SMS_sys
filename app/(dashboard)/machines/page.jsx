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
import Drawer from '@/components/ui/Drawer/Drawer';
import { usePagination } from '@/hooks/usePagination';
import { useDebounce } from '@/hooks/useDebounce';
import { machines } from '@/data/machines';
import { calls } from '@/data/calls';
import './Machines.css';

const CATEGORIES = [...new Set(machines.map((m) => m.category))];

export default function MachinesPage() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const debouncedSearch = useDebounce(search, 250);
  const [active, setActive] = useState(null);

  const filtered = useMemo(
    () =>
      machines.filter((m) => {
        const matchesSearch =
          !debouncedSearch ||
          m.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          m.serialNo.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          m.customer.toLowerCase().includes(debouncedSearch.toLowerCase());
        const matchesCategory = !category || m.category === category;
        const matchesStatus = !status || m.status === status;
        return matchesSearch && matchesCategory && matchesStatus;
      }),
    [debouncedSearch, category, status]
  );

  const { page, setPage, totalPages, pageItems, total } = usePagination(filtered, 8);

  const columns = [
    {
      key: 'name',
      header: 'Machine',
      render: (row) => (
        <div>
          <p className="machines-cell__name">{row.name}</p>
          <p className="machines-cell__sub">{row.model} · {row.serialNo}</p>
        </div>
      ),
    },
    { key: 'customer', header: 'Customer' },
    { key: 'category', header: 'Category', render: (row) => <Badge tone="accent">{row.category}</Badge> },
    { key: 'status', header: 'Status', render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge> },
    { key: 'amcStatus', header: 'AMC', render: (row) => <Badge tone={statusTone(row.amcStatus)}>{row.amcStatus}</Badge> },
    { key: 'warrantyEnd', header: 'Warranty Until' },
  ];

  const machineCalls = active ? calls.filter((c) => c.machineId === active.id) : [];

  return (
    <div className="page machines-page">
      <PageHeader
        title="Machines"
        description="Every piece of equipment installed at a customer site, tracked for service."
        actions={
          <Button icon={<Icon name="plus" size={16} />} onClick={() => router.push('/customers')}>
            Register Machine
          </Button>
        }
      />

      <Card padded className="machines-toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by machine, serial or customer…" className="machines-toolbar__search" />
        <Select value={category} onChange={(e) => setCategory(e.target.value)} options={CATEGORIES} placeholder="All Categories" />
        <Select value={status} onChange={(e) => setStatus(e.target.value)} options={['Operational', 'Under Maintenance', 'Down']} placeholder="All Status" />
      </Card>

      <Card padded className="machines-table-card">
        <Table columns={columns} data={pageItems} onRowClick={setActive} emptyTitle="No machines found" emptyDescription="Try adjusting your filters." />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} total={total} pageSize={8} />
      </Card>

      <Drawer open={!!active} onClose={() => setActive(null)} title={active?.name} subtitle={active?.model}>
        {active && (
          <div className="machine-drawer">
            <div className="machine-drawer__section">
              <h4>Machine Details</h4>
              <div className="machine-drawer__grid">
                <div><span>Serial No.</span><p>{active.serialNo}</p></div>
                <div><span>Category</span><p>{active.category}</p></div>
                <div><span>Customer</span><p>{active.customer}</p></div>
                <div><span>Purchase Date</span><p>{active.purchaseDate}</p></div>
                <div><span>Warranty Until</span><p>{active.warrantyEnd}</p></div>
                <div><span>AMC Status</span><Badge tone={statusTone(active.amcStatus)}>{active.amcStatus}</Badge></div>
              </div>
            </div>
            <div className="machine-drawer__section">
              <h4>Service History ({machineCalls.length})</h4>
              {machineCalls.map((c) => (
                <div key={c.id} className="machine-drawer__ticket" onClick={() => router.push(`/calls/${c.id}`)}>
                  <Icon name="calls" size={15} />
                  <div>
                    <p>{c.subject}</p>
                    <span>{c.id} · {c.status}</span>
                  </div>
                </div>
              ))}
              {machineCalls.length === 0 && <p className="machine-drawer__empty">No service calls recorded yet.</p>}
            </div>
            <Button fullWidth icon={<Icon name="plus" size={16} />} onClick={() => router.push('/calls/new')}>
              Create Service Ticket
            </Button>
          </div>
        )}
      </Drawer>
    </div>
  );
}
