import { useP2PListings } from '../../hooks/useP2PListings.js';
import SectionHeader from '../common/SectionHeader.jsx';

const P2PBoard = () => {
  const { data, isLoading } = useP2PListings();
  const listings = data ?? [];
  return (
    <div className="card">
      <SectionHeader title="P2P Liquidity Desk" subtitle="Off-exchange block trades with vetted desks" />
      <div className="grid grid-2">
        {listings.map((listing) => (
          <div
            key={listing.id}
            className="card"
            style={{
              border: '1px solid rgba(67,56,202,0.15)',
              background: 'linear-gradient(135deg, #eef2ff, #fff)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>
                  {listing.asset} / {listing.currency}
                </div>
                <div className="muted">{listing.trader}</div>
              </div>
              <span className="pill">{listing.verified ? 'Verified' : 'New desk'}</span>
            </div>
            <div style={{ marginTop: '1rem', fontSize: '1.4rem', fontWeight: 700 }}>${listing.price}</div>
            <div className="muted">
              Limits {listing.limitMin?.toLocaleString()} - {listing.limitMax?.toLocaleString()}
            </div>
            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
              <span>Completion {listing.completion}%</span>
              <span>{listing.trades} trades</span>
            </div>
          </div>
        ))}
        {!listings.length && !isLoading && <div>No listings available</div>}
      </div>
    </div>
  );
};

export default P2PBoard;

