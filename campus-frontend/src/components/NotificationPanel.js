import React, { useState } from 'react';

const NotificationPanel = () => {
    const [notifications] = useState([
        {
            id: 1,
            type: 'match',
            title: 'Possible Match Found',
            message: 'Your lost laptop might have been found in the library.',
            icon: '🎯',
            time: '2 hours ago',
            read: false
        },
        {
            id: 2,
            type: 'message',
            title: 'New Message',
            message: 'Someone replied to your found item post.',
            icon: '💬',
            time: '5 hours ago',
            read: false
        },
        {
            id: 3,
            type: 'admin',
            title: 'Admin Announcement',
            message: 'Lost & Found office hours extended on weekends.',
            icon: '📢',
            time: '1 day ago',
            read: true
        }
    ]);

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <div className="notification-panel">
            <div className="notification-header">
                <h3>Notifications</h3>
                {unreadCount > 0 && (
                    <span className="unread-badge">{unreadCount}</span>
                )}
            </div>

            <div className="notification-list">
                {notifications.length > 0 ? (
                    notifications.map(notification => (
                        <div 
                            key={notification.id} 
                            className={`notification-item ${notification.read ? 'read' : 'unread'}`}
                        >
                            <div className="notification-icon">
                                {notification.icon}
                            </div>
                            <div className="notification-content">
                                <h4 className="notification-title">{notification.title}</h4>
                                <p className="notification-message">{notification.message}</p>
                                <span className="notification-time">{notification.time}</span>
                            </div>
                            {!notification.read && <div className="notification-dot"></div>}
                        </div>
                    ))
                ) : (
                    <div className="empty-notifications">
                        <p>No notifications yet</p>
                    </div>
                )}
            </div>

            <button className="view-all-notifications">
                View All Notifications
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
            </button>
        </div>
    );
};

export default NotificationPanel;
