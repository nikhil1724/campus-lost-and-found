import React, { useState, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { logout, user } = useContext(AuthContext);
    const [isCollapsed, setIsCollapsed] = useState(false);
    const isAdmin = user?.role === 'ADMIN';

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: '📊' },
        { id: 'post', label: 'Post Item', path: '/post-item', icon: '➕' },
        { id: 'browse', label: 'Browse Items', path: '/items', icon: '🔍' },
        { id: 'messages', label: 'Messages', path: '/messages', icon: '💬' },
        { id: 'matches', label: 'My Matches', path: '/matches', icon: '🎯' },
        ...(isAdmin ? [{ id: 'admin', label: 'Admin Panel', path: '/admin', icon: '🛡️' }] : []),
        { id: 'profile', label: 'My Profile', path: '/profile', icon: '👤' },
        { id: 'settings', label: 'Settings', path: '/settings', icon: '⚙️' }
    ];

    const isActive = (path) => location.pathname === path;

    const handleNavigate = (path) => {
        navigate(path);
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <aside style={{
            position: 'fixed',
            left: 0,
            top: 0,
            height: '100vh',
            width: isCollapsed ? '80px' : '260px',
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            display: 'flex',
            flexDirection: 'column',
            transition: 'all 300ms ease-in-out',
            zIndex: 100,
            boxShadow: '1px 0 3px rgba(0, 0, 0, 0.05)'
        }}>
            {/* Sidebar Header */}
            <div style={{
                padding: '16px 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: isCollapsed ? 'center' : 'space-between',
                borderBottom: '1px solid #e2e8f0',
                transition: 'all 300ms ease-in-out'
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    flex: isCollapsed ? 0 : 1
                }}>
                    <div style={{
                        width: '32px',
                        height: '32px',
                        background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '16px',
                        fontWeight: '700',
                        color: '#ffffff',
                        flexShrink: 0
                    }}>
                        📦
                    </div>
                    {!isCollapsed && (
                        <span style={{
                            fontSize: '14px',
                            fontWeight: '700',
                            color: '#1e293b'
                        }}>
                            Campus LF
                        </span>
                    )}
                </div>
                <button 
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#64748b',
                        transition: 'all 150ms ease-in-out',
                        fontSize: '18px'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.color = '#1e293b';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.color = '#64748b';
                    }}
                    title={isCollapsed ? 'Expand' : 'Collapse'}
                >
                    {isCollapsed ? '▶' : '◀'}
                </button>
            </div>

            {/* Navigation Menu */}
            <nav style={{
                flex: 1,
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
                overflowY: 'auto'
            }}>
                {menuItems.map((item) => {
                    const active = isActive(item.path);
                    return (
                        <button
                            key={item.id}
                            onClick={() => handleNavigate(item.path)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                width: '100%',
                                padding: '10px 12px',
                                background: active 
                                    ? 'linear-gradient(135deg, #e0e7ff 0%, #f0f4ff 100%)'
                                    : '#ffffff',
                                border: active ? '1px solid #c7d2fe' : '1px solid transparent',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                transition: 'all 150ms ease-in-out',
                                color: active ? '#2563eb' : '#64748b',
                                fontSize: '14px',
                                fontWeight: active ? '600' : '500',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis'
                            }}
                            onMouseEnter={(e) => {
                                if (!active) {
                                    e.currentTarget.style.background = '#f8fafc';
                                    e.currentTarget.style.color = '#1e293b';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!active) {
                                    e.currentTarget.style.background = '#ffffff';
                                    e.currentTarget.style.color = '#64748b';
                                }
                            }}
                            title={isCollapsed ? item.label : ''}
                        >
                            <span style={{
                                fontSize: '18px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '24px',
                                flexShrink: 0
                            }}>
                                {item.icon}
                            </span>
                            {!isCollapsed && <span>{item.label}</span>}
                        </button>
                    );
                })}
            </nav>

            {/* Sidebar Footer */}
            <div style={{
                padding: '12px',
                borderTop: '1px solid #e2e8f0'
            }}>
                <button 
                    onClick={handleLogout}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        width: '100%',
                        padding: '10px 12px',
                        background: 'transparent',
                        border: '1px solid #fee2e2',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        color: '#ef4444',
                        fontSize: '14px',
                        fontWeight: '600',
                        transition: 'all 150ms ease-in-out',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#fee2e2';
                        e.currentTarget.style.borderColor = '#ef4444';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.borderColor = '#fee2e2';
                    }}
                    title={isCollapsed ? 'Logout' : ''}
                >
                    <span style={{
                        fontSize: '18px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '24px',
                        flexShrink: 0
                    }}>
                        🚪
                    </span>
                    {!isCollapsed && <span>Logout</span>}
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
