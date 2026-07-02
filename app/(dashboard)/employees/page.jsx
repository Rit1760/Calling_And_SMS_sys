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
import Icon from '@/components/ui/Icon/Icon';
import { usePagination } from '@/hooks/usePagination';
import { useDebounce } from '@/hooks/useDebounce';
import { employees } from '@/data/employees';
import './Employees.css';

const DEPARTMENTS = [...new Set(employees.map((e) => e.department))];

export default function EmployeesPage() {
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const debouncedSearch = useDebounce(search, 250);

  const filtered = useMemo(
    () =>
      employees.filter((e) => {
        const matchesSearch =
          !debouncedSearch ||
          e.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          e.designation.toLowerCase().includes(debouncedSearch.toLowerCase());
        const matchesDept = !department || e.department === department;
        return matchesSearch && matchesDept;
      }),
    [debouncedSearch, department]
  );

  const { page, setPage, totalPages, pageItems, total } = usePagination(filtered, 8);

  const columns = [
    {
      key: 'name',
      header: 'Employee',
      render: (row) => (
        <div className="employees-cell">
          <Avatar name={row.name} size={32} />
          <div>
            <p className="employees-cell__name">{row.name}</p>
            <p className="employees-cell__sub">{row.designation}</p>
          </div>
        </div>
      ),
    },
    { key: 'department', header: 'Department', render: (row) => <Badge tone="accent">{row.department}</Badge> },
    { key: 'contact', header: 'Contact', render: (row) => (
      <div>
        <p className="employees-cell__sub">{row.phone}</p>
        <p className="employees-cell__sub">{row.email}</p>
      </div>
    ) },
    { key: 'joinDate', header: 'Join Date' },
    { key: 'status', header: 'Status', render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge> },
  ];

  return (
    <div className="page employees-page">
      <PageHeader
        title="Employees"
        description="Full internal directory across field service, support and management."
        actions={
          <Button icon={<Icon name="plus" size={16} />}>Add Employee</Button>
        }
      />

      <Card padded className="employees-toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search employees…" className="employees-toolbar__search" />
        <Select value={department} onChange={(e) => setDepartment(e.target.value)} options={DEPARTMENTS} placeholder="All Departments" />
      </Card>

      <Card padded className="employees-table-card">
        <Table columns={columns} data={pageItems} emptyTitle="No employees found" />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} total={total} pageSize={8} />
      </Card>
    </div>
  );
}
