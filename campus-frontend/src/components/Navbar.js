import React, { useContext, useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { token, logout, user } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    // eslint-disable-next-line no-unused-vars
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [userDropdownOpen, setUserDropdownOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const dropdownRef = useRef(null);
    const displayName = user?.name || user?.username || user?.rollNo || 'User';
    const userInitial = displayName?.charAt(0).toUpperCase() || 'U';

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setUserDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
        setUserDropdownOpen(false);
        setMobileMenuOpen(false);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/items?search=${encodeURIComponent(searchQuery)}`);
            setSearchQuery('');
        }
    };

    const isPublicHome = !token && location.pathname === '/';
    const showSidebar = token && !['/login', '/register'].includes(location.pathname);

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            height: '64px',
            background: '#ffffff',
            borderBottom: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            paddingLeft: showSidebar ? '280px' : '20px',
            paddingRight: '20px',
            zIndex: 99,
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
            transition: 'padding-left 300ms ease-in-out'
        }}>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
                gap: '20px'
            }}>
                {/* Logo */}
                <Link
                    to={token ? '/dashboard' : '/'}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        textDecoration: 'none',
                        color: '#1e293b',
                        transition: 'opacity 180ms cubic-bezier(.22,.61,.36,1)'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.opacity = '0.7'}
                    onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                >
                    <div style={{
                        width: '28px',
                        height: '28px',
                        background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '14px',
                        color: '#ffffff'
                    }}>
                        📦
                    </div>
                    {(!showSidebar || isPublicHome) && (
                        <span style={{
                            fontSize: '16px',
                            fontWeight: '700',
                            color: '#1e293b'
                        }}>
                            Campus LF
                        </span>
                    )}
                </Link>

                {isPublicHome && (
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '20px'
                    }}>
                        <Link to="/" style={{ textDecoration: 'none', color: '#1e293b', fontSize: '14px', fontWeight: '600' }}>Home</Link>
                        <Link to="/login" style={{ textDecoration: 'none', color: '#64748b', fontSize: '14px', fontWeight: '500' }}>Browse Items</Link>
                        <a href="#about" style={{ textDecoration: 'none', color: '#64748b', fontSize: '14px', fontWeight: '500' }}>About</a>
                    </div>
                )}

                {/* Center - Search Bar */}
                {token && (
                    <form
                        onSubmit={handleSearch}
                        style={{
                            flex: 1,
                            maxWidth: '400px',
                            position: 'relative'
                        }}
                    >
                        <div style={{
                            position: 'relative',
                            display: 'flex',
                            alignItems: 'center'
                        }}>
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                style={{
                                    position: 'absolute',
                                    left: '12px',
                                    width: '18px',
                                    height: '18px',
                                    color: '#94a3b8',
                                    pointerEvents: 'none'
                                }}
                            >
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.35-4.35"></path>
                            </svg>
                            <input
                                type="text"
                                placeholder="Search items..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '8px 12px 8px 40px',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    transition: 'all 150ms ease-in-out',
                                    backgroundColor: '#f8fafc',
                                    color: '#1e293b'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#2563eb';
                                    e.target.style.backgroundColor = '#ffffff';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#e2e8f0';
                                    e.target.style.backgroundColor = '#f8fafc';
                                    e.target.style.boxShadow = 'none';
                                }}
                            />
                        </div>
                    </form>
                )}

                {/* Right - User Actions */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px'
                }}>
                    {!token ? (
                        <div style={{
                            display: 'flex',
                            gap: '8px'
                        }}>
                            <Link
                                to="/login"
                                style={{
                                    padding: '8px 16px',
                                    background: 'transparent',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '6px',
                                    color: '#2563eb',
                                    textDecoration: 'none',
                                    fontSize: '14px',
                                    fontWeight: '500',
                                    cursor: 'pointer',
                                    transition: 'all 180ms cubic-bezier(.22,.61,.36,1)'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = '#f0f4ff';
                                    e.currentTarget.style.borderColor = '#2563eb';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = 'transparent';
                                    e.currentTarget.style.borderColor = '#e2e8f0';
                                }}
                            >
                                Login
                            </Link>
                            <Link
                                to="/register"
                                style={{
                                    padding: '8px 16px',
                                    background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                                    color: '#ffffff',
                                    borderRadius: '6px',
                                    textDecoration: 'none',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    border: 'none',
                                    transition: 'all 180ms cubic-bezier(.22,.61,.36,1)',
                                    boxShadow: '0 2px 8px rgba(37, 99, 235, 0.2)'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.3)';
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(37, 99, 235, 0.2)';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                Register
                            </Link>
                        </div>
                    ) : (
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px'
                        }}>
                            {/* Notification Bell */}
                            <button
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    padding: '8px',
                                    color: '#64748b',
                                    position: 'relative',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: '36px',
                                    height: '36px',
                                    borderRadius: '8px',
                                    transition: 'all 180ms cubic-bezier(.22,.61,.36,1)'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = '#f8fafc';
                                    e.currentTarget.style.color = '#1e293b';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = 'none';
                                    e.currentTarget.style.color = '#64748b';
                                }}
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    style={{
                                        width: '20px',
                                        height: '20px'
                                    }}
                                >
                                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                                    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                                </svg>
                                <span style={{
                                    position: 'absolute',
                                    top: '6px',
                                    right: '6px',
                                    width: '18px',
                                    height: '18px',
                                    background: '#ef4444',
                                    color: '#ffffff',
                                    borderRadius: '50%',
                                    fontSize: '11px',
                                    fontWeight: '700',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    0
                                </span>
                            </button>

                            {/* User Dropdown */}
                            <div
                                ref={dropdownRef}
                                style={{
                                    position: 'relative'
                                }}
                            >
                                <button
                                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        background: userDropdownOpen ? '#f0f4ff' : 'transparent',
                                        border: userDropdownOpen ? '1px solid #c7d2fe' : '1px solid transparent',
                                        borderRadius: '8px',
                                        padding: '4px 8px',
                                        cursor: 'pointer',
                                        transition: 'all 180ms cubic-bezier(.22,.61,.36,1)'
                                    }}
                                    onMouseEnter={(e) => {
                                        if (!userDropdownOpen) {
                                            e.currentTarget.style.background = '#f8fafc';
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (!userDropdownOpen) {
                                            e.currentTarget.style.background = 'transparent';
                                        }
                                    }}
                                >
                                    <div style={{
                                        width: '32px',
                                        height: '32px',
                                        background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#ffffff',
                                        fontWeight: '700',
                                        fontSize: '14px'
                                    }}>
                                        {userInitial}
                                    </div>
                                    <span style={{
                                        fontSize: '14px',
                                        fontWeight: '500',
                                        color: '#1e293b',
                                        maxWidth: '120px',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis'
                                    }}>
                                        {displayName}
                                    </span>
                                </button>

                                {/* Dropdown Menu */}
                                {userDropdownOpen && (
                                    <div style={{
                                        position: 'absolute',
                                        top: '100%',
                                        right: 0,
                                        marginTop: '8px',
                                        background: '#ffffff',
                                        borderRadius: '12px',
                                        border: '1px solid #e2e8f0',
                                        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                                        minWidth: '220px',
                                        overflow: 'hidden',
                                        zIndex: 1000
                                    }}>
                                        {/* User Info */}
                                        <div style={{
                                            padding: '12px 16px',
                                            borderBottom: '1px solid #e2e8f0',
                                            display: 'flex',
                                            gap: '12px',
                                            alignItems: 'center'
                                        }}>
                                            <div style={{
                                                width: '40px',
                                                height: '40px',
                                                background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                                                borderRadius: '50%',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: '#ffffff',
                                                fontWeight: '700',
                                                fontSize: '16px'
                                            }}>
                                                {userInitial}
                                            </div>
                                            <div>
                                                <div style={{
                                                    fontSize: '14px',
                                                    fontWeight: '600',
                                                    color: '#1e293b'
                                                }}>
                                                    {displayName}
                                                </div>
                                                <div style={{
                                                    fontSize: '12px',
                                                    color: '#64748b'
                                                }}>
                                                    {user?.email}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Menu Items */}
                                        <button
                                            onClick={() => {
                                                navigate('/profile');
                                                setUserDropdownOpen(false);
                                            }}
                                            style={{
                                                width: '100%',
                                                padding: '10px 16px',
                                                border: 'none',
                                                background: 'none',
                                                cursor: 'pointer',
                                                textAlign: 'left',
                                                color: '#1e293b',
                                                fontSize: '14px',
                                                transition: 'all 180ms cubic-bezier(.22,.61,.36,1)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '10px'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.background = '#f8fafc';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.background = 'none';
                                            }}
                                        >
                                            <span>👤</span>
                                            <span>My Profile</span>
                                        </button>

                                        <button
                                            onClick={() => {
                                                navigate('/settings');
                                                setUserDropdownOpen(false);
                                            }}
                                            style={{
                                                width: '100%',
                                                padding: '10px 16px',
                                                border: 'none',
                                                background: 'none',
                                                cursor: 'pointer',
                                                textAlign: 'left',
                                                color: '#1e293b',
                                                fontSize: '14px',
                                                transition: 'all 180ms cubic-bezier(.22,.61,.36,1)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '10px'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.background = '#f8fafc';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.background = 'none';
                                            }}
                                        >
                                            <span>⚙️</span>
                                            <span>Settings</span>
                                        </button>

                                        <div style={{
                                            height: '1px',
                                            background: '#e2e8f0'
                                        }}></div>

                                        <button
                                            onClick={handleLogout}
                                            style={{
                                                width: '100%',
                                                padding: '10px 16px',
                                                border: 'none',
                                                background: 'none',
                                                cursor: 'pointer',
                                                textAlign: 'left',
                                                color: '#ef4444',
                                                fontSize: '14px',
                                                fontWeight: '600',
                                                transition: 'all 180ms cubic-bezier(.22,.61,.36,1)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '10px'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.background = '#fee2e2';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.background = 'none';
                                            }}
                                        >
                                            <span>🚪</span>
                                            <span>Logout</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
