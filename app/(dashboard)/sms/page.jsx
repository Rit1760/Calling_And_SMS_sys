'use client';

import { useState } from 'react';
import PageHeader from '@/components/ui/PageHeader/PageHeader';
import Card from '@/components/ui/Card/Card';
import Select from '@/components/ui/Select/Select';
import Textarea from '@/components/ui/Textarea/Textarea';
import Input from '@/components/ui/Input/Input';
import Button from '@/components/ui/Button/Button';
import Badge, { statusTone } from '@/components/ui/Badge/Badge';
import Icon from '@/components/ui/Icon/Icon';
import Table from '@/components/ui/Table/Table';
import { useToast } from '@/context/ToastContext';
import { smsLogs as seedLogs, smsTemplates, smsStatusCounts } from '@/data/smsLogs';
import { customers } from '@/data/customers';
import './Sms.css';

export default function SmsPage() {
  const { toast } = useToast();
  const [logs, setLogs] = useState(seedLogs);
  const [form, setForm] = useState({ customerId: '', templateId: '', message: '' });
  const [sending, setSending] = useState(false);

  const selectedTemplate = smsTemplates.find((t) => t.id === form.templateId);
  const selectedCustomer = customers.find((c) => c.id === form.customerId);

  const applyTemplate = (id) => {
    const tpl = smsTemplates.find((t) => t.id === id);
    setForm((f) => ({ ...f, templateId: id, message: tpl ? tpl.body : f.message }));
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!selectedCustomer || !form.message.trim()) return;
    setSending(true);
    setTimeout(() => {
      setLogs((prev) => [
        {
          id: `SMS-${1000 + prev.length + 1}`,
          to: selectedCustomer.phone,
          customer: selectedCustomer.name,
          template: selectedTemplate?.name || 'Manual',
          message: form.message,
          status: 'Delivered',
          provider: 'Class SMS',
          sentAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
        },
        ...prev,
      ]);
      toast.success('SMS sent', `Message delivered to ${selectedCustomer.name}.`);
      setForm({ customerId: '', templateId: '', message: '' });
      setSending(false);
    }, 700);
  };

  const columns = [
    { key: 'customer', header: 'Recipient', render: (row) => (
      <div>
        <p className="sms-cell__name">{row.customer}</p>
        <p className="sms-cell__sub">{row.to}</p>
      </div>
    ) },
    { key: 'template', header: 'Template' },
    { key: 'provider', header: 'Provider', render: (row) => <Badge tone="accent">{row.provider}</Badge> },
    { key: 'sentAt', header: 'Sent At' },
    { key: 'status', header: 'Status', render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge> },
  ];

  return (
    <div className="page sms-page">
      <PageHeader title="SMS" description="Automated and manual SMS communication via Class SMS API & Twilio." />

      <div className="sms-summary">
        <Card padded className="sms-summary__card">
          <span>Delivered</span>
          <strong className="sms-summary__value--success">{smsStatusCounts.Delivered || 0}</strong>
        </Card>
        <Card padded className="sms-summary__card">
          <span>Pending</span>
          <strong className="sms-summary__value--warning">{smsStatusCounts.Pending || 0}</strong>
        </Card>
        <Card padded className="sms-summary__card">
          <span>Failed</span>
          <strong className="sms-summary__value--danger">{smsStatusCounts.Failed || 0}</strong>
        </Card>
      </div>

      <div className="sms-layout">
        <Card padded className="sms-compose">
          <h3>Send Manual SMS</h3>
          <form onSubmit={handleSend}>
            <Select
              label="Customer"
              required
              value={form.customerId}
              onChange={(e) => setForm((f) => ({ ...f, customerId: e.target.value }))}
              options={customers.map((c) => ({ value: c.id, label: `${c.name} — ${c.phone}` }))}
              placeholder="Select recipient"
            />
            <Select
              label="Template (optional)"
              value={form.templateId}
              onChange={(e) => applyTemplate(e.target.value)}
              options={smsTemplates.map((t) => ({ value: t.id, label: t.name }))}
              placeholder="Write custom message"
            />
            <Textarea
              label="Message"
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              placeholder="Type your message…"
              hint={`${form.message.length}/160 characters`}
            />
            <Button type="submit" fullWidth loading={sending} icon={<Icon name="sms" size={16} />}>
              Send SMS
            </Button>
          </form>
        </Card>

        <Card padded className="sms-log">
          <h3>Recent Messages</h3>
          <Table columns={columns} data={logs} emptyTitle="No SMS sent yet" />
        </Card>
      </div>
    </div>
  );
}
