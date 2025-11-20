import { useState } from 'react';
import P2PBoard from '../components/p2p/P2PBoard.jsx';
import { useCreateListing } from '../hooks/useP2PListings.js';

const P2PPage = () => {
  const { mutate, isPending } = useCreateListing();
  const [form, setForm] = useState({
    asset: 'USDT',
    currency: 'USD',
    price: 1,
    limitMin: 500,
    limitMax: 20000
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    mutate(form);
  };

  return (
    <div className="grid" style={{ gap: '2rem' }}>
      <P2PBoard />

      <div className="card">
        <h2>List custom block</h2>
        <form onSubmit={handleSubmit} className="grid grid-2">
          {Object.entries(form).map(([key, value]) => (
            <label key={key} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <span style={{ fontWeight: 600, textTransform: 'capitalize' }}>{key}</span>
              <input
                value={value}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    [key]: key.includes('price') || key.includes('limit') ? Number(event.target.value) : event.target.value
                  }))
                }
                type={typeof value === 'number' ? 'number' : 'text'}
                min={0}
                required
                style={{ padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid rgba(15,23,42,0.1)' }}
              />
            </label>
          ))}
          <button className="btn btn-primary" type="submit" disabled={isPending}>
            {isPending ? 'Publishing...' : 'Publish Listing'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default P2PPage;

