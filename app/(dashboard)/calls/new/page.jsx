'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import PageHeader from '@/components/ui/PageHeader/PageHeader';
import Card from '@/components/ui/Card/Card';
import Input from '@/components/ui/Input/Input';
import Select from '@/components/ui/Select/Select';
import Textarea from '@/components/ui/Textarea/Textarea';
import Button from '@/components/ui/Button/Button';
import Icon from '@/components/ui/Icon/Icon';
import { useToast } from '@/context/ToastContext';
import { customers } from '@/data/customers';
import { machines } from '@/data/machines';
import { engineers } from '@/data/engineers';
import { CALL_PRIORITIES } from '@/data/calls';
import './NewCall.css';

export default function NewCallPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [form, setForm] = useState({
    customerId: '', machineId: '', subject: '', description: '', priority: 'Medium', engineerId: '', notifySms: true, notifyEmail: true,
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const availableMachines = useMemo(
    () => machines.filter((m) => m.customerId === form.customerId),
    [form.customerId]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.customerId) nextErrors.customerId = 'Select a customer';
    if (!form.subject.trim()) nextErrors.subject = 'Subject is required';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('Ticket created', 'The customer has been notified via SMS and email.');
      router.push('/calls');
    }, 800);
  };

  return (
    <div className="page new-call-page">
      <PageHeader
        breadcrumb={
          <Link href="/calls" className="new-call__back">
            <Icon name="chevronLeft" size={12} /> Back to Calls
          </Link>
        }
        title="Create New Ticket"
        description="Log a new service call and optionally assign it to an engineer right away."
      />

      <div className="new-call-layout">
        <Card padded className="new-call-form-card">
          <form onSubmit={handleSubmit} className="new-call-form">
            <div className="new-call-form__grid">
              <Select
                label="Customer"
                required
                value={form.customerId}
                onChange={update('customerId')}
                options={customers.map((c) => ({ value: c.id, label: `${c.name} — ${c.company}` }))}
                placeholder="Select customer"
                error={errors.customerId}
              />
              <Select
                label="Machine"
                value={form.machineId}
                onChange={update('machineId')}
                options={availableMachines.map((m) => ({ value: m.id, label: `${m.name} (${m.serialNo})` }))}
                placeholder={form.customerId ? 'Select machine' : 'Select a customer first'}
              />
            </div>

            <Input
              label="Subject"
              required
              value={form.subject}
              onChange={update('subject')}
              error={errors.subject}
              placeholder="e.g. CNC spindle overheating during operation"
            />

            <Textarea
              label="Description"
              rows={5}
              value={form.description}
              onChange={update('description')}
              placeholder="Describe the issue in detail — symptoms, when it started, any error codes…"
            />

            <div className="new-call-form__grid">
              <Select label="Priority" value={form.priority} onChange={update('priority')} options={CALL_PRIORITIES} />
              <Select
                label="Assign Engineer (optional)"
                value={form.engineerId}
                onChange={update('engineerId')}
                options={engineers.map((e) => ({ value: e.id, label: `${e.name} — ${e.specialization}` }))}
                placeholder="Auto-assign later"
              />
            </div>

            <div className="new-call-form__actions">
              <Button type="button" variant="secondary" onClick={() => router.push('/calls')}>Cancel</Button>
              <Button type="submit" loading={loading} icon={<Icon name="plus" size={16} />}>Create Ticket</Button>
            </div>
          </form>
        </Card>

        <Card padded className="new-call-side">
          <h4>Notify Customer</h4>
          <p className="new-call-side__desc">
            An SMS and email will automatically be sent once the ticket is created and again when an engineer is assigned.
          </p>
          <div className="new-call-side__row">
            <Icon name="sms" size={16} /> SMS notification enabled
          </div>
          <div className="new-call-side__row">
            <Icon name="mail" size={16} /> Email notification enabled
          </div>
          <div className="new-call-side__divider" />
          <h4>Priority Guide</h4>
          <div className="new-call-side__priority"><span className="dot dot--critical" />Critical — line down, &lt; 4h SLA</div>
          <div className="new-call-side__priority"><span className="dot dot--warning" />High — major fault, &lt; 8h SLA</div>
          <div className="new-call-side__priority"><span className="dot dot--info" />Medium — standard issue, 24h SLA</div>
          <div className="new-call-side__priority"><span className="dot dot--neutral" />Low — routine/PM visit, 48-72h SLA</div>
        </Card>
      </div>
    </div>
  );
}
