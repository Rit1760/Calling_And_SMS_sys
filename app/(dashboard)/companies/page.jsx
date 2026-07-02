'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import PageHeader from '@/components/ui/PageHeader/PageHeader';
import Button from '@/components/ui/Button/Button';
import SearchBar from '@/components/ui/SearchBar/SearchBar';
import Card from '@/components/ui/Card/Card';
import Badge, { statusTone } from '@/components/ui/Badge/Badge';
import Icon from '@/components/ui/Icon/Icon';
import Modal from '@/components/ui/Modal/Modal';
import ConfirmDialog from '@/components/ui/ConfirmDialog/ConfirmDialog';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import EmptyState from '@/components/ui/EmptyState/EmptyState';
import CompanyForm from '@/components/modules/companies/CompanyForm';
import { useDebounce } from '@/hooks/useDebounce';
import { useGsap } from '@/hooks/useGsap';
import { useToast } from '@/context/ToastContext';
import { companies as seedCompanies } from '@/data/companies';
import './Companies.css';

export default function CompaniesPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [companies, setCompanies] = useState(seedCompanies);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 250);
  const [modalMode, setModalMode] = useState(null);
  const [active, setActive] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(
    () =>
      companies.filter(
        (c) =>
          !debouncedSearch ||
          c.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          c.industry.toLowerCase().includes(debouncedSearch.toLowerCase())
      ),
    [companies, debouncedSearch]
  );

  const gridRef = useGsap(({ gsap, el }) => {
    gsap.fromTo(
      el.querySelectorAll('.company-card'),
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: 'power2.out' }
    );
  }, [filtered.length]);

  const handleSave = (form) => {
    setSaving(true);
    setTimeout(() => {
      if (modalMode === 'edit' && active) {
        setCompanies((prev) => prev.map((c) => (c.id === active.id ? { ...c, ...form } : c)));
        toast.success('Company updated', `${form.name} has been updated.`);
      } else {
        setCompanies((prev) => [
          { ...form, id: `CMP-${1000 + prev.length + 1}`, customers: 0, machines: 0 },
          ...prev,
        ]);
        toast.success('Company added', `${form.name} has been added.`);
      }
      setSaving(false);
      setModalMode(null);
    }, 700);
  };

  const handleDelete = () => {
    setCompanies((prev) => prev.filter((c) => c.id !== deleteTarget.id));
    toast.success('Company deleted', `${deleteTarget.name} has been removed.`);
    setDeleteTarget(null);
  };

  return (
    <div className="page companies-page">
      <PageHeader
        title="Companies"
        description="Client organizations grouped across your manufacturing customer base."
        actions={
          <Button icon={<Icon name="plus" size={16} />} onClick={() => { setActive(null); setModalMode('add'); }}>
            Add Company
          </Button>
        }
      />

      <Card padded className="companies-toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search companies by name or industry…" />
      </Card>

      {filtered.length === 0 ? (
        <EmptyState icon="company" title="No companies found" description="Try a different search term." />
      ) : (
        <div className="companies-grid" ref={gridRef}>
          {filtered.map((c) => (
            <Card key={c.id} hover className="company-card" padded>
              <div className="company-card__header">
                <span className="company-card__icon"><Icon name="building" size={20} /></span>
                <Dropdown
                  align="right"
                  width={160}
                  trigger={({ toggle }) => (
                    <button type="button" className="company-card__menu" onClick={(e) => { e.stopPropagation(); toggle(); }}>
                      <Icon name="moreVertical" size={16} />
                    </button>
                  )}
                  items={[
                    { label: 'Edit', icon: <Icon name="edit" size={15} />, onClick: () => { setActive(c); setModalMode('edit'); } },
                    { label: 'View Locations', icon: <Icon name="location" size={15} />, onClick: () => router.push('/locations') },
                    { divider: true },
                    { label: 'Delete', icon: <Icon name="trash" size={15} />, danger: true, onClick: () => setDeleteTarget(c) },
                  ]}
                />
              </div>
              <h3 className="company-card__name">{c.name}</h3>
              <p className="company-card__industry">{c.industry}</p>
              <div className="company-card__meta">
                <span>{c.city}, {c.state}</span>
                <span>GST: {c.gst}</span>
              </div>
              <div className="company-card__stats">
                <div>
                  <strong>{c.customers}</strong>
                  <span>Customers</span>
                </div>
                <div>
                  <strong>{c.machines}</strong>
                  <span>Machines</span>
                </div>
              </div>
              <Badge tone={statusTone(c.status)} dot className="company-card__status">{c.status}</Badge>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={modalMode !== null}
        onClose={() => setModalMode(null)}
        title={modalMode === 'edit' ? 'Edit Company' : 'Add New Company'}
        size="md"
      >
        <CompanyForm
          initialValue={active}
          onSubmit={handleSave}
          onCancel={() => setModalMode(null)}
          loading={saving}
          submitLabel={modalMode === 'edit' ? 'Save Changes' : 'Add Company'}
        />
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title={`Delete ${deleteTarget?.name}?`}
        description="This will remove the company and unlink its customers. This action cannot be undone."
        confirmLabel="Delete Company"
      />
    </div>
  );
}
