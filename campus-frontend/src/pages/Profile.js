import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const displayName = user?.name || user?.username || user?.rollNo || 'User';
  const userInitial = displayName.charAt(0).toUpperCase();

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', background: '#f8fafc', padding: '24px' }}>
      <div style={{ maxWidth: '920px', margin: '0 auto' }}>
        <div style={{ marginBottom: '18px' }}>
          <h1 style={{ margin: '0 0 6px', fontSize: '30px', color: '#1e293b' }}>My Profile</h1>
          <p style={{ margin: 0, color: '#64748b' }}>Your account details and verification status.</p>
        </div>

        <div style={{
          background: '#fff',
          border: '1px solid #e2e8f0',
          borderRadius: '14px',
          padding: '20px',
          display: 'grid',
          gridTemplateColumns: '120px 1fr',
          gap: '18px'
        }}>
          <div style={{
            width: '96px',
            height: '96px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #2563eb, #1e40af)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '34px',
            fontWeight: 700
          }}>
            {userInitial}
          </div>

          <div style={{ display: 'grid', gap: '12px' }}>
            <ProfileField label="Full Name" value={user?.name || '-'} />
            <ProfileField label="Username" value={user?.username || '-'} />
            <ProfileField label="Email" value={user?.email || '-'} />
            <ProfileField label="Roll Number" value={user?.rollNo || '-'} />
            <ProfileField label="Role" value={user?.role || 'STUDENT'} />
          </div>
        </div>
      </div>
    </div>
  );
};

const ProfileField = ({ label, value }) => (
  <div style={{
    display: 'grid',
    gridTemplateColumns: '160px 1fr',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 12px',
    border: '1px solid #f1f5f9',
    borderRadius: '8px',
    background: '#fcfdff'
  }}>
    <span style={{ color: '#64748b', fontSize: '13px', fontWeight: 600 }}>{label}</span>
    <span style={{ color: '#0f172a', fontSize: '14px' }}>{value}</span>
  </div>
);

export default Profile;
