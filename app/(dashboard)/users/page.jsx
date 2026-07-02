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
import Avatar from '@/components/ui/Avatar/Avatar';
import Switch from '@/components/ui/Switch/Switch';
import Icon from '@/components/ui/Icon/Icon';
import Modal from '@/components/ui/Modal/Modal';
import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import { usePagination } from '@/hooks/usePagination';
import { useDebounce } from '@/hooks/useDebounce';
import { useToast } from '@/context/ToastContext';
import { users as seedUsers } from '@/data/users';
import { roles } from '@/data/roles';
import './Users.css';

export default function UsersPage() {
  const { toast } = useToast();
  const [users, setUsers] = useState(seedUsers);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const debouncedSearch = useDebounce(search, 250);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', role: 'Call Agent' });
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(
    () =>
      users.filter((u) => {
        const matchesSearch = !debouncedSearch || u.name.toLowerCase().includes(debouncedSearch.toLowerCase()) || u.email.toLowerCase().includes(debouncedSearch.toLowerCase());
        const matchesRole = !roleFilter || u.role === roleFilter;
        return matchesSearch && matchesRole;
      }),
    [users, debouncedSearch, roleFilter]
  );

  const { page, setPage, totalPages, pageItems, total } = usePagination(filtered, 8);

  const toggleStatus = (user) => {
    setUsers((prev) => prev.map((u) => (u.id === user.id ? { ...u, status: u.status === 'Active' ? 'Disabled' : 'Active' } : u)));
    toast.success(
      user.status === 'Active' ? 'User disabled' : 'User enabled',
      `${user.name} has been ${user.status === 'Active' ? 'disabled' : 'enabled'}.`
    );
  };

  const resetPassword = (user) => {
    toast.success('Password reset sent', `A reset link has been emailed to ${user.email}.`);
  };

  const handleCreate = (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setUsers((prev) => [
        { ...form, id: `USR-${100 + prev.length + 1}`, status: 'Active', lastLogin: '—', avatar: null },
        ...prev,
      ]);
      toast.success('User created', `${form.name} has been added with the ${form.role} role.`);
      setForm({ name: '', email: '', role: 'Call Agent' });
      setSaving(false);
      setModalOpen(false);
    }, 700);
  };

  const columns = [
    {
      key: 'name',
      header: 'User',
      render: (row) => (
        <div className="users-cell">
          <Avatar name={row.name} size={32} />
          <div>
            <p className="users-cell__name">{row.name}</p>
            <p className="users-cell__sub">{row.email}</p>
          </div>
        </div>
      ),
    },
    { key: 'role', header: 'Role', render: (row) => <Badge tone="accent">{row.role}</Badge> },
    { key: 'lastLogin', header: 'Last Login' },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <Switch checked={row.status === 'Active'} onChange={() => toggleStatus(row)} label={row.status} />,
    },
    {
      key: 'actions',
      header: '',
      align: 'right',
      render: (row) => (
        <Dropdown
          align="right"
          width={190}
          trigger={({ toggle }) => (
            <button type="button" className="users-row-menu" onClick={(e) => { e.stopPropagation(); toggle(); }}>
              <Icon name="moreVertical" size={16} />
            </button>
          )}
          items={[
            { label: 'Reset Password', icon: <Icon name="lock" size={15} />, onClick: () => resetPassword(row) },
            { label: 'View Audit Logs', icon: <Icon name="auditLogs" size={15} /> },
            { divider: true },
            { label: row.status === 'Active' ? 'Disable User' : 'Enable User', icon: <Icon name="shieldCheck" size={15} />, danger: row.status === 'Active', onClick: () => toggleStatus(row) },
          ]}
        />
      ),
    },
  ];

  return (
    <div className="page users-page">
      <PageHeader
        title="Users"
        description="System accounts and role assignments. Only admins can create new users."
        actions={<Button icon={<Icon name="plus" size={16} />} onClick={() => setModalOpen(true)}>Add User</Button>}
      />

      <Card padded className="users-toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search users by name or email…" className="users-toolbar__search" />
        <Select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} options={roles.map((r) => r.name)} placeholder="All Roles" />
      </Card>

      <Card padded className="users-table-card">
        <Table columns={columns} data={pageItems} emptyTitle="No users found" />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} total={total} pageSize={8} />
      </Card>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add New User" description="Create a system account with a specific role." size="sm">
        <form className="users-form" onSubmit={handleCreate}>
          <Input label="Full Name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Full name" />
          <Input label="Email" type="email" required value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} placeholder="name@servicedesk.com" />
          <Select label="Role" value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))} options={roles.map((r) => r.name)} />
          <p className="users-form__note">
            <Icon name="info" size={14} /> A temporary password will be emailed to the user.
          </p>
          <div className="users-form__actions">
            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" loading={saving}>Create User</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
