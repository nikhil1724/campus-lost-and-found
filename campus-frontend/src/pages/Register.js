import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { getErrorMessage } from '../utils/errorMessage';

const Register = () => {
    const navigate = useNavigate();
    const { token } = useContext(AuthContext);
    const [form, setForm] = useState({ name: '', rollNo: '', email: '', password: '' });
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState('info');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    useEffect(() => {
        if (token) {
            navigate('/dashboard');
        }
    }, [token, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);
        
        // Client-side validation
        if (form.password.length < 6) {
            setMessage('Password must be at least 6 characters long');
            setMessageType('error');
            return;
        }
        
        if (!form.email.includes('@')) {
            setMessage('Please enter a valid email address');
            setMessageType('error');
            return;
        }

        if (!form.email.toLowerCase().endsWith('@mlrit.ac.in')) {
            setMessage('Please use your campus email (@mlrit.ac.in)');
            setMessageType('error');
            return;
        }
        
        setLoading(true);
        try {
            const res = await api.post('/auth/register', form);
            setMessage(res.data || 'Registration successful! Redirecting to login...');
            setMessageType('success');
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            setMessage(getErrorMessage(err, 'Registration failed. Please try again.'));
            setMessageType('error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
            padding: '16px'
        }}>
            <div style={{
                width: '100%',
                maxWidth: '480px'
            }}>
                {/* Logo & Header */}
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <div style={{
                        width: '56px',
                        height: '56px',
                        background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '28px',
                        fontWeight: 'bold',
                        margin: '0 auto 24px'
                    }}>
                        👥
                    </div>
                    <h1 style={{
                        fontSize: '28px',
                        fontWeight: '700',
                        color: '#1e293b',
                        margin: '0 0 8px'
                    }}>
                        Create Account
                    </h1>
                    <p style={{
                        fontSize: '14px',
                        color: '#64748b',
                        margin: 0
                    }}>
                        Join the Campus Lost & Found community
                    </p>
                </div>

                {/* Register Card */}
                <div style={{
                    background: '#ffffff',
                    borderRadius: '16px',
                    border: '1px solid #e2e8f0',
                    padding: '32px',
                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.06)'
                }}>
                    {/* Message Alert */}
                    {message && (
                        <div style={{
                            background: messageType === 'error' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                            border: `1px solid ${messageType === 'error' ? '#ef4444' : '#10b981'}`,
                            color: messageType === 'error' ? '#dc2626' : '#059669',
                            padding: '12px 16px',
                            borderRadius: '8px',
                            fontSize: '14px',
                            marginBottom: '24px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}>
                            <span>{messageType === 'error' ? '⚠️' : '✓'}</span>
                            <span>{message}</span>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit}>
                        {/* Full Name Input */}
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{
                                display: 'block',
                                fontSize: '14px',
                                fontWeight: '600',
                                color: '#1e293b',
                                marginBottom: '8px'
                            }}>
                                Full Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="John Doe"
                                required
                                style={{
                                    width: '100%',
                                    padding: '10px 14px',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    boxSizing: 'border-box',
                                    transition: 'all 150ms ease-in-out',
                                    fontFamily: 'inherit'
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#2563eb'}
                                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                            />
                        </div>

                        {/* Roll Number Input */}
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{
                                display: 'block',
                                fontSize: '14px',
                                fontWeight: '600',
                                color: '#1e293b',
                                marginBottom: '8px'
                            }}>
                                College Roll Number
                            </label>
                            <input
                                type="text"
                                name="rollNo"
                                value={form.rollNo}
                                onChange={handleChange}
                                placeholder="e.g., 23r21a66f0"
                                required
                                style={{
                                    width: '100%',
                                    padding: '10px 14px',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    boxSizing: 'border-box',
                                    transition: 'all 150ms ease-in-out',
                                    fontFamily: 'inherit'
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#2563eb'}
                                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                            />
                        </div>

                        {/* Email Input */}
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{
                                display: 'block',
                                fontSize: '14px',
                                fontWeight: '600',
                                color: '#1e293b',
                                marginBottom: '8px'
                            }}>
                                Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="yourname@mlrit.ac.in"
                                required
                                style={{
                                    width: '100%',
                                    padding: '10px 14px',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    boxSizing: 'border-box',
                                    transition: 'all 150ms ease-in-out',
                                    fontFamily: 'inherit'
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#2563eb'}
                                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                            />
                            <small style={{ color: '#64748b', fontSize: '12px' }}>
                                Use your official campus email id.
                            </small>
                        </div>

                        {/* Password Input */}
                        <div style={{ marginBottom: '24px' }}>
                            <label style={{
                                display: 'block',
                                fontSize: '14px',
                                fontWeight: '600',
                                color: '#1e293b',
                                marginBottom: '8px'
                            }}>
                                Password
                            </label>
                            <input
                                type="password"
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                placeholder="Create a strong password (min. 6 characters)"
                                required
                                style={{
                                    width: '100%',
                                    padding: '10px 14px',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    boxSizing: 'border-box',
                                    transition: 'all 150ms ease-in-out',
                                    fontFamily: 'inherit'
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#2563eb'}
                                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                width: '100%',
                                padding: '11px 16px',
                                background: loading ? '#cbd5e1' : 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '8px',
                                fontSize: '15px',
                                fontWeight: '600',
                                cursor: loading ? 'not-allowed' : 'pointer',
                                transition: 'all 150ms ease-in-out',
                                opacity: loading ? 0.7 : 1
                            }}
                            onMouseEnter={(e) => !loading && (e.target.style.boxShadow = '0 10px 15px -3px rgba(37, 99, 235, 0.3)')}
                            onMouseLeave={(e) => e.target.style.boxShadow = 'none'}
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>
                    </form>

                    {/* Footer */}
                    <div style={{
                        textAlign: 'center',
                        marginTop: '24px',
                        paddingTop: '24px',
                        borderTop: '1px solid #e2e8f0',
                        fontSize: '14px',
                        color: '#64748b'
                    }}>
                        Already have an account?{' '}
                        <Link to="/login" style={{
                            color: '#2563eb',
                            textDecoration: 'none',
                            fontWeight: '600',
                            transition: 'color 150ms ease-in-out'
                        }}
                        onMouseEnter={(e) => e.target.style.color = '#1e40af'}
                        onMouseLeave={(e) => e.target.style.color = '#2563eb'}
                        >
                            Sign in here
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
