import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { getErrorMessage } from '../utils/errorMessage';

const ItemDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [resolving, setResolving] = useState(false);
  const [contactLoadingId, setContactLoadingId] = useState(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactDetails, setContactDetails] = useState(null);
  const [actionMsg, setActionMsg] = useState('');

  useEffect(() => {
    loadItemDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const loadItemDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(`/items/${id}`);
      setItem(res.data);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load item details'));
    } finally {
      setLoading(false);
    }
  };

  const handleViewContact = async () => {
    setContactLoadingId(id);
    setActionMsg('');
    try {
      const res = await api.get(`/items/${id}/contact`);
      setContactDetails({
        itemTitle: item.title,
        phoneNumber: res.data.phoneNumber,
        fullAccess: res.data.fullAccess
      });
      setContactModalOpen(true);
    } catch (err) {
      setActionMsg(getErrorMessage(err, 'Failed to fetch contact'));
    } finally {
      setContactLoadingId(null);
    }
  };

  const handleResolve = async () => {
    setResolving(true);
    setActionMsg('');
    try {
      const res = await api.put(`/items/${id}/resolve`);
      setItem({ ...item, status: res.data.status });
      setActionMsg('Item marked as resolved!');
    } catch (err) {
      setActionMsg(getErrorMessage(err, 'Failed to resolve item'));
    } finally {
      setResolving(false);
    }
  };

  const handleChat = async () => {
    if (!item.user) return;
    try {
      navigate(`/messages?contact=${item.user.id}`);
    } catch (err) {
      setActionMsg('Failed to open chat');
    }
  };

  const getStatusBadge = (status) => {
    if (status === 'RESOLVED') {
      return { label: '✅ Resolved', bg: '#dcfce7', color: '#166534', icon: '✔' };
    }
    if (item.type === 'LOST') {
      return { label: '📍 Lost Item', bg: '#fee2e2', color: '#991b1b', icon: '📍' };
    }
    return { label: '✓ Found Item', bg: '#dcfce7', color: '#166534', icon: '✓' };
  };

  const getCategoryIcon = (category) => {
    const icons = {
      ELECTRONICS: '📱',
      DOCUMENTS: '📄',
      CLOTHING: '👕',
      BAGS: '🎒',
      OTHERS: '📦'
    };
    return icons[category] || '📦';
  };

  if (loading) {
    return (
      <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'inline-block', width: '40px', height: '40px', border: '4px solid #e2e8f0', borderTopColor: '#2563eb', borderRadius: '50%', animation: 'spin 0.8s linear infinite', marginBottom: '16px' }}></div>
          <p style={{ color: '#64748b', fontSize: '14px' }}>Loading item details...</p>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', padding: '16px' }}>
        <div style={{ textAlign: 'center', maxWidth: '400px' }}>
          <div style={{ fontSize: '64px', marginBottom: '16px', opacity: 0.6 }}>⚠️</div>
          <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#1e293b', marginBottom: '8px' }}>{error ? 'Error loading item' : 'Item not found'}</h2>
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '20px' }}>{error || 'This item does not exist or has been removed.'}</p>
          <button onClick={() => navigate('/items')} style={{ background: '#2563eb', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '10px 16px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
            ← Back to Items
          </button>
        </div>
      </div>
    );
  }

  const statusBadge = getStatusBadge(item.status);

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', background: '#f8fafc', padding: '24px 16px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <button
          onClick={() => navigate('/items')}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#2563eb',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            marginBottom: '16px',
            padding: '0'
          }}
        >
          ← Back to Items
        </button>

        {/* Main Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
          gap: '32px',
          alignItems: 'start'
        }}>
          {/* Image Section */}
          <div>
            {item.imageUrl ? (
              <div style={{
                width: '100%',
                aspectRatio: '1',
                borderRadius: '12px',
                overflow: 'hidden',
                border: '1px solid #e2e8f0',
                background: '#f1f5f9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px'
              }}>
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            ) : (
              <div style={{
                width: '100%',
                aspectRatio: '1',
                borderRadius: '12px',
                overflow: 'hidden',
                border: '1px solid #e2e8f0',
                background: '#f1f5f9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px',
                fontSize: '64px',
                opacity: 0.4
              }}>
                📦
              </div>
            )}
          </div>

          {/* Details Section */}
          <div>
            {/* Status Badge */}
            <div style={{ marginBottom: '16px' }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                background: statusBadge.bg,
                color: statusBadge.color,
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: '700'
              }}>
                {statusBadge.icon} {statusBadge.label}
              </span>
            </div>

            {/* Title */}
            <h1 style={{
              fontSize: '28px',
              fontWeight: '700',
              color: '#1e293b',
              margin: '0 0 12px',
              lineHeight: '1.3'
            }}>
              {item.title}
            </h1>

            {/* Category & Type */}
            <div style={{
              display: 'flex',
              gap: '12px',
              marginBottom: '20px',
              flexWrap: 'wrap'
            }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '6px 10px',
                background: '#f1f5f9',
                color: '#64748b',
                borderRadius: '4px',
                fontSize: '13px',
                fontWeight: '600'
              }}>
                {getCategoryIcon(item.category)} {item.category || 'Other'}
              </span>
            </div>

            {/* Description */}
            <div style={{ marginBottom: '24px' }}>
              <p style={{ fontSize: '14px', color: '#64748b', lineHeight: '1.6', margin: '0' }}>
                {item.description}
              </p>
            </div>

            {/* Meta Information */}
            <div style={{
              background: '#ffffff',
              borderRadius: '8px',
              padding: '16px',
              border: '1px solid #e2e8f0',
              marginBottom: '24px'
            }}>
              {item.location && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '12px',
                  fontSize: '14px'
                }}>
                  <span style={{ fontSize: '16px' }}>📍</span>
                  <span style={{ color: '#334155' }}><strong>Location:</strong> {item.location}</span>
                </div>
              )}
              {item.dateReported && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '12px',
                  fontSize: '14px'
                }}>
                  <span style={{ fontSize: '16px' }}>📅</span>
                  <span style={{ color: '#334155' }}><strong>Reported:</strong> {new Date(item.dateReported).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
              )}
              {item.tags && (
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px',
                  fontSize: '14px'
                }}>
                  <span style={{ fontSize: '16px' }}>🏷️</span>
                  <div style={{ color: '#334155' }}>
                    <strong>Tags:</strong> {item.tags}
                  </div>
                </div>
              )}
            </div>

            {/* Owner Information */}
            {item.user && (
              <div style={{
                background: '#f8fafc',
                borderRadius: '8px',
                padding: '14px',
                border: '1px solid #e2e8f0',
                marginBottom: '24px'
              }}>
                <p style={{ fontSize: '12px', color: '#64748b', margin: '0 0 8px', textTransform: 'uppercase', fontWeight: '600' }}>Posted by</p>
                <p style={{ fontSize: '15px', color: '#1e293b', fontWeight: '600', margin: '0 0 4px' }}>
                  {item.user.name || item.user.rollNo}
                </p>
                <p style={{ fontSize: '13px', color: '#64748b', margin: '0' }}>
                  {item.user.email}
                </p>
              </div>
            )}

            {/* Contact Section */}
            {item.phoneNo && item.user?.id !== user?.id && (
              <div style={{
                background: '#eff6ff',
                borderRadius: '8px',
                padding: '14px',
                border: '1px solid #dbeafe',
                marginBottom: '24px'
              }}>
                <p style={{ fontSize: '12px', color: '#1d4ed8', margin: '0 0 10px', fontWeight: '700' }}>🔒 Contact Information</p>
                <button
                  onClick={handleViewContact}
                  disabled={contactLoadingId === id}
                  style={{
                    width: '100%',
                    background: '#2563eb',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '10px 12px',
                    fontSize: '13px',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  {contactLoadingId === id ? 'Loading Contact...' : 'View Contact Information'}
                </button>
              </div>
            )}

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {/* Resolve Button - only for item owner */}
              {item.status !== 'RESOLVED' && item.user?.id === user?.id && (
                <button
                  onClick={handleResolve}
                  disabled={resolving}
                  style={{
                    flex: 1,
                    background: '#16a34a',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    fontSize: '14px',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  {resolving ? 'Marking...' : '✔ Mark as Resolved'}
                </button>
              )}

              {/* Chat Button - for other users */}
              {item.user?.id !== user?.id && (
                <button
                  onClick={handleChat}
                  style={{
                    flex: 1,
                    background: '#7c3aed',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    fontSize: '14px',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  💬 Chat with Owner
                </button>
              )}
            </div>

            {/* Messages */}
            {actionMsg && (
              <div style={{
                marginTop: '16px',
                background: 'rgba(37,99,235,0.06)',
                border: '1px solid #93c5fd',
                color: '#1d4ed8',
                padding: '12px 14px',
                borderRadius: '8px',
                fontSize: '13px'
              }}>
                ℹ️ {actionMsg}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Contact Modal */}
      {contactModalOpen && contactDetails && (
        <div
          onClick={() => setContactModalOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            zIndex: 999
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '420px',
              background: '#ffffff',
              borderRadius: '14px',
              border: '1px solid #cbd5e1',
              boxShadow: '0 20px 35px rgba(15, 23, 42, 0.2)',
              overflow: 'hidden'
            }}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px 18px',
              borderBottom: '1px solid #e2e8f0',
              background: '#f8fafc'
            }}>
              <h3 style={{ margin: 0, fontSize: '16px', color: '#0f172a' }}>📞 Contact Details</h3>
              <button
                onClick={() => setContactModalOpen(false)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  fontSize: '18px',
                  cursor: 'pointer',
                  color: '#64748b'
                }}
              >
                ×
              </button>
            </div>

            <div style={{ padding: '18px' }}>
              <p style={{ margin: '0 0 6px', fontSize: '12px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.4px' }}>Item</p>
              <p style={{ margin: '0 0 14px', fontSize: '15px', color: '#1e293b', fontWeight: 600 }}>
                {contactDetails.itemTitle || 'Reported Item'}
              </p>

              <div style={{
                border: '1px solid #dbeafe',
                background: '#eff6ff',
                borderRadius: '10px',
                padding: '12px 14px',
                marginBottom: '14px'
              }}>
                <p style={{ margin: '0 0 6px', fontSize: '12px', color: '#1d4ed8', fontWeight: 700 }}>
                  {contactDetails.fullAccess ? '✓ Full contact shared' : 'Limited access'}
                </p>
                <p style={{ margin: 0, fontSize: '20px', fontWeight: 700, color: '#0f172a', letterSpacing: '0.4px' }}>
                  {contactDetails.phoneNumber}
                </p>
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button
                  onClick={() => setContactModalOpen(false)}
                  style={{
                    background: '#f1f5f9',
                    color: '#334155',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    padding: '8px 12px',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Close
                </button>
                <a
                  href={contactDetails.fullAccess ? `tel:${contactDetails.phoneNumber}` : undefined}
                  onClick={(e) => {
                    if (!contactDetails.fullAccess) {
                      e.preventDefault();
                    }
                  }}
                  style={{
                    background: contactDetails.fullAccess ? '#16a34a' : '#cbd5e1',
                    color: contactDetails.fullAccess ? '#ffffff' : '#64748b',
                    textDecoration: 'none',
                    borderRadius: '8px',
                    padding: '8px 12px',
                    fontSize: '13px',
                    fontWeight: 700,
                    pointerEvents: contactDetails.fullAccess ? 'auto' : 'none'
                  }}
                >
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ItemDetails;
