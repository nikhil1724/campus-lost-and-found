import React, { useState, useEffect } from 'react';
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { getErrorMessage } from '../utils/errorMessage';

const ItemsList = () => {
    const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState('');
  const [itemType, setItemType] = useState('');
  const [location, setLocation] = useState('');
  const [search, setSearch] = useState('');
  const [semanticSearch, setSemanticSearch] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [actionMsg, setActionMsg] = useState('');
  const [flaggingId, setFlaggingId] = useState(null);
  const [resolvingId, setResolvingId] = useState(null);
  const [contactLoadingId, setContactLoadingId] = useState(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactDetails, setContactDetails] = useState(null);

  const handleResolve = async (itemId) => {
    setResolvingId(itemId);
    setActionMsg('');
    try {
      const res = await api.put(`/items/${itemId}/resolve`);
      setItems(prev => prev.map(i => i.id === itemId ? { ...i, status: res.data.status } : i));
      setActionMsg('Item marked as resolved!');
    } catch (err) {
      setActionMsg(getErrorMessage(err, 'Failed to resolve item'));
    } finally { setResolvingId(null); }
  };

  const handleFlag = async (itemId) => {
    const reason = window.prompt('Reason for flagging this item:');
    if (!reason || !reason.trim()) return;
    setFlaggingId(itemId);
    setActionMsg('');
    try {
      await api.post(`/items/${itemId}/flag`, { reason: reason.trim() });
      setActionMsg('Item flagged for admin review.');
    } catch (err) {
      setActionMsg(getErrorMessage(err, 'Failed to flag item'));
    } finally { setFlaggingId(null); }
  };

  const handleViewContact = async (item) => {
    setContactLoadingId(item.id);
    setActionMsg('');
    try {
      const res = await api.get(`/items/${item.id}/contact`);
      setContactDetails({
        itemTitle: item.title,
        phoneNumber: res.data.phoneNumber,
        fullAccess: res.data.fullAccess
      });
      setContactModalOpen(true);
    } catch (err) {
      setActionMsg(getErrorMessage(err, 'Failed to fetch contact details'));
    } finally {
      setContactLoadingId(null);
    }
  };

  const loadItems = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (category) params.category = category;
      if (itemType) params.itemType = itemType;
      if (location.trim()) params.location = location.trim();
      // If semanticSearch is enabled and a search query exists, call semantic endpoint
      if (semanticSearch && search.trim()) {
        const res = await api.get('/items/semantic-search', { params: { q: search.trim() } });
        setItems(res.data);
      } else {
        if (search.trim()) params.search = search.trim();
        const res = await api.get('/items', { params });
        setItems(res.data);
      }
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load items'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, itemType, location, search]);

  const getTypeBadge = (type) => {
    if (type === 'LOST') {
      return { label: '📍 Lost', bg: 'rgba(239, 68, 68, 0.1)', color: '#dc2626' };
    }
    return { label: '✓ Found', bg: 'rgba(16, 185, 129, 0.1)', color: '#059669' };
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

  return (
    <div style={{
      minHeight: 'calc(100vh - 64px)',
      background: '#f8fafc',
      padding: '32px 16px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Header */}
        <div style={{
          marginBottom: '32px'
        }}>
          <h1 style={{
            fontSize: '28px',
            fontWeight: '700',
            color: '#1e293b',
            margin: '0 0 8px'
          }}>
            Lost & Found Items
          </h1>
          <p style={{
            fontSize: '15px',
            color: '#64748b',
            margin: 0
          }}>
            Browse reported items and help reunite them with their owners
          </p>
        </div>

        {/* Filters */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '12px',
          alignItems: 'end',
          marginBottom: '32px',
          padding: '20px',
          background: '#ffffff',
          borderRadius: '12px',
          border: '1px solid #e2e8f0'
        }}>
          {/* Item Type Filter */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '13px',
              fontWeight: '600',
              color: '#64748b',
              marginBottom: '6px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Item Type
            </label>
            <select
              value={itemType}
              onChange={(e) => setItemType(e.target.value)}
              style={{
                padding: '8px 12px',
                border: '1px solid #e2e8f0',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box',
                cursor: 'pointer',
                background: '#ffffff',
                fontFamily: 'inherit'
              }}
            >
              <option value="">All Types</option>
              <option value="LOST">Lost Items</option>
              <option value="FOUND">Found Items</option>
            </select>
          </div>

          {/* Location Filter */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '13px',
              fontWeight: '600',
              color: '#64748b',
              marginBottom: '6px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Location
            </label>
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Library, Block A..."
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #e2e8f0',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box',
                background: '#ffffff',
                fontFamily: 'inherit'
              }}
            />
          </div>

          {/* Search */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '13px',
              fontWeight: '600',
              color: '#64748b',
              marginBottom: '6px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Search
            </label>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Title, description, tags..."
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #e2e8f0',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box',
                background: '#ffffff',
                fontFamily: 'inherit'
              }}
            />
            <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input id="semanticSearch" type="checkbox" checked={semanticSearch} onChange={(e) => setSemanticSearch(e.target.checked)} />
              <label htmlFor="semanticSearch" style={{ fontSize: '12px', color: '#64748b' }}>Use semantic search</label>
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '13px',
              fontWeight: '600',
              color: '#64748b',
              marginBottom: '6px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                padding: '8px 12px',
                border: '1px solid #e2e8f0',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box',
                cursor: 'pointer',
                background: '#ffffff',
                fontFamily: 'inherit'
              }}
            >
              <option value="">All Categories</option>
              <option value="ELECTRONICS">Electronics</option>
              <option value="DOCUMENTS">Documents</option>
              <option value="CLOTHING">Clothing</option>
              <option value="BAGS">Bags</option>
              <option value="OTHERS">Others</option>
            </select>
          </div>

          {/* Reset Button */}
          <button
            onClick={() => { setCategory(''); setItemType(''); setLocation(''); setSearch(''); }}
            style={{
              padding: '8px 16px',
              background: '#f1f5f9',
              border: '1px solid #cbd5e1',
              color: '#64748b',
              borderRadius: '6px',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 150ms ease-in-out',
              whiteSpace: 'nowrap'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#e2e8f0';
              e.target.style.color = '#1e293b';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#f1f5f9';
              e.target.style.color = '#64748b';
            }}
          >
            ↻ Reset Filters
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid #ef4444',
            color: '#dc2626',
            padding: '12px 16px',
            borderRadius: '8px',
            fontSize: '14px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}
        {actionMsg && (
          <div style={{
            background: 'rgba(37,99,235,0.06)', border: '1px solid #93c5fd',
            color: '#1d4ed8', padding: '10px 16px', borderRadius: '8px',
            fontSize: '13px', marginBottom: '16px'
          }}>
            ℹ️ {actionMsg}
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px'
          }}>
            <div style={{
              display: 'inline-block',
              width: '40px',
              height: '40px',
              border: '4px solid #e2e8f0',
              borderTopColor: '#2563eb',
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
              marginBottom: '16px'
            }}></div>
            <p style={{
              color: '#64748b',
              fontSize: '14px'
            }}>
              Loading items...
            </p>
            <style>{`
              @keyframes spin {
                to { transform: rotate(360deg); }
              }
            `}</style>
          </div>
        ) : items.length === 0 ? (
          /* Empty State */
          <div style={{
            textAlign: 'center',
            padding: '60px 20px'
          }}>
            <div style={{
              fontSize: '64px',
              marginBottom: '16px',
              opacity: 0.6
            }}>
              📦
            </div>
            <h3 style={{
              fontSize: '20px',
              fontWeight: '600',
              color: '#1e293b',
              marginBottom: '8px'
            }}>
              No items found
            </h3>
            <p style={{
              color: '#64748b',
              fontSize: '14px'
            }}>
              Try adjusting your filters or post an item to get started
            </p>
          </div>
        ) : (
          /* Items Grid */
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '20px'
          }}>
            {items.map((item) => {
              const typeBadge = getTypeBadge(item.type);
              return (
                <div
                  key={item.id}
                  style={{
                    background: '#ffffff',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    overflow: 'hidden',
                    transition: 'all 250ms ease-in-out',
                    cursor: 'pointer',
                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.06)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#2563eb';
                    e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(37, 99, 235, 0.1)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#e2e8f0';
                    e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.06)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {/* Image Section */}
                  {item.imageUrl && (
                    <div style={{
                      width: '100%',
                      height: '200px',
                      background: '#f1f5f9',
                      overflow: 'hidden',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover'
                        }}
                      />
                    </div>
                  )}

                  {/* Content Section */}
                  <div style={{
                    padding: '16px'
                  }}>
                    {/* Badges */}
                    <div style={{
                      display: 'flex',
                      gap: '8px',
                      marginBottom: '12px'
                    }}>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '4px 10px',
                        background: typeBadge.bg,
                        color: typeBadge.color,
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        {typeBadge.label}
                      </span>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '4px 10px',
                        background: '#f1f5f9',
                        color: '#64748b',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        {getCategoryIcon(item.category)} {item.category || 'Other'}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 style={{
                      fontSize: '16px',
                      fontWeight: '600',
                      color: '#1e293b',
                      margin: '0 0 8px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}>
                      {item.title || 'Unnamed Item'}
                    </h3>

                    {/* Description */}
                    {item.description && (
                      <p style={{
                        fontSize: '13px',
                        color: '#64748b',
                        margin: '0 0 12px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical'
                      }}>
                        {item.description}
                      </p>
                    )}

                    {/* Location & Date */}
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                      fontSize: '12px',
                      color: '#64748b'
                    }}>
                      {item.location && (
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}>
                          <span>📍</span>
                          <span>{item.location}</span>
                        </div>
                      )}
                      {item.dateReported && (
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}>
                          <span>📅</span>
                          <span>{new Date(item.dateReported).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                        </div>
                      )}
                      {item.phoneNo && (
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '10px',
                          marginTop: '4px',
                          padding: '8px 10px',
                          borderRadius: '8px',
                          background: '#f8fafc',
                          border: '1px solid #e2e8f0'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#334155' }}>
                            <span>🔒</span>
                            <span style={{ fontSize: '12px', fontWeight: 600 }}>Contact Available</span>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleViewContact(item);
                            }}
                            disabled={contactLoadingId === item.id}
                            style={{
                              background: '#2563eb',
                              color: '#ffffff',
                              border: 'none',
                              borderRadius: '6px',
                              padding: '5px 10px',
                              fontSize: '11px',
                              fontWeight: '700',
                              cursor: 'pointer'
                            }}
                          >
                            {contactLoadingId === item.id ? 'Loading…' : 'View Contact'}
                          </button>
                        </div>
                      )}

                      {/* Actions */}
                      <div style={{ display: 'flex', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
                        <button
                          onClick={(e) => { e.stopPropagation(); navigate(`/items/${item.id}`); }}
                          style={{
                            background: '#2563eb', color: '#ffffff', border: 'none',
                            borderRadius: '6px', padding: '5px 12px', fontSize: '11px',
                            fontWeight: '600', cursor: 'pointer'
                          }}
                        >
                          👁 View Details
                        </button>
                        {item.status !== 'RESOLVED' && item.user?.id === user?.id && (
                          <button
                            onClick={(e) => { e.stopPropagation(); handleResolve(item.id); }}
                            disabled={resolvingId === item.id}
                            style={{
                              background: '#dcfce7', color: '#166534', border: '1px solid #bbf7d0',
                              borderRadius: '6px', padding: '5px 12px', fontSize: '11px',
                              fontWeight: '600', cursor: 'pointer'
                            }}
                          >
                            {resolvingId === item.id ? 'Resolving…' : '✔ Mark Resolved'}
                          </button>
                        )}
                        {item.user?.id !== user?.id && (
                          <button
                            onClick={(e) => { e.stopPropagation(); handleFlag(item.id); }}
                            disabled={flaggingId === item.id}
                            style={{
                              background: '#fef9c3', color: '#854d0e', border: '1px solid #fde68a',
                              borderRadius: '6px', padding: '5px 12px', fontSize: '11px',
                              fontWeight: '600', cursor: 'pointer'
                            }}
                          >
                            {flaggingId === item.id ? 'Flagging…' : '🚩 Flag'}
                          </button>
                        )}
                        {item.status === 'RESOLVED' && (
                          <span style={{
                            background: '#dcfce7', color: '#166534', borderRadius: '6px',
                            padding: '5px 10px', fontSize: '11px', fontWeight: '600'
                          }}>✅ Resolved</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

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
              <p style={{ margin: '0 0 6px', fontSize: '12px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.4px' }}>
                Item
              </p>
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
                  {contactDetails.fullAccess ? 'Full contact shared' : 'Limited access'}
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

export default ItemsList;
