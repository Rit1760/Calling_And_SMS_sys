'use client';

import { useState } from 'react';
import Input from '@/components/ui/Input/Input';
import Select from '@/components/ui/Select/Select';
import Textarea from '@/components/ui/Textarea/Textarea';
import Button from '@/components/ui/Button/Button';
import { companies } from '@/data/companies';
import './CustomerForm.css';

const STATES = ['Maharashtra', 'Gujarat', 'Tamil Nadu', 'Karnataka', 'Haryana', 'West Bengal', 'Rajasthan', 'Telangana'];

const emptyForm = {
  name: '', companyId: '', contactPerson: '', phone: '', email: '', address: '',
  gst: '', state: '', city: '', pinCode: '', purchaseDate: '', warranty: 'Active', status: 'Active',
};

export default function CustomerForm({ initialValue, onSubmit, onCancel, submitLabel = 'Save Customer', loading = false }) {
  const [form, setForm] = useState({ ...emptyForm, ...initialValue });
  const [errors, setErrors] = useState({});

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Customer name is required';
    if (!form.phone.trim()) next.phone = 'Phone number is required';
    if (!form.email.trim()) next.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  };

  return (
    <form className="customer-form" onSubmit={handleSubmit}>
      <div className="customer-form__grid">
        <Input label="Customer Name" required value={form.name} onChange={update('name')} error={errors.name} placeholder="Full name" />
        <Select
          label="Company"
          value={form.companyId}
          onChange={update('companyId')}
          options={companies.map((c) => ({ value: c.id, label: c.name }))}
          placeholder="Select company"
        />
        <Input label="Contact Person" value={form.contactPerson} onChange={update('contactPerson')} placeholder="Contact person" />
        <Input label="Phone" required value={form.phone} onChange={update('phone')} error={errors.phone} placeholder="+91 90000 00000" />
        <Input label="Email" required type="email" value={form.email} onChange={update('email')} error={errors.email} placeholder="name@company.com" />
        <Input label="GST Number" value={form.gst} onChange={update('gst')} placeholder="22AAAAA0000A1Z5" />
        <Select label="State" value={form.state} onChange={update('state')} options={STATES} placeholder="Select state" />
        <Input label="City" value={form.city} onChange={update('city')} placeholder="City" />
        <Input label="Pin Code" value={form.pinCode} onChange={update('pinCode')} placeholder="6-digit pin code" />
        <Input label="Purchase Date" type="date" value={form.purchaseDate} onChange={update('purchaseDate')} />
        <Select
          label="Warranty Status"
          value={form.warranty}
          onChange={update('warranty')}
          options={['Active', 'Expiring Soon', 'Expired']}
        />
        <Select label="Account Status" value={form.status} onChange={update('status')} options={['Active', 'Inactive']} />
      </div>
      <div className="customer-form__full">
        <Textarea label="Address" value={form.address} onChange={update('address')} placeholder="Full site / billing address" rows={3} />
      </div>
      <div className="customer-form__actions">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" loading={loading}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
