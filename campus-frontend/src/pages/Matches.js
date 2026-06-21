import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { getErrorMessage } from '../utils/errorMessage';

const scoreBadge = (score) => {
  if (score >= 80) return { label: 'Strong', bg: '#dcfce7', color: '#166534' };
  if (score >= 60) return { label: 'Good', bg: '#fef9c3', color: '#854d0e' };
  return { label: 'Possible', bg: '#f1f5f9', color: '#475569' };
};

const MatchCard = ({ match, currentUserId, onContact, onViewItem }) => {
  const badge = scoreBadge(match.matchScore);
  const isLostOwner = match.lostItemOwnerId === currentUserId;
  const otherPersonName = isLostOwner ? match.foundItemOwnerName : match.lostItemOwnerName;
  const otherPersonId = isLostOwner ? match.foundItemOwnerId : match.lostItemOwnerId;

  return (
    <div style={{
      background: '#ffffff',
      border: '1px solid #e2e8f0',
      borderRadius: '14px',
      padding: '20px',
      boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      transition: 'all 250ms ease-in-out',
      cursor: 'default'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.borderColor = '#2563eb';
      e.currentTarget.style.boxShadow = '0 8px 16px rgba(37, 99, 235, 0.1)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.borderColor = '#e2e8f0';
      e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.06)';
    }}>
      {/* Score */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{
          fontSize: '13px',
          fontWeight: '700',
          color: '#64748b',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>
          Match #{match.id}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{
            background: badge.bg,
            color: badge.color,
            padding: '4px 10px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '700'
          }}>
            {badge.label}
          </span>
          <div style={{
            background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
            color: '#fff',
            borderRadius: '20px',
            padding: '4px 12px',
            fontSize: '13px',
            fontWeight: '700',
            minWidth: '50px',
            textAlign: 'center'
          }}>
            {match.matchScore}%
          </div>
        </div>
      </div>

      {/* Items comparison */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '12px', alignItems: 'stretch' }}>
        {/* Lost item */}
        <ItemSide
          label="Lost Item"
          title={match.lostItemTitle}
          location={match.lostItemLocation}
          category={match.lostItemCategory}
          ownerName={match.lostItemOwnerName}
          highlight={match.lostItemOwnerId === currentUserId}
          typeColor="#dc2626"
          typeBg="rgba(220,38,38,0.08)"
          onClick={() => onViewItem(match.lostItemId)}
        />

        {/* vs divider */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: '18px', color: '#94a3b8', fontWeight: '700' }}>↔</span>
        </div>

        {/* Found item */}
        <ItemSide
          label="Found Item"
          title={match.foundItemTitle}
          location={match.foundItemLocation}
          category={match.foundItemCategory}
          ownerName={match.foundItemOwnerName}
          highlight={match.foundItemOwnerId === currentUserId}
          typeColor="#059669"
          typeBg="rgba(5,150,105,0.08)"
          onClick={() => onViewItem(match.foundItemId)}
        />
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
        <button
          onClick={() => onViewItem(match.lostItemId)}
          style={{
            background: '#f1f5f9',
            color: '#334155',
            border: '1px solid #cbd5e1',
            borderRadius: '8px',
            padding: '8px 16px',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 150ms ease-in-out'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = '#e2e8f0';
            e.target.style.borderColor = '#bae6fd';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = '#f1f5f9';
            e.target.style.borderColor = '#cbd5e1';
          }}
        >
          👁 Lost Item
        </button>
        <button
          onClick={() => onViewItem(match.foundItemId)}
          style={{
            background: '#f1f5f9',
            color: '#334155',
            border: '1px solid #cbd5e1',
            borderRadius: '8px',
            padding: '8px 16px',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 150ms ease-in-out'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = '#e2e8f0';
            e.target.style.borderColor = '#bae6fd';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = '#f1f5f9';
            e.target.style.borderColor = '#cbd5e1';
          }}
        >
          👁 Found Item
        </button>
        {otherPersonId && (
          <button
            onClick={() => onContact(otherPersonId, otherPersonName)}
            style={{
              background: '#2563eb',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              padding: '8px 16px',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 150ms ease-in-out'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#1d4ed8';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#2563eb';
            }}
          >
            💬 Contact
          </button>
        )}
      </div>
    </div>
  );
};

