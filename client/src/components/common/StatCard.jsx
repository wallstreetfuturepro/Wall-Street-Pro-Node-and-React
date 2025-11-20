const StatCard = ({ label, value, helper, trend }) => (
  <div className="card" style={{ padding: '1.25rem' }}>
    <div className="muted">{label}</div>
    <div style={{ fontSize: '2rem', fontWeight: 700 }}>{value}</div>
    {helper && <div style={{ color: '#6b7280' }}>{helper}</div>}
    {trend && (
      <div style={{ color: trend >= 0 ? '#059669' : '#dc2626', fontWeight: 600 }}>
        {trend >= 0 ? '+' : ''}
        {trend}%
      </div>
    )}
  </div>
);

export default StatCard;

