'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import PageHeader from '@/components/ui/PageHeader/PageHeader';
import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import SearchBar from '@/components/ui/SearchBar/SearchBar';
import Badge from '@/components/ui/Badge/Badge';
import Avatar from '@/components/ui/Avatar/Avatar';
import Icon from '@/components/ui/Icon/Icon';
import { useDebounce } from '@/hooks/useDebounce';
import { useGsap } from '@/hooks/useGsap';
import { engineers, engineerStatusCounts } from '@/data/engineers';
import './Engineers.css';

const STATUS_TABS = ['All', 'Available', 'On Call', 'Offline'];
const STATUS_MAP = { Available: 'online', 'On Call': 'busy', Offline: 'offline' };
const STATUS_TONE = { Available: 'success', 'On Call': 'accent', Offline: 'neutral' };

export default function EngineersPage() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [statusTab, setStatusTab] = useState('All');
  const debouncedSearch = useDebounce(search, 250);

  const filtered = useMemo(
    () =>
      engineers.filter((e) => {
        const matchesSearch =
          !debouncedSearch ||
          e.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          e.specialization.toLowerCase().includes(debouncedSearch.toLowerCase());
        const matchesStatus = statusTab === 'All' || e.status === statusTab;
        return matchesSearch && matchesStatus;
      }),
    [debouncedSearch, statusTab]
  );

  const gridRef = useGsap(({ gsap, el }) => {
    gsap.fromTo(
      el.querySelectorAll('.engineer-card'),
      { opacity: 0, y: 20, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.05, ease: 'power2.out' }
    );
  }, [filtered.length]);

  return (
    <div className="page engineers-page">
      <PageHeader
        title="Engineers"
        description="Your field service team, live status and performance at a glance."
        actions={<Button icon={<Icon name="plus" size={16} />}>Add Engineer</Button>}
      />

      <div className="engineers-summary">
        <div className="engineers-summary__item">
          <span className="engineers-summary__dot engineers-summary__dot--success" />
          <strong>{engineerStatusCounts.Available}</strong> Available
        </div>
        <div className="engineers-summary__item">
          <span className="engineers-summary__dot engineers-summary__dot--accent" />
          <strong>{engineerStatusCounts['On Call']}</strong> On Call
        </div>
        <div className="engineers-summary__item">
          <span className="engineers-summary__dot engineers-summary__dot--neutral" />
          <strong>{engineerStatusCounts.Offline}</strong> Offline
        </div>
      </div>

      <Card padded className="engineers-toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name or specialization…" className="engineers-toolbar__search" />
        <div className="engineers-tabs">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`engineers-tab ${statusTab === tab ? 'engineers-tab--active' : ''}`}
              onClick={() => setStatusTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </Card>

      <div className="engineers-grid" ref={gridRef}>
        {filtered.map((eng) => (
          <Card key={eng.id} hover padded className="engineer-card" onClick={() => router.push('/calls')}>
            <div className="engineer-card__top">
              <Avatar name={eng.name} size={52} status={STATUS_MAP[eng.status]} />
              <Badge tone={STATUS_TONE[eng.status]} size="sm">{eng.status}</Badge>
            </div>
            <h3 className="engineer-card__name">{eng.name}</h3>
            <p className="engineer-card__spec">{eng.specialization}</p>
            <div className="engineer-card__rating">
              <Icon name="star" size={14} />
              {eng.rating} <span>· {eng.experience} experience</span>
            </div>
            <div className="engineer-card__stats">
              <div>
                <strong>{eng.activeCalls}</strong>
                <span>Active</span>
              </div>
              <div>
                <strong>{eng.completedCalls}</strong>
                <span>Completed</span>
              </div>
              <div>
                <strong>{eng.region}</strong>
                <span>Region</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
