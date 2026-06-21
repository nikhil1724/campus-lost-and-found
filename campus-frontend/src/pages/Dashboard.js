import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { getErrorMessage } from '../utils/errorMessage';

const Dashboard = () => {
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState({
        totalItems: 0,
        lostItems: 0,
        foundItems: 0,
        resolvedItems: 0
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    const displayName = user?.name || user?.username || user?.rollNo || 'User';

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const response = await api.get('/items');
                const payload = response.data;
                const items = Array.isArray(payload)
                    ? payload
                    : Array.isArray(payload?.content)
                        ? payload.content
                        : [];
                setError('');
                
                const lostItems = items.filter(item => item.type === 'LOST').length;
                const foundItems = items.filter(item => item.type === 'FOUND').length;
                const resolvedItems = items.filter(item => item.status === 'RESOLVED').length;

                setStats({
                    totalItems: items.length,
                    lostItems,
                    foundItems,
                    resolvedItems
                });
            } catch (err) {
                setError(getErrorMessage(err, 'Failed to load dashboard data.'));
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    return (
        <div style={{
            minHeight: 'calc(100vh - 64px)',
            background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
            padding: '40px 20px'
        }}>
            <div style={{
                maxWidth: '1400px',
                margin: '0 auto'
            }}>
                {/* Hero Header */}
                <div style={{
                    marginBottom: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingBottom: '32px',
                    borderBottom: '1px solid #e2e8f0'
                }}>
                    <div>
                        <h1 style={{
                            fontSize: '36px',
                            fontWeight: '700',
                            margin: '0 0 8px',
                            color: '#1e293b'
                        }}>
                            Welcome back, <span style={{
                                background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                                color: 'transparent'
                            }}>
                                {displayName}
                            </span>
                        </h1>
                        <p style={{
                            fontSize: '15px',
                            color: '#64748b',
                            margin: 0
                        }}>
                            Track lost and found items across campus. Help others recover their belongings.
                        </p>
                    </div>
                    <div style={{
                        width: '100px',
                        height: '100px',
                        background: 'rgba(37, 99, 235, 0.1)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '48px',
                        flexShrink: 0
                    }}>
                        👋
                    </div>
                </div>

                {error && (
                    <div style={{
                        marginBottom: '20px',
                        padding: '12px 14px',
                        border: '1px solid #fecaca',
                        borderRadius: '8px',
                        background: '#fef2f2',
                        color: '#b91c1c',
                        fontSize: '14px'
                    }}>
                        {error}
                    </div>
                )}

                {loading && (
                    <p style={{ marginBottom: '16px', color: '#64748b' }}>Loading dashboard...</p>
                )}

                {/* Stats Grid - 4 Columns */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '20px',
                    marginBottom: '40px'
                }}>
                    {/* Stat Card - Total Items */}
                    <div style={{
                        background: '#ffffff',
                        borderRadius: '12px',
                        border: '1px solid #e2e8f0',
                        padding: '24px',
                        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.06)',
                        transition: 'all 250ms ease-in-out',
                        cursor: 'default'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = '0 10px 25px rgba(37, 99, 235, 0.08)';
                        e.currentTarget.style.transform = 'translateY(-4px)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.06)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            marginBottom: '12px'
                        }}>
                            <span style={{
                                fontSize: '12px',
                                fontWeight: '600',
                                color: '#64748b',
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px'
                            }}>
                                Total Items
                            </span>
                            <span style={{
                                fontSize: '20px',
                                background: '#e0e7ff',
                                width: '36px',
                                height: '36px',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                📦
                            </span>
                        </div>
                        <div style={{
                            fontSize: '32px',
                            fontWeight: '700',
                            color: '#1e293b',
                            marginBottom: '4px'
                        }}>
                            {stats.totalItems}
                        </div>
                        <div style={{
                            fontSize: '13px',
                            color: '#10b981'
                        }}>
                            ↑ 12% items reported
                        </div>
                    </div>

                    {/* Stat Card - Lost Items */}
                    <div style={{
                        background: '#ffffff',
                        borderRadius: '12px',
                        border: '1px solid #e2e8f0',
                        padding: '24px',
                        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.06)',
                        transition: 'all 250ms ease-in-out',
                        cursor: 'default'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = '0 10px 25px rgba(239, 68, 68, 0.08)';
                        e.currentTarget.style.transform = 'translateY(-4px)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.06)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            marginBottom: '12px'
                        }}>
                            <span style={{
                                fontSize: '12px',
                                fontWeight: '600',
                                color: '#64748b',
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px'
                            }}>
                                Lost Items
                            </span>
                            <span style={{
                                fontSize: '20px',
                                background: '#fee2e2',
                                width: '36px',
                                height: '36px',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                📍
                            </span>
                        </div>
                        <div style={{
                            fontSize: '32px',
                            fontWeight: '700',
                            color: '#1e293b',
                            marginBottom: '4px'
                        }}>
                            {stats.lostItems}
                        </div>
                        <div style={{
                            fontSize: '13px',
                            color: '#ef4444'
                        }}>
                            ↓ 3% from last week
                        </div>
                    </div>

                    {/* Stat Card - Found Items */}
                    <div style={{
                        background: '#ffffff',
                        borderRadius: '12px',
                        border: '1px solid #e2e8f0',
                        padding: '24px',
                        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.06)',
                        transition: 'all 250ms ease-in-out',
                        cursor: 'default'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = '0 10px 25px rgba(16, 185, 129, 0.08)';
                        e.currentTarget.style.transform = 'translateY(-4px)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.06)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            marginBottom: '12px'
                        }}>
                            <span style={{
                                fontSize: '12px',
                                fontWeight: '600',
                                color: '#64748b',
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px'
                            }}>
                                Found Items
                            </span>
                            <span style={{
                                fontSize: '20px',
                                background: '#dcfce7',
                                width: '36px',
                                height: '36px',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                ✅
                            </span>
                        </div>
                        <div style={{
                            fontSize: '32px',
                            fontWeight: '700',
                            color: '#1e293b',
                            marginBottom: '4px'
                        }}>
                            {stats.foundItems}
                        </div>
                        <div style={{
                            fontSize: '13px',
                            color: '#10b981'
                        }}>
                            ↑ 8% ready to pickup
                        </div>
                    </div>

                    {/* Stat Card - Resolved */}
                    <div style={{
                        background: '#ffffff',
                        borderRadius: '12px',
                        border: '1px solid #e2e8f0',
                        padding: '24px',
                        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.06)',
                        transition: 'all 250ms ease-in-out',
                        cursor: 'default'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = '0 10px 25px rgba(168, 85, 247, 0.08)';
                        e.currentTarget.style.transform = 'translateY(-4px)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.06)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            marginBottom: '12px'
                        }}>
                            <span style={{
                                fontSize: '12px',
                                fontWeight: '600',
                                color: '#64748b',
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px'
                            }}>
                                Resolved
                            </span>
                            <span style={{
                                fontSize: '20px',
                                background: '#f3e8ff',
                                width: '36px',
                                height: '36px',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                🎉
                            </span>
                        </div>
                        <div style={{
                            fontSize: '32px',
                            fontWeight: '700',
                            color: '#1e293b',
                            marginBottom: '4px'
                        }}>
                            {stats.resolvedItems}
                        </div>
                        <div style={{
                            fontSize: '13px',
                            color: '#a855f7'
                        }}>
                            ↑ 5% successfully matched
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div style={{
                    marginBottom: '40px'
                }}>
                    <h2 style={{
                        fontSize: '20px',
                        fontWeight: '700',
                        color: '#1e293b',
                        margin: '0 0 16px',
                        paddingBottom: '16px',
                        borderBottom: '1px solid #e2e8f0'
                    }}>
                        Quick Actions
                    </h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '16px'
                    }}>
                        {/* Post Lost Item */}
                        <button
                            onClick={() => navigate('/post-item')}
                            style={{
                                background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                                color: '#ffffff',
                                border: 'none',
                                borderRadius: '12px',
                                padding: '20px',
                                textAlign: 'left',
                                cursor: 'pointer',
                                transition: 'all 250ms ease-in-out',
                                boxShadow: '0 4px 15px rgba(37, 99, 235, 0.2)',
                                fontSize: '16px'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.boxShadow = '0 8px 25px rgba(37, 99, 235, 0.3)';
                                e.currentTarget.style.transform = 'translateY(-4px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.boxShadow = '0 4px 15px rgba(37, 99, 235, 0.2)';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            <div style={{
                                fontSize: '28px',
                                marginBottom: '8px'
                            }}>
                                📍
                            </div>
                            <div style={{
                                fontWeight: '600',
                                marginBottom: '4px'
                            }}>
                                Report Lost Item
                            </div>
                            <div style={{
                                fontSize: '13px',
                                opacity: 0.9
                            }}>
                                Tell others what you lost
                            </div>
                        </button>

                        {/* Post Found Item */}
                        <button
                            onClick={() => navigate('/post-item')}
                            style={{
                                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                                color: '#ffffff',
                                border: 'none',
                                borderRadius: '12px',
                                padding: '20px',
                                textAlign: 'left',
                                cursor: 'pointer',
                                transition: 'all 250ms ease-in-out',
                                boxShadow: '0 4px 15px rgba(16, 185, 129, 0.2)',
                                fontSize: '16px'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.boxShadow = '0 8px 25px rgba(16, 185, 129, 0.3)';
                                e.currentTarget.style.transform = 'translateY(-4px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.2)';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            <div style={{
                                fontSize: '28px',
                                marginBottom: '8px'
                            }}>
                                ✅
                            </div>
                            <div style={{
                                fontWeight: '600',
                                marginBottom: '4px'
                            }}>
                                Report Found Item
                            </div>
                            <div style={{
                                fontSize: '13px',
                                opacity: 0.9
                            }}>
                                Share what you found
                            </div>
                        </button>

                        {/* Browse Items */}
                        <button
                            onClick={() => navigate('/items')}
                            style={{
                                background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                                color: '#ffffff',
                                border: 'none',
                                borderRadius: '12px',
                                padding: '20px',
                                textAlign: 'left',
                                cursor: 'pointer',
                                transition: 'all 250ms ease-in-out',
                                boxShadow: '0 4px 15px rgba(139, 92, 246, 0.2)',
                                fontSize: '16px'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.boxShadow = '0 8px 25px rgba(139, 92, 246, 0.3)';
                                e.currentTarget.style.transform = 'translateY(-4px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.boxShadow = '0 4px 15px rgba(139, 92, 246, 0.2)';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            <div style={{
                                fontSize: '28px',
                                marginBottom: '8px'
                            }}>
                                🔍
                            </div>
                            <div style={{
                                fontWeight: '600',
                                marginBottom: '4px'
                            }}>
                                Browse All Items
                            </div>
                            <div style={{
                                fontSize: '13px',
                                opacity: 0.9
                            }}>
                                Search campus items
                            </div>
                        </button>
                    </div>
                </div>

                {/* Info Cards */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '20px'
                }}>
                    {/* Activity Card */}
                    <div style={{
                        background: '#ffffff',
                        borderRadius: '12px',
                        border: '1px solid #e2e8f0',
                        padding: '24px',
                        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.06)'
                    }}>
                        <h3 style={{
                            fontSize: '16px',
                            fontWeight: '700',
                            color: '#1e293b',
                            margin: '0 0 16px'
                        }}>
                            📊 Recent Activity
                        </h3>
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '12px'
                        }}>
                            <div style={{
                                padding: '12px',
                                background: '#f8fafc',
                                borderRadius: '8px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <span style={{
                                    fontSize: '14px',
                                    color: '#1e293b',
                                    fontWeight: '500'
                                }}>
                                    New items posted
                                </span>
                                <span style={{
                                    fontSize: '16px',
                                    fontWeight: '700',
                                    color: '#2563eb'
                                }}>
                                    {stats.totalItems}
                                </span>
                            </div>
                            <div style={{
                                padding: '12px',
                                background: '#f8fafc',
                                borderRadius: '8px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <span style={{
                                    fontSize: '14px',
                                    color: '#1e293b',
                                    fontWeight: '500'
                                }}>
                                    Awaiting pickup
                                </span>
                                <span style={{
                                    fontSize: '16px',
                                    fontWeight: '700',
                                    color: '#10b981'
                                }}>
                                    {stats.foundItems}
                                </span>
                            </div>
                            <div style={{
                                padding: '12px',
                                background: '#f8fafc',
                                borderRadius: '8px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <span style={{
                                    fontSize: '14px',
                                    color: '#1e293b',
                                    fontWeight: '500'
                                }}>
                                    Successfully matched
                                </span>
                                <span style={{
                                    fontSize: '16px',
                                    fontWeight: '700',
                                    color: '#a855f7'
                                }}>
                                    {stats.resolvedItems}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Help Card */}
                    <div style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        borderRadius: '12px',
                        padding: '24px',
                        color: '#ffffff',
                        boxShadow: '0 4px 15px rgba(102, 126, 234, 0.2)'
                    }}>
                        <h3 style={{
                            fontSize: '16px',
                            fontWeight: '700',
                            margin: '0 0 8px'
                        }}>
                            💡 Tips & Help
                        </h3>
                        <p style={{
                            fontSize: '14px',
                            margin: '0 0 16px',
                            opacity: 0.95
                        }}>
                            Post detailed descriptions with photos for better matches. Check regularly for updates on your items.
                        </p>
                        <button
                            style={{
                                background: 'rgba(255, 255, 255, 0.2)',
                                color: '#ffffff',
                                border: '1px solid rgba(255, 255, 255, 0.3)',
                                padding: '8px 16px',
                                borderRadius: '6px',
                                fontSize: '13px',
                                fontWeight: '600',
                                cursor: 'pointer',
                                transition: 'all 150ms ease-in-out'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                            }}
                        >
                            Learn More
                        </button>
                    </div>

                    {/* Stats Card */}
                    <div style={{
                        background: '#ffffff',
                        borderRadius: '12px',
                        border: '1px solid #e2e8f0',
                        padding: '24px',
                        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.06)'
                    }}>
                        <h3 style={{
                            fontSize: '16px',
                            fontWeight: '700',
                            color: '#1e293b',
                            margin: '0 0 16px'
                        }}>
                            📈 Your Stats
                        </h3>
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '12px'
                        }}>
                            <div style={{
                                padding: '12px',
                                background: '#f8fafc',
                                borderRadius: '8px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <span style={{
                                    fontSize: '14px',
                                    color: '#1e293b',
                                    fontWeight: '500'
                                }}>
                                    Items Posted
                                </span>
                                <span style={{
                                    fontSize: '16px',
                                    fontWeight: '700',
                                    color: '#64748b'
                                }}>
                                    0
                                </span>
                            </div>
                            <div style={{
                                padding: '12px',
                                background: '#f8fafc',
                                borderRadius: '8px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <span style={{
                                    fontSize: '14px',
                                    color: '#1e293b',
                                    fontWeight: '500'
                                }}>
                                    Messages Received
                                </span>
                                <span style={{
                                    fontSize: '16px',
                                    fontWeight: '700',
                                    color: '#64748b'
                                }}>
                                    0
                                </span>
                            </div>
                            <div style={{
                                padding: '12px',
                                background: '#f8fafc',
                                borderRadius: '8px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <span style={{
                                    fontSize: '14px',
                                    color: '#1e293b',
                                    fontWeight: '500'
                                }}>
                                    Success Rate
                                </span>
                                <span style={{
                                    fontSize: '16px',
                                    fontWeight: '700',
                                    color: '#64748b'
                                }}>
                                    0%
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
