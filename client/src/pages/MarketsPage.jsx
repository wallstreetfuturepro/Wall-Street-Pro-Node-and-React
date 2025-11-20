import { useState } from 'react';
import { useMarkets } from '../hooks/useMarkets.js';
import MarketTable from '../components/market/MarketTable.jsx';

const MarketsPage = () => {
  const [query, setQuery] = useState('');
  const [sector, setSector] = useState('');
  const { data, isFetching } = useMarkets({ search: query, sector });

  return (
    <div className="grid" style={{ gap: '1.5rem' }}>
      <div className="card" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <input
          style={{ flex: 1, padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid rgba(15,23,42,0.1)' }}
          placeholder="Search symbol or name"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <select
          style={{ padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid rgba(15,23,42,0.1)' }}
          value={sector}
          onChange={(event) => setSector(event.target.value)}
        >
          <option value="">All Sectors</option>
          <option value="Crypto Majors">Crypto Majors</option>
          <option value="Smart Contracts">Smart Contracts</option>
          <option value="High Throughput">High Throughput</option>
          <option value="Equities">Equities</option>
          <option value="Commodities">Commodities</option>
        </select>
      </div>

      <MarketTable data={data} isLoading={isFetching} />
    </div>
  );
};

export default MarketsPage;

