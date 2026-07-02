'use client';

import { useRouter } from 'next/navigation';
import PageHeader from '@/components/ui/PageHeader/PageHeader';
import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Icon from '@/components/ui/Icon/Icon';
import { roles } from '@/data/roles';
import './Roles.css';

export default function RolesPage() {
  const router = useRouter();

  return (
    <div className="page roles-page">
      <PageHeader
        title="Roles"
        description="Define what each role can see and do across the platform."
        actions={<Button icon={<Icon name="plus" size={16} />}>Add Role</Button>}
      />

      <div className="roles-grid">
        {roles.map((role) => (
          <Card key={role.id} hover padded className="role-card">
            <span className={`role-card__icon role-card__icon--${role.color}`}>
              <Icon name="roles" size={20} />
            </span>
            <h3>{role.name}</h3>
            <p>{role.description}</p>
            <div className="role-card__footer">
              <span>{role.usersCount} users</span>
              <button type="button" onClick={() => router.push('/permissions')}>
                Manage Permissions <Icon name="arrowRight" size={13} />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
