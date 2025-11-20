import MarketTable from '../components/market/MarketTable.jsx';
import OrderBook from '../components/market/OrderBook.jsx';
import SupportInsights from '../components/support/SupportInsights.jsx';
import { useMarkets } from '../hooks/useMarkets.js';

const DashboardPage = () => {
  const { data, isFetching } = useMarkets();

  return (
    <div className="grid" style={{ gap: '2rem' }}>
      <div className="section-heading">
        <div>
          <h2>Command Center</h2>
          <p className="muted">Monitor books, liquidity and support health in one surface.</p>
        </div>
      </div>

      <MarketTable data={data} isLoading={isFetching} />
      <OrderBook />
      <SupportInsights />
    </div>
  );
};

export default DashboardPage;

