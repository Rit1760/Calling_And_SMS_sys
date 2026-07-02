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
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Modal from '@/components/ui/Modal/Modal';
import Drawer from '@/components/ui/Drawer/Drawer';
import ConfirmDialog from '@/components/ui/ConfirmDialog/ConfirmDialog';
import CustomerForm from '@/components/modules/customers/CustomerForm';
import { useDebounce } from '@/hooks/useDebounce';
import { usePagination } from '@/hooks/usePagination';
import { useToast } from '@/context/ToastContext';
import { customers as seedCustomers } from '@/data/customers';
import { machines } from '@/data/machines';
import './Customers.css';

export default function CustomersPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [customers, setCustomers] = useState(seedCustomers);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [warrantyFilter, setWarrantyFilter] = useState('');
  const debouncedSearch = useDebounce(search, 250);

  const [modalMode, setModalMode] = useState(null); // 'add' | 'edit' | null
  const [activeCustomer, setActiveCustomer] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    return customers.filter((c) => {
      const matchesSearch =
        !debouncedSearch ||
        c.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        c.company.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        c.email.toLowerCase().includes(debouncedSearch.toLowerCase());
      const matchesStatus = !statusFilter || c.status === statusFilter;
      const matchesWarranty = !warrantyFilter || c.warranty === warrantyFilter;
      return matchesSearch && matchesStatus && matchesWarranty;
    });
  }, [customers, debouncedSearch, statusFilter, warrantyFilter]);

  const { page, setPage, totalPages, pageItems, total } = usePagination(filtered, 8);

  const openAdd = () => {
    setActiveCustomer(null);
    setModalMode('add');
  };
  const openEdit = (customer) => {
    setActiveCustomer(customer);
    setModalMode('edit');
  };
  const openProfile = (customer) => {
    setActiveCustomer(customer);
    setDrawerOpen(true);
  };

  const handleSave = (form) => {
    setSaving(true);
    setTimeout(() => {
      if (modalMode === 'edit' && activeCustomer) {
        setCustomers((prev) => prev.map((c) => (c.id === activeCustomer.id ? { ...c, ...form } : c)));
        toast.success('Customer updated', `${form.name} has been updated successfully.`);
      } else {
        const newCustomer = {
          ...form,
          id: `CUST-${3000 + customers.length + 1}`,
          company: form.companyId ? form.companyId : form.name,
          machines: 0,
        };
        setCustomers((prev) => [newCustomer, ...prev]);
        toast.success('Customer added', `${form.name} has been added to your customer list.`);
      }
      setSaving(false);
      setModalMode(null);
    }, 700);
  };

  const handleDelete = () => {
    setCustomers((prev) => prev.filter((c) => c.id !== deleteTarget.id));
    toast.success('Customer deleted', `${deleteTarget.name} has been removed.`);
    setDeleteTarget(null);
  };

  const columns = [
    {
      key: 'name',
      header: 'Customer',
      render: (row) => (
        <div className="customers-cell">
          <Avatar name={row.name} size={32} />
          <div>
            <p className="customers-cell__name">{row.name}</p>
            <p className="customers-cell__sub">{row.company}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'contact',
      header: 'Contact',
      render: (row) => (
        <div>
          <p className="customers-cell__sub">{row.phone}</p>
          <p className="customers-cell__sub">{row.email}</p>
        </div>
      ),
    },
    { key: 'city', header: 'Location', render: (row) => `${row.city}, ${row.state}` },
    { key: 'machines', header: 'Machines', align: 'center' },
    {
      key: 'warranty',
      header: 'Warranty',
      render: (row) => <Badge tone={statusTone(row.warranty)}>{row.warranty}</Badge>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge>,
    },
    {
      key: 'actions',
      header: '',
      align: 'right',
      render: (row) => (
        <Dropdown
          align="right"
          width={170}
          trigger={({ toggle }) => (
            <button type="button" className="customers-row-menu" onClick={(e) => { e.stopPropagation(); toggle(); }}>
              <Icon name="moreVertical" size={16} />
            </button>
          )}
          items={[
            { label: 'View Profile', icon: <Icon name="eye" size={15} />, onClick: () => openProfile(row) },
            { label: 'Edit', icon: <Icon name="edit" size={15} />, onClick: () => openEdit(row) },
            { divider: true },
            { label: 'Delete', icon: <Icon name="trash" size={15} />, danger: true, onClick: () => setDeleteTarget(row) },
          ]}
        />
      ),
    },
  ];

  const customerMachines = activeCustomer ? machines.filter((m) => m.customerId === activeCustomer.id) : [];

  return (
    <div className="page customers-page">
      <PageHeader
        title="Customers"
        description="Manage every customer contact linked to your manufacturing clients."
        actions={
          <>
            <Button variant="secondary" icon={<Icon name="upload" size={16} />}>
              Import
            </Button>
            <Button variant="secondary" icon={<Icon name="download" size={16} />}>
              Export
            </Button>
            <Button icon={<Icon name="plus" size={16} />} onClick={openAdd}>
              Add Customer
            </Button>
          </>
        }
      />

      <Card padded className="customers-toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name, company or email…" className="customers-toolbar__search" />
        <div className="customers-toolbar__filters">
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={['Active', 'Inactive']}
            placeholder="All Statuses"
          />
          <Select
            value={warrantyFilter}
            onChange={(e) => setWarrantyFilter(e.target.value)}
            options={['Active', 'Expiring Soon', 'Expired']}
            placeholder="All Warranty"
          />
          <Button variant="ghost" icon={<Icon name="filter" size={16} />}>
            More Filters
          </Button>
        </div>
      </Card>

      <Card padded className="customers-table-card">
        <Table
          columns={columns}
          data={pageItems}
          onRowClick={(row) => openProfile(row)}
          emptyTitle="No customers found"
          emptyDescription="Try a different search term or clear your filters."
        />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} total={total} pageSize={8} />
      </Card>

      <Modal
        open={modalMode !== null}
        onClose={() => setModalMode(null)}
        title={modalMode === 'edit' ? 'Edit Customer' : 'Add New Customer'}
        description="Fill in the customer details below."
        size="lg"
      >
        <CustomerForm
          initialValue={activeCustomer}
          onSubmit={handleSave}
          onCancel={() => setModalMode(null)}
          loading={saving}
          submitLabel={modalMode === 'edit' ? 'Save Changes' : 'Add Customer'}
        />
      </Modal>

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={activeCustomer?.name}
        subtitle={activeCustomer?.company}
      >
        {activeCustomer && (
          <div className="customer-profile">
            <div className="customer-profile__section">
              <h4>Contact Information</h4>
              <div className="customer-profile__row"><Icon name="phone" size={15} />{activeCustomer.phone}</div>
              <div className="customer-profile__row"><Icon name="mail" size={15} />{activeCustomer.email}</div>
              <div className="customer-profile__row"><Icon name="mapPin" size={15} />{activeCustomer.address}, {activeCustomer.city}, {activeCustomer.state} {activeCustomer.pinCode}</div>
            </div>
            <div className="customer-profile__section">
              <h4>Business Details</h4>
              <div className="customer-profile__grid">
                <div><span>GST</span><p>{activeCustomer.gst || '—'}</p></div>
                <div><span>Purchase Date</span><p>{activeCustomer.purchaseDate}</p></div>
                <div><span>Warranty</span><Badge tone={statusTone(activeCustomer.warranty)}>{activeCustomer.warranty}</Badge></div>
                <div><span>Status</span><Badge tone={statusTone(activeCustomer.status)}>{activeCustomer.status}</Badge></div>
              </div>
            </div>
            <div className="customer-profile__section">
              <h4>Machines ({customerMachines.length})</h4>
              {customerMachines.map((m) => (
                <div key={m.id} className="customer-profile__machine">
                  <Icon name="machine" size={16} />
                  <div>
                    <p>{m.name}</p>
                    <span>{m.model} · {m.serialNo}</span>
                  </div>
                  <Badge tone={statusTone(m.status)} size="sm">{m.status}</Badge>
                </div>
              ))}
            </div>
            <div className="customer-profile__actions">
              <Button variant="secondary" fullWidth icon={<Icon name="edit" size={16} />} onClick={() => { setDrawerOpen(false); openEdit(activeCustomer); }}>
                Edit Customer
              </Button>
              <Button fullWidth icon={<Icon name="plus" size={16} />} onClick={() => router.push('/calls/new')}>
                Create Ticket
              </Button>
            </div>
          </div>
        )}
      </Drawer>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title={`Delete ${deleteTarget?.name}?`}
        description="This will permanently remove the customer and their associated records. This action cannot be undone."
        confirmLabel="Delete Customer"
      />
    </div>
  );
}
