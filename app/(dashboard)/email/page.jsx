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
import { emailLogs as seedLogs, emailTemplates, emailStatusCounts } from '@/data/emailLogs';
import { customers } from '@/data/customers';
import './Email.css';

export default function EmailPage() {
  const { toast } = useToast();
  const [logs, setLogs] = useState(seedLogs);
  const [form, setForm] = useState({ customerId: '', templateId: '', subject: '', body: '' });
  const [sending, setSending] = useState(false);

  const selectedCustomer = customers.find((c) => c.id === form.customerId);

  const applyTemplate = (id) => {
    const tpl = emailTemplates.find((t) => t.id === id);
    setForm((f) => ({ ...f, templateId: id, subject: tpl ? tpl.subject : f.subject }));
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!selectedCustomer || !form.subject.trim()) return;
    setSending(true);
    setTimeout(() => {
      setLogs((prev) => [
        {
          id: `EML-${1000 + prev.length + 1}`,
          to: selectedCustomer.email,
          customer: selectedCustomer.name,
          subject: form.subject,
          template: emailTemplates.find((t) => t.id === form.templateId)?.name || 'Custom',
          status: 'Delivered',
          sentAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
        },
        ...prev,
      ]);
      toast.success('Email sent', `Email delivered to ${selectedCustomer.name}.`);
      setForm({ customerId: '', templateId: '', subject: '', body: '' });
      setSending(false);
    }, 700);
  };

  const columns = [
    { key: 'customer', header: 'Recipient', render: (row) => (
      <div>
        <p className="email-cell__name">{row.customer}</p>
        <p className="email-cell__sub">{row.to}</p>
      </div>
    ) },
    { key: 'subject', header: 'Subject' },
    { key: 'template', header: 'Template', render: (row) => <Badge tone="accent">{row.template}</Badge> },
    { key: 'sentAt', header: 'Sent At' },
    { key: 'status', header: 'Status', render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge> },
  ];

  return (
    <div className="page email-page">
      <PageHeader title="Email" description="Transactional and manual email communication via Nodemailer." />

      <div className="email-summary">
        <Card padded className="email-summary__card">
          <span>Delivered</span>
          <strong className="email-summary__value--success">{emailStatusCounts.Delivered || 0}</strong>
        </Card>
        <Card padded className="email-summary__card">
          <span>Pending</span>
          <strong className="email-summary__value--warning">{emailStatusCounts.Pending || 0}</strong>
        </Card>
        <Card padded className="email-summary__card">
          <span>Bounced</span>
          <strong className="email-summary__value--danger">{emailStatusCounts.Bounced || 0}</strong>
        </Card>
      </div>

      <div className="email-layout">
        <Card padded className="email-compose">
          <h3>Compose Email</h3>
          <form onSubmit={handleSend}>
            <Select
              label="Customer"
              required
              value={form.customerId}
              onChange={(e) => setForm((f) => ({ ...f, customerId: e.target.value }))}
              options={customers.map((c) => ({ value: c.id, label: `${c.name} — ${c.email}` }))}
              placeholder="Select recipient"
            />
            <Select
              label="Template (optional)"
              value={form.templateId}
              onChange={(e) => applyTemplate(e.target.value)}
              options={emailTemplates.map((t) => ({ value: t.id, label: t.name }))}
              placeholder="Write custom email"
            />
            <Input label="Subject" required value={form.subject} onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))} placeholder="Email subject" />
            <Textarea label="Message" rows={6} value={form.body} onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))} placeholder="Compose your message…" />
            <Button type="submit" fullWidth loading={sending} icon={<Icon name="mail" size={16} />}>
              Send Email
            </Button>
          </form>
        </Card>

        <Card padded className="email-log">
          <h3>Recent Emails</h3>
          <Table columns={columns} data={logs} emptyTitle="No emails sent yet" />
        </Card>
      </div>
    </div>
  );
}
