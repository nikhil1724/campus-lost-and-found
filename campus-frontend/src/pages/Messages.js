import React, { useContext, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { getErrorMessage } from '../utils/errorMessage';

const Messages = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);

  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(
    location.state?.openUserId
      ? { id: location.state.openUserId, name: location.state.openUserName || 'User' }
      : null
  );
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [search, setSearch] = useState('');
  const [loadingContacts, setLoadingContacts] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const pollIntervalRef = useRef(null);

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadContacts = async (query = '') => {
    setLoadingContacts(true);
    try {
      const response = await api.get('/messages/contacts', {
        params: query ? { query } : {}
      });
      const list = response.data || [];
      setContacts(list);
      if (!selectedContact && list.length > 0) {
        setSelectedContact(list[0]);
      }
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load contacts'));
    } finally {
      setLoadingContacts(false);
    }
  };

  const loadConversation = async (contactId) => {
    if (!contactId) return;
    setLoadingMessages(true);
    setError('');
    try {
      const response = await api.get(`/messages/conversation/${contactId}`);
      setMessages(response.data || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load conversation'));
    } finally {
      setLoadingMessages(false);
    }
  };

  // Setup polling for real-time message updates
  useEffect(() => {
    if (selectedContact?.id) {
      loadConversation(selectedContact.id);
      
      // Set up polling interval (every 2 seconds)
      pollIntervalRef.current = setInterval(() => {
        loadConversation(selectedContact.id);
      }, 2000);

      return () => {
        if (pollIntervalRef.current) {
          clearInterval(pollIntervalRef.current);
        }
      };
    }
  }, [selectedContact?.id]);

  useEffect(() => {
    loadContacts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadContacts(search.trim());
  };

  const handleTyping = (e) => {
    setDraft(e.target.value);
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 1000);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!selectedContact?.id || !draft.trim() || sending) return;

    setSending(true);
    setError('');
    try {
      await api.post('/messages', {
        recipientId: selectedContact.id,
        content: draft.trim()
      });
      setDraft('');
      await loadConversation(selectedContact.id);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to send message'));
    } finally {
      setSending(false);
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return 'Now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', background: '#f8fafc', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{
        background: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        padding: '16px 24px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <h1 style={{ margin: '0', fontSize: '24px', fontWeight: '700', color: '#1e293b' }}>
            💬 Messages
          </h1>
          <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '14px' }}>
            Chat with matched users about lost & found items
          </p>
        </div>
      </div>

      {/* Main Chat Area */}
      <div style={{
        flex: 1,
        display: 'flex',
        overflow: 'hidden',
        maxWidth: '1400px',
        width: '100%',
        margin: '0 auto',
        padding: '24px',
        gap: '24px'
      }}>
        {/* Left Sidebar - Contacts */}
        <div style={{
          width: '320px',
          background: '#ffffff',
          borderRadius: '14px',
          border: '1px solid #e2e8f0',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)'
        }}>
          {/* Search */}
          <form onSubmit={handleSearchSubmit} style={{
            padding: '14px',
            borderBottom: '1px solid #e2e8f0'
          }}>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search conversations..."
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '14px',
                fontFamily: 'inherit',
                transition: 'all 150ms ease-in-out'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#2563eb';
                e.target.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.boxShadow = 'none';
              }}
            />
          </form>

          {/* Contacts List */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            minHeight: '400px'
          }}>
            {loadingContacts ? (
              <div style={{ padding: '20px', textAlign: 'center', color: '#64748b' }}>
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>⏳</div>
                <p style={{ margin: '0', fontSize: '14px' }}>Loading conversations...</p>
              </div>
            ) : contacts.length === 0 ? (
              <div style={{ padding: '20px', textAlign: 'center', color: '#64748b' }}>
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>📭</div>
                <p style={{ margin: '0', fontSize: '14px' }}>
                  No conversations yet.<br />Post an item to find matches!
                </p>
              </div>
            ) : (
              contacts.map((contact) => {
                const active = selectedContact?.id === contact.id;
                return (
                  <button
                    key={contact.id}
                    onClick={() => setSelectedContact(contact)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '12px 14px',
                      background: active ? '#eff6ff' : '#ffffff',
                      border: 'none',
                      borderBottom: '1px solid #f1f5f9',
                      cursor: 'pointer',
                      transition: 'all 150ms ease-in-out',
                      borderLeft: active ? '4px solid #2563eb' : '4px solid transparent',
                      paddingLeft: active ? '10px' : '14px'
                    }}
                    onMouseEnter={(e) => {
                      if (!active) {
                        e.currentTarget.style.background = '#f8fafc';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!active) {
                        e.currentTarget.style.background = '#ffffff';
                      }
                    }}
                  >
                    <div style={{
                      fontWeight: '600',
                      color: '#1e293b',
                      fontSize: '14px',
                      marginBottom: '2px'
                    }}>
                      {contact.name}
                    </div>
                    <div style={{
                      fontSize: '12px',
                      color: '#94a3b8'
                    }}>
                      {contact.rollNo || contact.email}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Side - Chat Window */}
        <div style={{
          flex: 1,
          background: '#ffffff',
          borderRadius: '14px',
          border: '1px solid #e2e8f0',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
          minWidth: '300px'
        }}>
          {/* Chat Header */}
          <div style={{
            padding: '14px 18px',
            borderBottom: '1px solid #e2e8f0',
            background: '#f8fafc',
            borderRadius: '14px 14px 0 0'
          }}>
            {selectedContact ? (
              <div>
                <div style={{ fontWeight: '600', color: '#1e293b', fontSize: '16px' }}>
                  👤 {selectedContact.name}
                </div>
                <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>
                  Online
                </div>
              </div>
            ) : (
              <div style={{ color: '#94a3b8', fontSize: '14px' }}>Select a conversation</div>
            )}
          </div>

          {/* Messages Area */}
          {error && (
            <div style={{
              padding: '10px 14px',
              margin: '12px',
              background: 'rgba(239, 68, 68, 0.08)',
              border: '1px solid #fecaca',
              color: '#dc2626',
              borderRadius: '8px',
              fontSize: '13px'
            }}>
              ⚠️ {error}
            </div>
          )}

          <div
            ref={messagesContainerRef}
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              minHeight: '400px'
            }}
          >
            {loadingMessages && selectedContact ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center', margin: 'auto' }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  background: '#64748b',
                  borderRadius: '50%',
                  animation: 'bounce 1.4s infinite'
                }}></div>
                <div style={{
                  width: '8px',
                  height: '8px',
                  background: '#64748b',
                  borderRadius: '50%',
                  animation: 'bounce 1.4s infinite',
                  animationDelay: '0.2s'
                }}></div>
                <div style={{
                  width: '8px',
                  height: '8px',
                  background: '#64748b',
                  borderRadius: '50%',
                  animation: 'bounce 1.4s infinite',
                  animationDelay: '0.4s'
                }}></div>
                <style>{`
                  @keyframes bounce {
                    0%, 80%, 100% { transform: translateY(0); }
                    40% { transform: translateY(-8px); }
                  }
                `}</style>
              </div>
            ) : selectedContact ? (
              messages.length === 0 ? (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  flexDirection: 'column',
                  color: '#94a3b8'
                }}>
                  <div style={{ fontSize: '40px', marginBottom: '8px' }}>💬</div>
                  <p style={{ margin: '0', fontSize: '14px' }}>
                    No messages yet. Start a conversation!
                  </p>
                </div>
              ) : (
                messages.map((msg) => {
                  const isSent = msg.senderId === user?.id;
                  return (
                    <div
                      key={msg.id}
                      style={{
                        display: 'flex',
                        justifyContent: isSent ? 'flex-end' : 'flex-start',
                        marginBottom: '4px'
                      }}
                    >
                      <div
                        style={{
                          maxWidth: '70%',
                          background: isSent
                            ? 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
                            : '#f1f5f9',
                          color: isSent ? '#ffffff' : '#1e293b',
                          borderRadius: isSent ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                          padding: '10px 14px',
                          boxShadow: isSent
                            ? '0 2px 8px rgba(37, 99, 235, 0.2)'
                            : '0 1px 3px rgba(0,0,0,0.06)',
                          wordWrap: 'break-word',
                          lineHeight: '1.5'
                        }}
                      >
                        <div style={{ fontSize: '14px', marginBottom: '4px' }}>
                          {msg.content}
                        </div>
                        <div
                          style={{
                            fontSize: '11px',
                            opacity: isSent ? 0.85 : 0.7,
                            marginTop: '4px'
                          }}
                        >
                          {formatTime(msg.sentAt)}
                          {isSent && msg.isRead && ' ✓✓'}
                        </div>
                      </div>
                    </div>
                  );
                })
              )
            ) : (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                color: '#94a3b8'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '40px', marginBottom: '8px' }}>👈</div>
                  <p style={{ margin: '0', fontSize: '14px' }}>
                    Select a conversation to begin
                  </p>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Typing Indicator */}
          {isTyping && selectedContact && (
            <div style={{
              padding: '8px 18px',
              color: '#94a3b8',
              fontSize: '12px'
            }}>
              ✓ You're typing...
            </div>
          )}

          {/* Message Input */}
          {selectedContact ? (
            <form onSubmit={handleSend} style={{
              padding: '14px 18px',
              borderTop: '1px solid #e2e8f0',
              display: 'flex',
              gap: '10px',
              background: '#f8fafc',
              borderRadius: '0 0 14px 14px'
            }}>
              <input
                type="text"
                value={draft}
                onChange={handleTyping}
                placeholder={`Message ${selectedContact.name}...`}
                disabled={sending}
                style={{
                  flex: 1,
                  padding: '10px 14px',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  transition: 'all 150ms ease-in-out'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#2563eb';
                  e.target.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <button
                type="submit"
                disabled={!draft.trim() || sending}
                style={{
                  padding: '10px 18px',
                  border: 'none',
                  borderRadius: '8px',
                  background: draft.trim() && !sending ? '#2563eb' : '#cbd5e1',
                  color: '#ffffff',
                  cursor: draft.trim() && !sending ? 'pointer' : 'not-allowed',
                  fontWeight: '600',
                  fontSize: '14px',
                  transition: 'all 150ms ease-in-out'
                }}
                onMouseEnter={(e) => {
                  if (draft.trim() && !sending) {
                    e.target.style.background = '#1d4ed8';
                  }
                }}
                onMouseLeave={(e) => {
                  if (draft.trim() && !sending) {
                    e.target.style.background = '#2563eb';
                  }
                }}
              >
                {sending ? '⏳' : '➤'}
              </button>
            </form>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default Messages;
