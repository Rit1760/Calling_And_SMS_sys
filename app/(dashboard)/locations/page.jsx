'use client';

import { useMemo, useState } from 'react';
import PageHeader from '@/components/ui/PageHeader/PageHeader';
import Button from '@/components/ui/Button/Button';
import Card from '@/components/ui/Card/Card';
import SearchBar from '@/components/ui/SearchBar/SearchBar';
import Select from '@/components/ui/Select/Select';
import Table from '@/components/ui/Table/Table';
import Pagination from '@/components/ui/Pagination/Pagination';
import Badge from '@/components/ui/Badge/Badge';
import Icon from '@/components/ui/Icon/Icon';
import Modal from '@/components/ui/Modal/Modal';
import Input from '@/components/ui/Input/Input';
import { usePagination } from '@/hooks/usePagination';
import { useDebounce } from '@/hooks/useDebounce';
import { useToast } from '@/context/ToastContext';
import { locations as seedLocations } from '@/data/locations';
import { companies } from '@/data/companies';
import './Locations.css';

export default function LocationsPage() {
  const { toast } = useToast();
  const [locations, setLocations] = useState(seedLocations);
  const [search, setSearch] = useState('');
  const [companyFilter, setCompanyFilter] = useState('');
  const debouncedSearch = useDebounce(search, 250);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', address: '', city: '', state: '', pinCode: '', type: 'Manufacturing Plant' });
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(
    () =>
      locations.filter((l) => {
        const matchesSearch =
          !debouncedSearch ||
          l.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          l.city.toLowerCase().includes(debouncedSearch.toLowerCase());
        const matchesCompany = !companyFilter || l.companyId === companyFilter;
        return matchesSearch && matchesCompany;
      }),
    [locations, debouncedSearch, companyFilter]
  );

  const { page, setPage, totalPages, pageItems, total } = usePagination(filtered, 8);

  const companyName = (companyId) => companies.find((c) => c.id === companyId)?.name || '—';

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setLocations((prev) => [
        { ...form, id: `LOC-${2000 + prev.length + 1}`, companyId: companyFilter || companies[0].id, engineersAssigned: 0 },
        ...prev,
      ]);
      toast.success('Location added', `${form.name} has been added.`);
      setForm({ name: '', address: '', city: '', state: '', pinCode: '', type: 'Manufacturing Plant' });
      setSaving(false);
      setModalOpen(false);
    }, 700);
  };

  const columns = [
    { key: 'name', header: 'Location', render: (row) => (
      <div>
        <p className="locations-cell__name">{row.name}</p>
        <p className="locations-cell__sub">{row.address}</p>
      </div>
    ) },
    { key: 'company', header: 'Company', render: (row) => companyName(row.companyId) },
    { key: 'city', header: 'City / State', render: (row) => `${row.city}, ${row.state}` },
    { key: 'pinCode', header: 'Pin Code' },
    { key: 'type', header: 'Type', render: (row) => <Badge tone="accent">{row.type}</Badge> },
    { key: 'engineersAssigned', header: 'Engineers', align: 'center' },
  ];

  return (
    <div className="page locations-page">
      <PageHeader
        title="Locations"
        description="Plants, offices and service sites across every client company."
        actions={
          <Button icon={<Icon name="plus" size={16} />} onClick={() => setModalOpen(true)}>
            Add Location
          </Button>
        }
      />

      <Card padded className="locations-toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by location or city…" className="locations-toolbar__search" />
        <Select
          value={companyFilter}
          onChange={(e) => setCompanyFilter(e.target.value)}
          options={companies.map((c) => ({ value: c.id, label: c.name }))}
          placeholder="All Companies"
        />
      </Card>

      <Card padded className="locations-table-card">
        <Table columns={columns} data={pageItems} emptyTitle="No locations found" emptyDescription="Try adjusting your filters." />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} total={total} pageSize={8} />
      </Card>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add New Location" size="md">
        <form className="locations-form" onSubmit={handleSubmit}>
          <Input label="Location Name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="e.g. Chakan Plant" />
          <Input label="Address" required value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} placeholder="Street / plot address" />
          <div className="locations-form__grid">
            <Input label="City" value={form.city} onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))} />
            <Input label="State" value={form.state} onChange={(e) => setForm((f) => ({ ...f, state: e.target.value }))} />
            <Input label="Pin Code" value={form.pinCode} onChange={(e) => setForm((f) => ({ ...f, pinCode: e.target.value }))} />
          </div>
          <Select
            label="Type"
            value={form.type}
            onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
            options={['Manufacturing Plant', 'Corporate Office', 'Warehouse']}
          />
          <div className="locations-form__actions">
            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" loading={saving}>Add Location</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
