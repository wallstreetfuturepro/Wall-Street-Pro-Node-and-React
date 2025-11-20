import { useOrderBook, useTrades } from '../../hooks/useOrderBook.js';
import { mockOrderBook, mockTrades } from '../../data/mockData.js';

const SideTable = ({ title, rows, accent }) => (
  <div>
    <div style={{ fontWeight: 600, marginBottom: '0.5rem', color: accent }}>{title}</div>
    <table className="table">
      <thead>
        <tr>
          <th>Price</th>
          <th>Size</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={`${title}-${row.price}`}>
            <td>{row.price}</td>
            <td>{row.amount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const TradeFeed = ({ trades }) => (
  <div>
    <div style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Recent Trades</div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      {trades.map((trade) => (
        <div
          key={trade.id}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontWeight: 600,
            color: trade.side === 'buy' ? '#059669' : '#dc2626'
          }}
        >
          <span>{trade.side.toUpperCase()}</span>
          <span>${trade.price}</span>
          <span>{trade.amount}</span>
        </div>
      ))}
    </div>
  </div>
);

const OrderBook = ({ symbol = 'BTCUSD' }) => {
  const { data: bookData } = useOrderBook(symbol);
  const { data: tradeData } = useTrades(symbol);
  const orderbook = bookData ?? mockOrderBook;
  const trades = tradeData ?? mockTrades;

  return (
    <div className="card">
      <div className="section-heading">
        <h2>{symbol} Order Book</h2>
      </div>
      <div className="grid grid-3">
        <SideTable title="Bids" rows={orderbook.bids} accent="#059669" />
        <SideTable title="Asks" rows={orderbook.asks} accent="#dc2626" />
        <TradeFeed trades={trades} />
      </div>
    </div>
  );
};

export default OrderBook;

