import React, { useEffect, useState } from 'react';
import api from '../services/api';

const AdminAIMatches = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/ai/matches');
        setMatches(res.data);
      } catch (e) {
        console.error(e);
      } finally { setLoading(false); }
    };
    load();
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h2>AI Matches</h2>
      {loading ? (<p>Loading…</p>) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: 8 }}>ID</th>
              <th style={{ textAlign: 'left', padding: 8 }}>Lost Item</th>
              <th style={{ textAlign: 'left', padding: 8 }}>Found Item</th>
              <th style={{ textAlign: 'left', padding: 8 }}>Score</th>
              <th style={{ textAlign: 'left', padding: 8 }}>Embedding</th>
              <th style={{ textAlign: 'left', padding: 8 }}>Explanation</th>
            </tr>
          </thead>
          <tbody>
            {matches.map(m => (
              <tr key={m.id} style={{ borderTop: '1px solid #eee' }}>
                <td style={{ padding: 8 }}>{m.id}</td>
                <td style={{ padding: 8 }}>{m.lostTitle} (#{m.lostItemId})</td>
                <td style={{ padding: 8 }}>{m.foundTitle} (#{m.foundItemId})</td>
                <td style={{ padding: 8 }}>{m.matchScore}</td>
                <td style={{ padding: 8 }}>{m.embeddingScore ? m.embeddingScore.toFixed(3) : '—'}</td>
                <td style={{ padding: 8, fontSize: 12, color: '#333' }}>{m.explanation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminAIMatches;
