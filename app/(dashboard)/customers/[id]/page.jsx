'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import PageHeader from '@/components/ui/PageHeader/PageHeader';
import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Icon from '@/components/ui/Icon/Icon';
import Avatar from '@/components/ui/Avatar/Avatar';
import Badge, { statusTone } from '@/components/ui/Badge/Badge';
import Tabs from '@/components/ui/Tabs/Tabs';
import EmptyState from '@/components/ui/EmptyState/EmptyState';
import { getCustomerById } from '@/data/customers';
import { getMachinesByCustomer } from '@/data/machines';
import { calls } from '@/data/calls';
import { invoices } from '@/data/invoices';
import './CustomerDetail.css';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'machines', label: 'Machines' },
  { id: 'tickets', label: 'Service History' },
  { id: 'invoices', label: 'Invoices' },
];

export default function CustomerDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [tab, setTab] = useState('overview');

  const customer = getCustomerById(id);
  if (!customer) {
    return (
      <div className="page">
        <EmptyState
          icon="customers"
          title="Customer not found"
          description="This customer may have been removed."
          actionLabel="Back to Customers"
          onAction={() => router.push('/customers')}
        />
      </div>
    );
  }

  const customerMachines = getMachinesByCustomer(customer.id);
  const customerCalls = calls.filter((c) => c.customerId === customer.id);
  const customerInvoices = invoices.filter((i) => i.customer === customer.name);

  return (
    <div className="page customer-detail-page">
      <PageHeader
        breadcrumb={
          <Link href="/customers" className="customer-detail__back">
            <Icon name="chevronLeft" size={12} /> Back to Customers
          </Link>
        }
        title={customer.name}
        description={customer.company}
        actions={
          <>
            <Button variant="secondary" icon={<Icon name="edit" size={16} />}>Edit</Button>
            <Button icon={<Icon name="plus" size={16} />} onClick={() => router.push('/calls/new')}>New Ticket</Button>
          </>
        }
      />

      <div className="customer-detail__hero">
        <Avatar name={customer.name} size={64} />
        <div className="customer-detail__hero-info">
          <div className="customer-detail__hero-row">
            <Icon name="phone" size={14} /> {customer.phone}
          </div>
          <div className="customer-detail__hero-row">
            <Icon name="mail" size={14} /> {customer.email}
          </div>
          <div className="customer-detail__hero-row">
            <Icon name="mapPin" size={14} /> {customer.city}, {customer.state} {customer.pinCode}
          </div>
        </div>
        <div className="customer-detail__hero-badges">
          <Badge tone={statusTone(customer.status)} dot>{customer.status}</Badge>
          <Badge tone={statusTone(customer.warranty)}>{customer.warranty} Warranty</Badge>
        </div>
      </div>

      <Tabs tabs={TABS} active={tab} onChange={setTab} className="customer-detail__tabs" />

      {tab === 'overview' && (
        <div className="customer-detail__overview">
          <Card padded>
            <h4>Business Details</h4>
            <div className="customer-detail__grid">
              <div><span>GST Number</span><p>{customer.gst || '—'}</p></div>
              <div><span>Purchase Date</span><p>{customer.purchaseDate}</p></div>
              <div><span>Contact Person</span><p>{customer.contactPerson}</p></div>
              <div><span>Total Machines</span><p>{customer.machines}</p></div>
            </div>
          </Card>
          <Card padded>
            <h4>Address</h4>
            <p className="customer-detail__address">{customer.address}, {customer.city}, {customer.state} — {customer.pinCode}</p>
          </Card>
        </div>
      )}

      {tab === 'machines' && (
        <div className="customer-detail__list">
          {customerMachines.length === 0 && <EmptyState icon="machine" title="No machines on record" />}
          {customerMachines.map((m) => (
            <Card key={m.id} padded className="customer-detail__row-card">
              <span className="customer-detail__row-icon"><Icon name="machine" size={18} /></span>
              <div className="customer-detail__row-info">
                <p>{m.name}</p>
                <span>{m.model} · {m.serialNo}</span>
              </div>
              <Badge tone={statusTone(m.status)}>{m.status}</Badge>
              <Badge tone={statusTone(m.amcStatus)}>{m.amcStatus}</Badge>
            </Card>
          ))}
        </div>
      )}

      {tab === 'tickets' && (
        <div className="customer-detail__list">
          {customerCalls.length === 0 && <EmptyState icon="calls" title="No service calls on record" />}
          {customerCalls.map((c) => (
            <Card key={c.id} padded className="customer-detail__row-card" onClick={() => router.push(`/calls/${c.id}`)}>
              <span className="customer-detail__row-icon"><Icon name="calls" size={18} /></span>
              <div className="customer-detail__row-info">
                <p>{c.subject}</p>
                <span>{c.id} · {c.machine}</span>
              </div>
              <Badge tone={statusTone(c.priority)}>{c.priority}</Badge>
              <Badge tone={statusTone(c.status)}>{c.status}</Badge>
            </Card>
          ))}
        </div>
      )}

      {tab === 'invoices' && (
        <div className="customer-detail__list">
          {customerInvoices.length === 0 && <EmptyState icon="invoices" title="No invoices on record" />}
          {customerInvoices.map((inv) => (
            <Card key={inv.id} padded className="customer-detail__row-card">
              <span className="customer-detail__row-icon"><Icon name="invoices" size={18} /></span>
              <div className="customer-detail__row-info">
                <p>{inv.id}</p>
                <span>{inv.type} · ₹{inv.total.toLocaleString('en-IN')}</span>
              </div>
              <Badge tone={statusTone(inv.status)}>{inv.status}</Badge>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
