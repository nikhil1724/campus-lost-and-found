import React, { useEffect, useState } from 'react';

const SETTINGS_KEY = 'campuslf.settings';

const defaultSettings = {
  notifications: true,
  emailAlerts: true,
  compactSidebar: false,
};

const Settings = () => {
  const [settings, setSettings] = useState(defaultSettings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) {
        setSettings({ ...defaultSettings, ...JSON.parse(raw) });
      }
    } catch {
      setSettings(defaultSettings);
    }
  }, []);

  const updateSetting = (key) => {
    setSaved(false);
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1200);
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', background: '#f8fafc', padding: '24px' }}>
      <div style={{ maxWidth: '920px', margin: '0 auto' }}>
        <div style={{ marginBottom: '18px' }}>
          <h1 style={{ margin: '0 0 6px', fontSize: '30px', color: '#1e293b' }}>Settings</h1>
          <p style={{ margin: 0, color: '#64748b' }}>Customize how the portal behaves for your account.</p>
        </div>

        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '20px' }}>
          <SettingRow
            label="In-app notifications"
            description="Show message and item activity alerts in the app."
            checked={settings.notifications}
            onChange={() => updateSetting('notifications')}
          />
          <SettingRow
            label="Email alerts"
            description="Receive updates by email for item and message events."
            checked={settings.emailAlerts}
            onChange={() => updateSetting('emailAlerts')}
          />
          <SettingRow
            label="Compact sidebar"
            description="Use tighter spacing in sidebar for denser navigation."
            checked={settings.compactSidebar}
            onChange={() => updateSetting('compactSidebar')}
          />

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '18px' }}>
            <button
              onClick={handleSave}
              style={{
                border: 'none',
                borderRadius: '8px',
                background: '#2563eb',
                color: '#fff',
                padding: '10px 14px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Save settings
            </button>
            {saved && <span style={{ color: '#059669', fontSize: '14px' }}>Saved</span>}
          </div>
        </div>
      </div>
    </div>
  );
};

const SettingRow = ({ label, description, checked, onChange }) => (
  <div style={{
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '12px',
    borderBottom: '1px solid #f1f5f9',
    padding: '14px 0'
  }}>
    <div>
      <div style={{ color: '#0f172a', fontWeight: 600, fontSize: '15px' }}>{label}</div>
      <div style={{ color: '#64748b', fontSize: '13px', marginTop: '2px' }}>{description}</div>
    </div>
    <label style={{ display: 'inline-flex', alignItems: 'center', cursor: 'pointer', gap: '8px' }}>
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span style={{ color: '#334155', fontSize: '13px' }}>{checked ? 'On' : 'Off'}</span>
    </label>
  </div>
);

export default Settings;
