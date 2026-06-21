import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const UserProfileCard = () => {
    const { user } = useContext(AuthContext);
    const displayName = user?.name || user?.username || user?.rollNo || 'User';
    const userInitial = displayName?.charAt(0).toUpperCase() || 'U';

    return (
        <div className="user-profile-card">
            <div className="profile-avatar-large">
                {userInitial}
            </div>
            
            <div className="profile-info">
                <h3 className="profile-name">{displayName}</h3>
                <p className="profile-rollno">{user?.rollNo || 'Roll Number'}</p>
                <p className="profile-email">{user?.email || 'email@example.com'}</p>
            </div>

            <div className="profile-badges">
                {user?.verified && (
                    <span className="badge badge-verified">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"></path>
                        </svg>
                        Verified
                    </span>
                )}
                {user?.role && (
                    <span className={`badge badge-${user.role.toLowerCase()}`}>
                        {user.role}
                    </span>
                )}
            </div>

            <button className="btn-edit-profile">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
                Edit Profile
            </button>
        </div>
    );
};

export default UserProfileCard;
