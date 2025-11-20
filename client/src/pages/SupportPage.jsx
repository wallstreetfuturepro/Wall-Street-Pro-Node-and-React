import { useState } from 'react';
import SupportInsights from '../components/support/SupportInsights.jsx';
import { useCreateTicket } from '../hooks/useSupportData.js';

const SupportPage = () => {
  const [subject, setSubject] = useState('');
  const [priority, setPriority] = useState('low');
  const { mutate, isPending } = useCreateTicket();

  const handleSubmit = (event) => {
    event.preventDefault();
    mutate({ subject, priority });
    setSubject('');
  };

  return (
    <div className="grid" style={{ gap: '2rem' }}>
      <SupportInsights />
      <div className="card">
        <h2>Create Ticket</h2>
        <form onSubmit={handleSubmit} className="grid grid-2">
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <span>Subject</span>
            <input
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              required
              placeholder="Describe your request"
              style={{ padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid rgba(15,23,42,0.1)' }}
            />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <span>Priority</span>
            <select
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
              style={{ padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid rgba(15,23,42,0.1)' }}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
          <button className="btn btn-primary" type="submit" disabled={isPending} style={{ gridColumn: '1 / -1' }}>
            {isPending ? 'Submitting...' : 'Open Ticket'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SupportPage;

