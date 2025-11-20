import { useMarkets } from '../../hooks/useMarkets.js';

const MetricCard = ({ label, value, helper }) => (
  <div className="card" style={{ padding: '1rem 1.25rem' }}>
    <div className="muted">{label}</div>
    <div style={{ fontSize: '1.35rem', fontWeight: 700 }}>{value}</div>
    {helper && <div style={{ color: '#059669', fontWeight: 600 }}>{helper}</div>}
  </div>
);

const MarketInsights = () => {
  const { data, isFetching } = useMarkets();
  const markets = data ?? [];
  const totalVolume = markets.reduce((acc, m) => acc + (m.volume24h ?? 0), 0);
  const avgChange =
    markets.length > 0 ? markets.reduce((acc, m) => acc + m.change24h, 0) / markets.length : 0;
  const leaders = [...markets].sort((a, b) => (b.change24h ?? 0) - (a.change24h ?? 0)).slice(0, 3);

  return (
    <div className="grid grid-3">
      <MetricCard label="Total 24h Volume" value={`$${(totalVolume / 1_000_000).toFixed(1)}M`} helper="Across all books" />
      <MetricCard label="Average Change" value={`${avgChange.toFixed(2)}%`} helper={isFetching ? 'Updating...' : 'Live'} />
      <div className="card">
        <div className="muted">Top Movers</div>
        <div className="tag-cloud">
          {leaders.map((market) => (
            <span key={market.symbol} className="tag">
              {market.symbol} {market.change24h > 0 ? '+' : ''}
              {market.change24h?.toFixed(1)}%
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarketInsights;

