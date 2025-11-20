import MarketInsights from '../components/market/MarketInsights.jsx';
import MarketTable from '../components/market/MarketTable.jsx';
import P2PBoard from '../components/p2p/P2PBoard.jsx';
import StatCard from '../components/common/StatCard.jsx';
import { useMarkets } from '../hooks/useMarkets.js';

const LandingPage = () => {
  const { data, isFetching } = useMarkets();
  const markets = data ?? [];

  return (
    <div className="grid" style={{ gap: '2rem' }}>
      <section className="hero">
        <div>
          <span className="pill">Wall Street Pro</span>
          <h1>Unified trading infrastructure for multi-asset teams.</h1>
          <p>
            Stream market data, execute across venues, and manage risk from a single command center powered by Node.js
            + React.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary" type="button">
              Launch Studio
            </button>
            <button className="btn btn-ghost" type="button">
              View API Docs
            </button>
          </div>
        </div>
        <div className="card" style={{ background: 'rgba(15,23,42,0.7)', color: '#fff' }}>
          <div className="muted" style={{ color: 'rgba(255,255,255,0.7)' }}>
            Live Snapshot
          </div>
          <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {markets.slice(0, 4).map((market) => (
              <div key={market.symbol} style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 600 }}>{market.symbol}</span>
                <span>${market.price?.toLocaleString()}</span>
                <span style={{ color: market.change24h >= 0 ? '#34d399' : '#f87171' }}>
                  {market.change24h >= 0 ? '+' : ''}
                  {market.change24h?.toFixed(2)}%
                </span>
              </div>
            ))}
            {isFetching && <span className="muted">Updating...</span>}
          </div>
        </div>
      </section>

      <div className="grid grid-3">
        <StatCard label="Active Markets" value={markets.length || 0} helper="Multi-venue coverage" />
        <StatCard
          label="Avg. Liquidity Score"
          value={markets.length ? Math.round(markets.reduce((acc, m) => acc + (m.liquidityScore ?? 0), 0) / markets.length) : 0}
          helper="Measured hourly"
        />
        <StatCard label="Connected Desks" value="32" helper="Prime + OTC partners" />
      </div>

      <MarketInsights />
      <MarketTable data={markets} isLoading={isFetching} />
      <P2PBoard />
    </div>
  );
};

export default LandingPage;

