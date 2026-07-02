'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import PageHeader from '@/components/ui/PageHeader/PageHeader';
import Card from '@/components/ui/Card/Card';
import Input from '@/components/ui/Input/Input';
import Select from '@/components/ui/Select/Select';
import Button from '@/components/ui/Button/Button';
import Icon from '@/components/ui/Icon/Icon';
import { useToast } from '@/context/ToastContext';
import { customers } from '@/data/customers';
import './NewInvoice.css';

export default function NewInvoicePage() {
  const router = useRouter();
  const { toast } = useToast();
  const [form, setForm] = useState({ customerId: '', type: 'Service Call', amount: '', dueDate: '' });
  const [loading, setLoading] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const amount = Number(form.amount) || 0;
  const tax = Math.round(amount * 0.18);
  const total = amount + tax;

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('Invoice created', 'The invoice has been generated and emailed to the customer.');
      router.push('/invoices');
    }, 800);
  };

  return (
    <div className="page new-invoice-page">
      <PageHeader
        breadcrumb={
          <Link href="/invoices" className="new-invoice__back">
            <Icon name="chevronLeft" size={12} /> Back to Invoices
          </Link>
        }
        title="Create New Invoice"
        description="Generate a billing invoice for a service call, AMC renewal or installation."
      />

      <div className="new-invoice-layout">
        <Card padded>
          <form onSubmit={handleSubmit} className="new-invoice-form">
            <Select
              label="Customer"
              required
              value={form.customerId}
              onChange={update('customerId')}
              options={customers.map((c) => ({ value: c.id, label: `${c.name} — ${c.company}` }))}
              placeholder="Select customer"
            />
            <Select label="Invoice Type" value={form.type} onChange={update('type')} options={['Service Call', 'AMC Renewal', 'Installation']} />
            <Input label="Amount (before tax)" type="number" required value={form.amount} onChange={update('amount')} placeholder="0.00" />
            <Input label="Due Date" type="date" value={form.dueDate} onChange={update('dueDate')} />
            <div className="new-invoice-form__actions">
              <Button type="button" variant="secondary" onClick={() => router.push('/invoices')}>Cancel</Button>
              <Button type="submit" loading={loading} icon={<Icon name="plus" size={16} />}>Create Invoice</Button>
            </div>
          </form>
        </Card>

        <Card padded className="new-invoice-preview">
          <h4>Preview</h4>
          <div className="new-invoice-preview__row"><span>Subtotal</span><p>₹{amount.toLocaleString('en-IN')}</p></div>
          <div className="new-invoice-preview__row"><span>GST (18%)</span><p>₹{tax.toLocaleString('en-IN')}</p></div>
          <div className="new-invoice-preview__row new-invoice-preview__row--total"><span>Total</span><p>₹{total.toLocaleString('en-IN')}</p></div>
        </Card>
      </div>
    </div>
  );
}
