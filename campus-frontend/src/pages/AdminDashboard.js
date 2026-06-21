import React, { useEffect, useMemo, useState, useCallback } from 'react';
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line
} from 'recharts';
import api from '../services/api';
import { getErrorMessage } from '../utils/errorMessage';

// ── Shared helpers ──────────────────────────────────────────
const StatCard = ({ title, value, icon, color = '#2563eb' }) => (
  <div style={{
    background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px',
    padding: '18px', display: 'flex', alignItems: 'center', gap: '14px'
  }}>
    <div style={{
      width: '44px', height: '44px', borderRadius: '10px',
      background: color + '18', display: 'flex', alignItems: 'center',
      justifyContent: 'center', fontSize: '20px', flexShrink: 0
    }}>{icon}</div>
    <div>
      <div style={{ fontSize: '24px', fontWeight: '700', color: '#1e293b', lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>{title}</div>
    </div>
  </div>
);

const Badge = ({ label, bg, color }) => (
  <span style={{
    display: 'inline-block', padding: '3px 9px', borderRadius: '20px',
    background: bg, color, fontSize: '11px', fontWeight: '700', textTransform: 'uppercase'
  }}>{label}</span>
);

const ErrorBanner = ({ msg }) => msg ? (
  <div style={{
    background: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c',
    borderRadius: '8px', padding: '12px 16px', marginBottom: '14px', fontSize: '14px'
  }}>⚠️ {msg}</div>
) : null;

const PIE_COLORS = ['#ef4444', '#059669', '#7c3aed', '#f59e0b'];

// ── Analytics Tab ──────────────────────────────────────────
const AnalyticsTab = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [rangeMonths, setRangeMonths] = useState(6);

  const rangeLabel = useMemo(() => {
    if (rangeMonths === 1) return 'Last 1 Month';
    return `Last ${rangeMonths} Months`;
  }, [rangeMonths]);

  useEffect(() => {
    setLoading(true);
    api.get('/admin/analytics', { params: { months: rangeMonths } })
      .then(res => setData(res.data))
      .catch(err => setError(getErrorMessage(err, 'Failed to load analytics')))
      .finally(() => setLoading(false));
  }, [rangeMonths]);

  if (loading) return <p style={{ color: '#64748b', padding: '32px 0' }}>Loading analytics…</p>;
  if (error) return <ErrorBanner msg={error} />;
  if (!data) return null;

  const barData = [
    { name: 'Lost', value: data.lostItems },
    { name: 'Found', value: data.foundItems },
    { name: 'Resolved', value: data.resolvedItems },
  ];
  const pieData = [
    { name: 'Lost', value: data.lostItems },
    { name: 'Found', value: data.foundItems },
    { name: 'Resolved', value: data.resolvedItems },
    { name: 'Open', value: Math.max(0, data.totalItems - data.resolvedItems) },
  ];
  const activityData = [
    { name: 'Users', value: data.usersCount ?? data.activeUsers ?? 0 },
    { name: 'Messages', value: data.totalMessages },
    { name: 'Matches', value: data.totalMatches },
    { name: 'Flags', value: data.pendingFlags },
  ];
  const trendsData = Array.isArray(data.itemTrends) ? data.itemTrends : [];
  const recoveryRate = typeof data.recoveryRate === 'number'
    ? data.recoveryRate
    : (data.totalItems > 0 ? (data.resolvedItems * 100) / data.totalItems : 0);

  return (
    <div>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '14px',
        gap: '10px'
      }}>
        <span style={{ fontSize: '13px', color: '#64748b', fontWeight: '600' }}>{rangeLabel}</span>
        <select
          value={rangeMonths}
          onChange={(e) => setRangeMonths(Number(e.target.value))}
          style={{
            padding: '8px 10px',
            border: '1px solid #cbd5e1',
            borderRadius: '8px',
            fontSize: '13px',
            background: '#fff'
          }}
        >
          <option value={1}>1 Month</option>
          <option value={3}>3 Months</option>
          <option value={6}>6 Months</option>
          <option value={12}>12 Months</option>
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '12px', marginBottom: '24px' }}>
        <StatCard title="Total Items" value={data.totalItems} icon="📦" color="#2563eb" />
        <StatCard title="Lost Items" value={data.lostItems} icon="📍" color="#dc2626" />
        <StatCard title="Found Items" value={data.foundItems} icon="✅" color="#059669" />
        <StatCard title="Resolved" value={data.resolvedItems} icon="🎉" color="#7c3aed" />
        <StatCard title="Users Count" value={data.usersCount ?? data.activeUsers ?? 0} icon="👥" color="#0891b2" />
        <StatCard title="Recovery Rate" value={`${recoveryRate.toFixed(1)}%`} icon="📈" color="#16a34a" />
        <StatCard title="Messages" value={data.totalMessages} icon="💬" color="#d97706" />
        <StatCard title="Matches" value={data.totalMatches} icon="🎯" color="#db2777" />
        <StatCard title="Pending Flags" value={data.pendingFlags} icon="🚩" color="#ef4444" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px', marginBottom: '18px' }}>
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '18px' }}>
          <h3 style={{ margin: '0 0 14px', fontSize: '14px', color: '#1e293b' }}>Item Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '18px' }}>
          <h3 style={{ margin: '0 0 14px', fontSize: '14px', color: '#1e293b' }}>Status Breakdown</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={70} dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
              </Pie>
              <Tooltip /><Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '18px' }}>
        <h3 style={{ margin: '0 0 14px', fontSize: '14px', color: '#1e293b' }}>Activity Overview</h3>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={activityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="value" fill="#7c3aed" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '18px', marginTop: '18px' }}>
        <h3 style={{ margin: '0 0 14px', fontSize: '14px', color: '#1e293b' }}>Item Trends (Last 6 Months)</h3>
        <ResponsiveContainer width="100%" height={230}>
          <LineChart data={trendsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="total" name="Total" stroke="#2563eb" strokeWidth={2} />
            <Line type="monotone" dataKey="lost" name="Lost" stroke="#dc2626" strokeWidth={2} />
            <Line type="monotone" dataKey="found" name="Found" stroke="#059669" strokeWidth={2} />
            <Line type="monotone" dataKey="resolved" name="Resolved" stroke="#7c3aed" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// ── Items Tab ──────────────────────────────────────────────
const ItemsTab = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const loadItems = useCallback(() => {
    setLoading(true); setError('');
    api.get('/admin/items')
      .then(res => setItems(Array.isArray(res.data) ? res.data : []))
      .catch(err => setError(getErrorMessage(err, 'Failed to load items')))
      .finally(() => setLoading(false));
  }, []);
  useEffect(() => { loadItems(); }, [loadItems]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item? This cannot be undone.')) return;
    setDeletingId(id);
    try {
      await api.delete(`/admin/items/${id}`);
      setItems(prev => prev.filter(i => i.id !== id));
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to delete item'));
    } finally { setDeletingId(null); }
  };

  const statusBadge = (s) => {
    if (s === 'RESOLVED') return { bg: '#dcfce7', color: '#166534' };
    if (s === 'MATCHED') return { bg: '#fef9c3', color: '#854d0e' };
    return { bg: '#f1f5f9', color: '#475569' };
  };

  const filteredItems = useMemo(() => {
    const normalized = searchTerm.trim().toLowerCase();
    return items.filter((item) => {
      const matchesSearch = normalized === ''
        || `${item.title || ''} ${item.category || ''} ${item.location || ''} ${item.user?.name || ''} ${item.user?.rollNo || ''}`
          .toLowerCase()
          .includes(normalized);
      const matchesType = typeFilter === 'ALL' || item.type === typeFilter;
      const matchesStatus = statusFilter === 'ALL' || item.status === statusFilter;
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [items, searchTerm, typeFilter, statusFilter]);

  if (loading) return <p style={{ color: '#64748b', padding: '32px 0' }}>Loading items…</p>;
  return (
    <div>
      <ErrorBanner msg={error} />
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr 1fr auto',
        gap: '10px',
        marginBottom: '12px',
        alignItems: 'center'
      }}>
        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by title, category, location, owner..."
          style={{
            width: '100%',
            padding: '8px 10px',
            border: '1px solid #cbd5e1',
            borderRadius: '8px',
            fontSize: '13px'
          }}
        />
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          style={{ padding: '8px 10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '13px' }}
        >
          <option value="ALL">All Types</option>
          <option value="LOST">Lost</option>
          <option value="FOUND">Found</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{ padding: '8px 10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '13px' }}
        >
          <option value="ALL">All Status</option>
          <option value="OPEN">Open</option>
          <option value="MATCHED">Matched</option>
          <option value="RESOLVED">Resolved</option>
        </select>
        <button onClick={loadItems} style={outlineBtn}>↻ Refresh</button>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px' }}>
        <span style={{ fontSize: '14px', color: '#64748b' }}>
          {filteredItems.length} of {items.length} items
        </span>
        <button
          onClick={() => { setSearchTerm(''); setTypeFilter('ALL'); setStatusFilter('ALL'); }}
          style={outlineBtn}
        >
          Clear Filters
        </button>
      </div>
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                {['ID','Title','Type','Category','Status','Posted By','Actions'].map(h => <th key={h} style={thStyle}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {filteredItems.length === 0
                ? <tr><td colSpan={7} style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>No items</td></tr>
                : filteredItems.map(item => {
                  const sc = statusBadge(item.status);
                  return (
                    <tr key={item.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={tdStyle}>{item.id}</td>
                      <td style={{ ...tdStyle, fontWeight: '500', maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.title || '—'}</td>
                      <td style={tdStyle}><Badge label={item.type} bg={item.type === 'LOST' ? 'rgba(220,38,38,0.1)' : 'rgba(5,150,105,0.1)'} color={item.type === 'LOST' ? '#dc2626' : '#059669'} /></td>
                      <td style={tdStyle}>{item.category || '—'}</td>
                      <td style={tdStyle}><Badge label={item.status || 'OPEN'} bg={sc.bg} color={sc.color} /></td>
                      <td style={tdStyle}>{item.user?.name || item.user?.rollNo || '—'}</td>
                      <td style={tdStyle}>
                        <button onClick={() => handleDelete(item.id)} disabled={deletingId === item.id} style={dangerBtn}>
                          {deletingId === item.id ? 'Deleting…' : '🗑 Delete'}
                        </button>
                      </td>
                    </tr>
                  );
                })
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ── Users Tab ──────────────────────────────────────────────
const UsersTab = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [verifyingIds, setVerifyingIds] = useState(new Set());
  const [actionMsg, setActionMsg] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [verificationFilter, setVerificationFilter] = useState('ALL');

  const loadUsers = useCallback(() => {
    setLoading(true); setError(''); setActionMsg('');
    api.get('/admin/users')
      .then(res => setUsers(Array.isArray(res.data) ? res.data : []))
      .catch(err => setError(getErrorMessage(err, 'Failed to load users')))
      .finally(() => setLoading(false));
  }, []);
  useEffect(() => { loadUsers(); }, [loadUsers]);

  const handleVerify = async (userId) => {
    setVerifyingIds(prev => new Set(prev).add(userId));
    try {
      await api.put(`/admin/verify/${userId}`);
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, verified: true } : u));
      setActionMsg('User verified successfully.');
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to verify user'));
    } finally {
      setVerifyingIds(prev => { const n = new Set(prev); n.delete(userId); return n; });
    }
  };

  const stats = useMemo(() => ({
    total: users.length,
    verified: users.filter(u => u.verified).length,
    pending: users.filter(u => !u.verified).length,
    admins: users.filter(u => u.role === 'ADMIN').length,
  }), [users]);

  const filteredUsers = useMemo(() => {
    const normalized = searchTerm.trim().toLowerCase();
    return users.filter((u) => {
      const matchesSearch = normalized === ''
        || `${u.name || ''} ${u.rollNo || ''} ${u.email || ''}`.toLowerCase().includes(normalized);
      const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
      const matchesVerification = verificationFilter === 'ALL'
        || (verificationFilter === 'VERIFIED' && u.verified)
        || (verificationFilter === 'PENDING' && !u.verified);
      return matchesSearch && matchesRole && matchesVerification;
    });
  }, [users, searchTerm, roleFilter, verificationFilter]);

  if (loading) return <p style={{ color: '#64748b', padding: '32px 0' }}>Loading users…</p>;
  return (
    <div>
      <ErrorBanner msg={error} />
      {actionMsg && <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#166534', borderRadius: '8px', padding: '10px 14px', marginBottom: '14px', fontSize: '14px' }}>✅ {actionMsg}</div>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px', marginBottom: '18px' }}>
        <StatCard title="Total Users" value={stats.total} icon="👥" color="#0891b2" />
        <StatCard title="Verified" value={stats.verified} icon="✅" color="#059669" />
        <StatCard title="Pending" value={stats.pending} icon="⏳" color="#d97706" />
        <StatCard title="Admins" value={stats.admins} icon="🛡️" color="#7c3aed" />
      </div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr 1fr auto',
        gap: '10px',
        marginBottom: '12px',
        alignItems: 'center'
      }}>
        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by name, roll no, email..."
          style={{
            width: '100%',
            padding: '8px 10px',
            border: '1px solid #cbd5e1',
            borderRadius: '8px',
            fontSize: '13px'
          }}
        />
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          style={{ padding: '8px 10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '13px' }}
        >
          <option value="ALL">All Roles</option>
          <option value="ADMIN">Admin</option>
          <option value="STUDENT">Student</option>
        </select>
        <select
          value={verificationFilter}
          onChange={(e) => setVerificationFilter(e.target.value)}
          style={{ padding: '8px 10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '13px' }}
        >
          <option value="ALL">All Status</option>
          <option value="VERIFIED">Verified</option>
          <option value="PENDING">Pending</option>
        </select>
        <button onClick={loadUsers} style={outlineBtn}>↻ Refresh</button>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px' }}>
        <span style={{ fontSize: '14px', color: '#64748b' }}>
          {filteredUsers.length} of {users.length} users
        </span>
        <button
          onClick={() => { setSearchTerm(''); setRoleFilter('ALL'); setVerificationFilter('ALL'); }}
          style={outlineBtn}
        >
          Clear Filters
        </button>
      </div>
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '680px' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                {['ID','Name','Roll No','Email','Role','Status','Actions'].map(h => <th key={h} style={thStyle}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0
                ? <tr><td colSpan={7} style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>No users</td></tr>
                : filteredUsers.map(u => (
                  <tr key={u.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={tdStyle}>{u.id}</td>
                    <td style={{ ...tdStyle, fontWeight: '500' }}>{u.name || '—'}</td>
                    <td style={tdStyle}>{u.rollNo}</td>
                    <td style={tdStyle}>{u.email}</td>
                    <td style={tdStyle}><Badge label={u.role} bg={u.role === 'ADMIN' ? '#f3e8ff' : '#f1f5f9'} color={u.role === 'ADMIN' ? '#7c3aed' : '#475569'} /></td>
                    <td style={tdStyle}><Badge label={u.verified ? 'Verified' : 'Pending'} bg={u.verified ? '#dcfce7' : '#fef9c3'} color={u.verified ? '#166534' : '#854d0e'} /></td>
                    <td style={tdStyle}>
                      {!u.verified
                        ? <button onClick={() => handleVerify(u.id)} disabled={verifyingIds.has(u.id)} style={primaryBtn}>{verifyingIds.has(u.id) ? 'Verifying…' : '✔ Verify'}</button>
                        : <span style={{ fontSize: '12px', color: '#94a3b8' }}>—</span>
                      }
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ── Flags Tab ──────────────────────────────────────────────
const FlagsTab = () => {
  const [flags, setFlags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reviewingId, setReviewingId] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const loadFlags = useCallback(() => {
    setLoading(true); setError('');
    api.get('/admin/flags')
      .then(res => setFlags(Array.isArray(res.data) ? res.data : []))
      .catch(err => setError(getErrorMessage(err, 'Failed to load flags')))
      .finally(() => setLoading(false));
  }, []);
  useEffect(() => { loadFlags(); }, [loadFlags]);

  const handleReview = async (flagId) => {
    setReviewingId(flagId);
    try {
      const res = await api.put(`/admin/review/${flagId}`);
      setFlags(prev => prev.map(f => f.id === flagId ? res.data : f));
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to review flag'));
    } finally { setReviewingId(null); }
  };

  const visible = showAll ? flags : flags.filter(f => !f.reviewed);
  const pending = flags.filter(f => !f.reviewed).length;

  if (loading) return <p style={{ color: '#64748b', padding: '32px 0' }}>Loading flags…</p>;
  return (
    <div>
      <ErrorBanner msg={error} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', cursor: 'pointer', color: '#64748b' }}>
          <input type="checkbox" checked={showAll} onChange={e => setShowAll(e.target.checked)} />
          Show reviewed &nbsp;·&nbsp; {pending} pending
        </label>
        <button onClick={loadFlags} style={outlineBtn}>↻ Refresh</button>
      </div>
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                {['ID','Item','Reported By','Reason','Status','Actions'].map(h => <th key={h} style={thStyle}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {visible.length === 0
                ? <tr><td colSpan={6} style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>{flags.length === 0 ? 'No flags yet' : 'No pending flags 🎉'}</td></tr>
                : visible.map(flag => (
                  <tr key={flag.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={tdStyle}>{flag.id}</td>
                    <td style={tdStyle}><span style={{ fontWeight: '500' }}>#{flag.itemId}</span> <span style={{ color: '#64748b', fontSize: '12px' }}>{flag.itemTitle}</span></td>
                    <td style={tdStyle}>{flag.reportedByName}</td>
                    <td style={{ ...tdStyle, maxWidth: '200px' }}>
                      <span title={flag.reason} style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{flag.reason}</span>
                    </td>
                    <td style={tdStyle}><Badge label={flag.reviewed ? 'Reviewed' : 'Pending'} bg={flag.reviewed ? '#dcfce7' : '#fef9c3'} color={flag.reviewed ? '#166534' : '#854d0e'} /></td>
                    <td style={tdStyle}>
                      {!flag.reviewed
                        ? <button onClick={() => handleReview(flag.id)} disabled={reviewingId === flag.id} style={primaryBtn}>{reviewingId === flag.id ? 'Reviewing…' : '✔ Mark Reviewed'}</button>
                        : <span style={{ fontSize: '12px', color: '#94a3b8' }}>Done</span>
                      }
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ── Shared styles ──────────────────────────────────────────
const thStyle = { padding: '10px 14px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.4px' };
const tdStyle = { padding: '11px 14px', fontSize: '13px', color: '#1e293b', verticalAlign: 'middle' };
const outlineBtn = { border: '1px solid #cbd5e1', background: '#fff', borderRadius: '8px', padding: '7px 14px', cursor: 'pointer', fontWeight: '600', fontSize: '13px', color: '#1e293b' };
const primaryBtn = { background: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', padding: '6px 12px', fontSize: '12px', fontWeight: '600', cursor: 'pointer' };
const dangerBtn = { background: '#fee2e2', color: '#dc2626', border: '1px solid #fecaca', borderRadius: '6px', padding: '6px 12px', fontSize: '12px', fontWeight: '600', cursor: 'pointer' };

// ── Main ──────────────────────────────────────────────────
const TABS = [
  { id: 'analytics', label: '📊 Analytics' },
  { id: 'items', label: '📦 Items' },
  { id: 'users', label: '👥 Users' },
  { id: 'flags', label: '🚩 Flags' },
];

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('analytics');

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', background: '#f8fafc', padding: '32px 16px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ margin: '0 0 4px', fontSize: '28px', fontWeight: '700', color: '#1e293b' }}>🛡️ Admin Dashboard</h1>
          <p style={{ margin: 0, color: '#64748b', fontSize: '14px' }}>Manage items, users, flags and view analytics.</p>
        </div>

        <div style={{ display: 'flex', gap: '4px', background: '#f1f5f9', borderRadius: '12px', padding: '4px', marginBottom: '24px', width: 'fit-content' }}>
          {TABS.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              border: 'none', borderRadius: '9px', padding: '8px 18px',
              fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'all 150ms',
              background: activeTab === tab.id ? '#fff' : 'transparent',
              color: activeTab === tab.id ? '#1e293b' : '#64748b',
              boxShadow: activeTab === tab.id ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'
            }}>{tab.label}</button>
          ))}
        </div>

        {activeTab === 'analytics' && <AnalyticsTab />}
        {activeTab === 'items' && <ItemsTab />}
        {activeTab === 'users' && <UsersTab />}
        {activeTab === 'flags' && <FlagsTab />}
      </div>
    </div>
  );
};

export default AdminDashboard;
