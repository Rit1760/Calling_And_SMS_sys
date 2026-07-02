'use client';

import { useState } from 'react';
import PageHeader from '@/components/ui/PageHeader/PageHeader';
import Card from '@/components/ui/Card/Card';
import Tabs from '@/components/ui/Tabs/Tabs';
import Checkbox from '@/components/ui/Checkbox/Checkbox';
import Button from '@/components/ui/Button/Button';
import Icon from '@/components/ui/Icon/Icon';
import { useToast } from '@/context/ToastContext';
import { permissionModules, roleNames, permissionMatrix } from '@/data/permissions';
import './Permissions.css';

export default function PermissionsPage() {
  const { toast } = useToast();
  const [activeRole, setActiveRole] = useState(roleNames[0]);
  const [matrix, setMatrix] = useState(permissionMatrix);

  const togglePermission = (moduleName, action) => {
    if (activeRole === 'Admin') return; // Admin always has full access
    setMatrix((prev) => ({
      ...prev,
      [activeRole]: {
        ...prev[activeRole],
        [moduleName]: {
          ...prev[activeRole][moduleName],
          [action]: !prev[activeRole][moduleName][action],
        },
      },
    }));
  };

  const handleSave = () => {
    toast.success('Permissions saved', `Updated permissions for the ${activeRole} role.`);
  };

  return (
    <div className="page permissions-page">
      <PageHeader
        title="Permissions"
        description="Fine-grained access control for every role across all modules."
        actions={<Button icon={<Icon name="check" size={16} />} onClick={handleSave}>Save Changes</Button>}
      />

      <Tabs
        tabs={roleNames.map((r) => ({ id: r, label: r }))}
        active={activeRole}
        onChange={setActiveRole}
        className="permissions-tabs"
      />

      <Card padded className="permissions-card">
        {activeRole === 'Admin' && (
          <p className="permissions-note">
            <Icon name="shieldCheck" size={14} /> The Admin role always has full access to every module and cannot be restricted.
          </p>
        )}
        <div className="permissions-table-wrap">
          <table className="permissions-table">
            <thead>
              <tr>
                <th>Module</th>
                <th>View</th>
                <th>Create</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {permissionModules.map((mod) => (
                <tr key={mod}>
                  <td className="permissions-table__module">{mod}</td>
                  {['view', 'create', 'edit', 'delete'].map((action) => (
                    <td key={action}>
                      <Checkbox
                        checked={matrix[activeRole][mod][action]}
                        onChange={() => togglePermission(mod, action)}
                        disabled={activeRole === 'Admin'}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
