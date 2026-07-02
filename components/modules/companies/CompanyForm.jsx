'use client';

import { useState } from 'react';
import Input from '@/components/ui/Input/Input';
import Select from '@/components/ui/Select/Select';
import Button from '@/components/ui/Button/Button';
import './CompanyForm.css';

const INDUSTRIES = ['Steel & Metallurgy', 'Automotive', 'Textiles', 'Plastics', 'Pharmaceutical', 'Food & Beverage', 'Cement & Construction', 'Electronics'];
const STATES = ['Maharashtra', 'Gujarat', 'Tamil Nadu', 'Karnataka', 'Haryana', 'West Bengal', 'Rajasthan', 'Telangana'];

const empty = { name: '', industry: '', gst: '', city: '', state: '', status: 'Active' };

export default function CompanyForm({ initialValue, onSubmit, onCancel, loading = false, submitLabel = 'Save Company' }) {
  const [form, setForm] = useState({ ...empty, ...initialValue });
  const [errors, setErrors] = useState({});
  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setErrors({ name: 'Company name is required' });
      return;
    }
    onSubmit(form);
  };

  return (
    <form className="company-form" onSubmit={handleSubmit}>
      <div className="company-form__grid">
        <Input label="Company Name" required value={form.name} onChange={update('name')} error={errors.name} placeholder="e.g. Vertex Steel Industries" />
        <Select label="Industry" value={form.industry} onChange={update('industry')} options={INDUSTRIES} placeholder="Select industry" />
        <Input label="GST Number" value={form.gst} onChange={update('gst')} placeholder="22AAAAA0000A1Z5" />
        <Select label="State" value={form.state} onChange={update('state')} options={STATES} placeholder="Select state" />
        <Input label="City" value={form.city} onChange={update('city')} placeholder="City" />
        <Select label="Status" value={form.status} onChange={update('status')} options={['Active', 'Inactive']} />
      </div>
      <div className="company-form__actions">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit" loading={loading}>{submitLabel}</Button>
      </div>
    </form>
  );
}
