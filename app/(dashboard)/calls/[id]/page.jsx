'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import PageHeader from '@/components/ui/PageHeader/PageHeader';
import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Select from '@/components/ui/Select/Select';
import Textarea from '@/components/ui/Textarea/Textarea';
import Badge, { statusTone } from '@/components/ui/Badge/Badge';
import Avatar from '@/components/ui/Avatar/Avatar';
import Icon from '@/components/ui/Icon/Icon';
import EmptyState from '@/components/ui/EmptyState/EmptyState';
import { useToast } from '@/context/ToastContext';
import { getCallById, CALL_STATUSES, CALL_PRIORITIES } from '@/data/calls';
import { engineers } from '@/data/engineers';
import './CallDetail.css';

export default function CallDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const seedCall = getCallById(id);

  const [call, setCall] = useState(seedCall);
  const [comment, setComment] = useState('');
  const [posting, setPosting] = useState(false);

  if (!call) {
    return (
      <div className="page">
        <EmptyState icon="calls" title="Ticket not found" description="This ticket may have been removed." actionLabel="Back to Calls" onAction={() => router.push('/calls')} />
      </div>
    );
  }

  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    setCall((prev) => ({
      ...prev,
      status: newStatus,
      timeline: [...prev.timeline, { label: `Status changed to ${newStatus}`, at: new Date().toISOString(), by: 'You' }],
    }));
    toast.success('Status updated', `Ticket ${call.id} is now ${newStatus}.`);
  };

  const handleEngineerChange = (e) => {
    const engineerId = e.target.value;
    const eng = engineers.find((en) => en.id === engineerId);
    setCall((prev) => ({
      ...prev,
      engineerId,
      engineer: eng?.name || null,
      timeline: [...prev.timeline, { label: `Engineer Assigned — ${eng?.name}`, at: new Date().toISOString(), by: 'You' }],
    }));
    toast.success('Engineer assigned', `${eng?.name} has been assigned. SMS notification sent.`);
  };

  const handlePostComment = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setPosting(true);
    setTimeout(() => {
      setCall((prev) => ({
        ...prev,
        comments: [...prev.comments, { author: 'You', at: new Date().toISOString(), text: comment }],
      }));
      setComment('');
      setPosting(false);
    }, 400);
  };

  return (
    <div className="page call-detail-page">
      <PageHeader
        breadcrumb={
          <Link href="/calls" className="call-detail__back">
            <Icon name="chevronLeft" size={12} /> Back to Calls
          </Link>
        }
        title={call.subject}
        description={`${call.id} · ${call.machine}`}
        actions={
          <>
            <Badge tone={statusTone(call.priority)} size="lg">{call.priority} Priority</Badge>
            <Badge tone={statusTone(call.status)} size="lg" dot>{call.status}</Badge>
          </>
        }
      />

      <div className="call-detail-layout">
        <div className="call-detail-main">
          <Card padded>
            <h4 className="call-detail__section-title">Description</h4>
            <p className="call-detail__description">{call.description}</p>
          </Card>

          <Card padded>
            <h4 className="call-detail__section-title">Timeline</h4>
            <div className="call-timeline">
              {call.timeline.map((t, idx) => (
                <div className="call-timeline__item" key={idx}>
                  <span className="call-timeline__dot" />
                  <div className="call-timeline__content">
                    <p>{t.label}</p>
                    <span>{new Date(t.at).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })} · {t.by}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card padded>
            <h4 className="call-detail__section-title">Attachments</h4>
            {call.attachments.length === 0 ? (
              <p className="call-detail__empty">No attachments uploaded yet.</p>
            ) : (
              <div className="call-attachments">
                {call.attachments.map((a) => (
                  <div key={a.name} className="call-attachments__item">
                    <Icon name="paperclip" size={16} />
                    <span>{a.name}</span>
                    <span className="call-attachments__size">{a.size}</span>
                  </div>
                ))}
              </div>
            )}
            <Button variant="secondary" size="sm" icon={<Icon name="upload" size={14} />} className="call-attachments__upload">
              Upload File
            </Button>
          </Card>

          <Card padded>
            <h4 className="call-detail__section-title">Comments ({call.comments.length})</h4>
            <div className="call-comments">
              {call.comments.map((c, idx) => (
                <div key={idx} className="call-comments__item">
                  <Avatar name={c.author} size={30} />
                  <div className="call-comments__content">
                    <div className="call-comments__meta">
                      <strong>{c.author}</strong>
                      <span>{new Date(c.at).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <p>{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={handlePostComment} className="call-comments__form">
              <Textarea placeholder="Add an internal comment…" rows={3} value={comment} onChange={(e) => setComment(e.target.value)} />
              <Button type="submit" size="sm" loading={posting} icon={<Icon name="comment" size={14} />}>
                Post Comment
              </Button>
            </form>
          </Card>
        </div>

        <div className="call-detail-side">
          <Card padded>
            <h4 className="call-detail__section-title">Ticket Details</h4>
            <div className="call-detail__meta-row"><span>Customer</span><p>{call.customer}</p></div>
            <div className="call-detail__meta-row"><span>Company</span><p>{call.company}</p></div>
            <div className="call-detail__meta-row"><span>Machine</span><p>{call.machine}</p></div>
            <div className="call-detail__meta-row"><span>Created</span><p>{new Date(call.createdAt).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}</p></div>
            <div className="call-detail__meta-row"><span>SLA Target</span><p>{call.slaHours} hours</p></div>
          </Card>

          <Card padded>
            <h4 className="call-detail__section-title">Manage Ticket</h4>
            <Select label="Status" value={call.status} onChange={handleStatusChange} options={CALL_STATUSES} />
            <Select
              label="Assign Engineer"
              value={call.engineerId || ''}
              onChange={handleEngineerChange}
              options={engineers.map((e) => ({ value: e.id, label: e.name }))}
              placeholder="Unassigned"
            />
            {call.engineer && (
              <div className="call-detail__engineer-card">
                <Avatar name={call.engineer} size={36} status="busy" />
                <div>
                  <p>{call.engineer}</p>
                  <span>{engineers.find((e) => e.name === call.engineer)?.specialization}</span>
                </div>
              </div>
            )}
          </Card>

          <Card padded>
            <h4 className="call-detail__section-title">Notify Customer</h4>
            <Button variant="secondary" fullWidth size="sm" icon={<Icon name="sms" size={14} />} onClick={() => toast.success('SMS sent', 'Update sent to customer via SMS.')}>
              Send SMS Update
            </Button>
            <Button variant="secondary" fullWidth size="sm" icon={<Icon name="mail" size={14} />} style={{ marginTop: 8 }} onClick={() => toast.success('Email sent', 'Update sent to customer via email.')}>
              Send Email Update
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
