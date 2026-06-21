import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const RecentActivityTable = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    // eslint-disable-next-line no-unused-vars
    const navigate = useNavigate();

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const response = await api.get('/items');
                setItems(response.data.slice(0, 5));
            } catch (error) {
                console.error('Error fetching items:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchItems();
    }, []);

    const getStatusBadge = (type) => {
        if (type === 'LOST') {
            return <span style={{
                display: 'inline-block',
                padding: '4px 8px',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                color: '#ef4444',
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: '600'
            }}>Lost</span>;
        }
        return <span style={{
            display: 'inline-block',
            padding: '4px 8px',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            color: '#10b981',
            borderRadius: '4px',
            fontSize: '12px',
            fontWeight: '600'
        }}>Found</span>;
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="recent-activity-table" style={{ textAlign: 'center', padding: '40px' }}>
                <div className="spinner"></div>
                <p style={{ marginTop: '16px', color: '#94a3b8' }}>Loading items...</p>
            </div>
        );
    }

    return (
        <div className="recent-activity-table">
            <h2 className="activity-header">Recent Activity</h2>
            
            {items.length > 0 ? (
                <table>
                    <thead>
                        <tr>
                            <th>Item Title</th>
                            <th>Type</th>
                            <th>Location</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item) => (
                            <tr key={item.id}>
                                <td>
                                    <strong>{item.title}</strong>
                                </td>
                                <td>{getStatusBadge(item.itemType)}</td>
                                <td>{item.location || 'Not specified'}</td>
                                <td>{formatDate(item.createdAt || item.dateReported)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <div style={{
                    textAlign: 'center',
                    padding: '40px',
                    color: '#94a3b8'
                }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{
                        width: '48px',
                        height: '48px',
                        margin: '0 auto 16px',
                        opacity: '0.5'
                    }}>
                        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 1 0 4 0m0 0a2 2 0 1 1 4 0"></path>
                    </svg>
                    <p>No items posted yet</p>
                </div>
            )}
        </div>
    );
};

export default RecentActivityTable;
