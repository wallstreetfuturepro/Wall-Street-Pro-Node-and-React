import { useSupportTickets, useNotifications } from '../../hooks/useSupportData.js';
import SectionHeader from '../common/SectionHeader.jsx';
import StatusBadge from '../common/StatusBadge.jsx';

const SupportInsights = () => {
  const { data: tickets } = useSupportTickets();
  const { data: notices } = useNotifications();

  return (
    <div className="grid grid-2">
      <div className="card">
        <SectionHeader title="Active Tickets" subtitle="Prime desk coverage" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {tickets?.map((ticket) => (
            <div key={ticket.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600 }}>{ticket.subject}</div>
                <div className="muted">
                  Priority {ticket.priority} • {ticket.owner}
                </div>
              </div>
              <StatusBadge status={ticket.status.replace('waiting-user', 'pending')} />
            </div>
          ))}
        </div>
      </div>
      <div className="card">
        <SectionHeader title="System Notices" subtitle="Real-time ops feed" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {notices?.map((notice) => (
            <div key={notice.id} style={{ borderLeft: `4px solid ${notice.severity === 'warning' ? '#f97316' : '#4338ca'}`, paddingLeft: '1rem' }}>
              <div style={{ fontWeight: 600 }}>{notice.title}</div>
              <div className="muted">{notice.body}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SupportInsights;