const ItemSide = ({ label, title, location, category, ownerName, highlight, typeColor, typeBg, onClick }) => (
  <div
    onClick={onClick}
    style={{
      background: highlight ? typeBg : '#f8fafc',
      border: `1px solid ${highlight ? typeColor + '40' : '#e2e8f0'}`,
      borderRadius: '10px',
      padding: '14px',
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      cursor: 'pointer',
      transition: 'all 200ms ease-in-out'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = highlight ? typeBg : '#f1f5f9';
      e.currentTarget.style.borderColor = typeColor + '60';
      e.currentTarget.style.transform = 'translateY(-2px)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = highlight ? typeBg : '#f8fafc';
      e.currentTarget.style.borderColor = highlight ? typeColor + '40' : '#e2e8f0';
      e.currentTarget.style.transform = 'translateY(0)';
    }}
  >
    <span style={{
      fontSize: '11px',
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      color: typeColor
    }}>
      {label} {highlight ? '(Yours)' : ''}
    </span>
    <span style={{ fontWeight: '600', fontSize: '15px', color: '#1e293b' }}>
      {title || '—'}
    </span>
    {category && (
      <span style={{ fontSize: '12px', color: '#64748b' }}>📁 {category.replace('_', ' ')}</span>
    )}
    {location && (
      <span style={{ fontSize: '12px', color: '#64748b' }}>📍 {location}</span>
    )}
    {ownerName && (
      <span style={{ fontSize: '12px', color: '#94a3b8' }}>👤 {ownerName}</span>
    )}
  </div>
);

const Matches = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user?.id) return;
    setLoading(true);
    api.get(`/matches/${user.id}`)
      .then(res => setMatches(Array.isArray(res.data) ? res.data : []))
      .catch(err => setError(getErrorMessage(err, 'Failed to load matches')))
      .finally(() => setLoading(false));
  }, [user?.id]);

  const handleContact = (otherUserId, name) => {
    navigate('/messages', { state: { openUserId: otherUserId, openUserName: name } });
  };

  const handleViewItem = (itemId) => {
    navigate(`/items/${itemId}`);
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', background: '#f8fafc', padding: '32px 16px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>

        <div style={{ marginBottom: '28px' }}>
          <h1 style={{ margin: '0 0 6px', fontSize: '28px', fontWeight: '700', color: '#1e293b' }}>
            🎯 My Matches
          </h1>
          <p style={{ margin: 0, color: '#64748b', fontSize: '15px' }}>
            Potential matches between lost &amp; found items that involve your posts.
          </p>
        </div>

        {error && (
          <div style={{
            background: 'rgba(239,68,68,0.08)',
            border: '1px solid #ef4444',
            color: '#dc2626',
            padding: '12px 16px',
            borderRadius: '8px',
            marginBottom: '20px'
          }}>
            ⚠️ {error}
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#64748b' }}>
            Loading matches…
          </div>
        ) : matches.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '72px 20px',
            background: '#fff',
            borderRadius: '16px',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ fontSize: '56px', marginBottom: '12px' }}>🔍</div>
            <h3 style={{ margin: '0 0 8px', color: '#1e293b' }}>No matches yet</h3>
            <p style={{ color: '#64748b', fontSize: '14px' }}>
              Post a lost or found item and the system will automatically find matches.
            </p>
            <button
              onClick={() => navigate('/post-item')}
              style={{
                marginTop: '16px',
                background: '#2563eb',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                padding: '10px 22px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              ➕ Post an Item
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {matches.map(match => (
              <MatchCard
                key={match.id}
                match={match}
                currentUserId={user.id}
                onContact={handleContact}
                onViewItem={handleViewItem}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Matches;
