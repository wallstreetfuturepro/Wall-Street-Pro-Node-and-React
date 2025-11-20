import { mockMarkets } from '../../data/mockData.js';
import StatusBadge from '../common/StatusBadge.jsx';

const MarketTable = ({ data, isLoading }) => {
  const markets = data?.length ? data : mockMarkets;
  return (
    <div className="card">
      <div className="section-heading">
        <h2>Market Monitor</h2>
        <span className="muted">{isLoading ? 'Refreshing...' : `${markets.length} markets`}</span>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Price</th>
            <th>24h</th>
            <th>Volume</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {markets.map((market) => (
            <tr key={market.symbol}>
              <td style={{ fontWeight: 600 }}>{market.symbol}</td>
              <td>${market.price.toLocaleString()}</td>
              <td style={{ color: market.change24h >= 0 ? '#059669' : '#dc2626', fontWeight: 600 }}>
                {market.change24h >= 0 ? '+' : ''}
                {market.change24h.toFixed(2)}%
              </td>
              <td>${(market.volume24h / 1_000_000).toFixed(1)}M</td>
              <td>
                <StatusBadge status={market.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MarketTable;

