import { useFeatureFlags, useAuditLog } from '../hooks/useSystemData.js';

const AdminPage = () => {
  const { data: features } = useFeatureFlags();
  const { data: logs } = useAuditLog();

  return (
    <div className="grid" style={{ gap: '2rem' }}>
      <div className="card">
        <div className="section-heading">
          <h2>Feature Flags</h2>
        </div>
        <div className="grid grid-2">
          {features?.map((feature) => (
            <div key={feature.key} className="card" style={{ border: '1px solid rgba(15,23,42,0.08)' }}>
              <div style={{ fontWeight: 600 }}>{feature.label}</div>
              <div className="muted">{feature.key}</div>
              <span className={`status-badge ${feature.enabled ? 'open' : 'pending'}`}>
                {feature.enabled ? 'Enabled' : 'Preview'}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="section-heading">
          <h2>Audit Log</h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {logs?.map((log) => (
            <div key={log.id} style={{ borderLeft: '4px solid #4338ca', paddingLeft: '1rem' }}>
              <div style={{ fontWeight: 600 }}>{log.message}</div>
              <div className="muted">
                {log.actor} • {new Date(log.createdAt).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;

