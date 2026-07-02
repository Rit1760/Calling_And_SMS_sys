'use client';

import { useRouter } from 'next/navigation';
import Badge, { statusTone } from '@/components/ui/Badge/Badge';
import Avatar from '@/components/ui/Avatar/Avatar';
import Icon from '@/components/ui/Icon/Icon';
import { useGsap } from '@/hooks/useGsap';
import { CALL_STATUSES } from '@/data/calls';
import './CallBoard.css';

export default function CallBoard({ calls = [] }) {
  const router = useRouter();

  const boardRef = useGsap(({ gsap, el }) => {
    gsap.fromTo(
      el.querySelectorAll('.call-card'),
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.35, stagger: 0.02, ease: 'power2.out' }
    );
  }, [calls.length]);

  return (
    <div className="call-board" ref={boardRef}>
      {CALL_STATUSES.map((status) => {
        const columnCalls = calls.filter((c) => c.status === status);
        return (
          <div className="call-board__column" key={status}>
            <div className="call-board__column-header">
              <span className={`call-board__dot call-board__dot--${statusTone(status)}`} />
              <h4>{status}</h4>
              <span className="call-board__count">{columnCalls.length}</span>
            </div>
            <div className="call-board__cards">
              {columnCalls.map((call) => (
                <div key={call.id} className="call-card" onClick={() => router.push(`/calls/${call.id}`)}>
                  <div className="call-card__top">
                    <span className="call-card__id">{call.id}</span>
                    <Badge tone={statusTone(call.priority)} size="sm">{call.priority}</Badge>
                  </div>
                  <p className="call-card__subject">{call.subject}</p>
                  <p className="call-card__customer">{call.customer} · {call.company}</p>
                  <div className="call-card__footer">
                    {call.engineer ? (
                      <div className="call-card__engineer">
                        <Avatar name={call.engineer} size={22} />
                        <span>{call.engineer.split(' ')[0]}</span>
                      </div>
                    ) : (
                      <span className="call-card__unassigned">
                        <Icon name="engineer" size={13} /> Unassigned
                      </span>
                    )}
                    <span className="call-card__time">
                      <Icon name="clock" size={12} /> {call.slaHours}h SLA
                    </span>
                  </div>
                </div>
              ))}
              {columnCalls.length === 0 && <p className="call-board__empty">No tickets</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
