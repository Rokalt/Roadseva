/**
 * AdminPage.js
 * Admin panel with login, dashboard charts, issue management table.
 */

import React, { useState } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useIssues } from '../context/IssueContext';
import { STATUSES, STATUS_COLORS, ADMIN_PASSWORD } from '../data/constants';

const AdminPage = () => {
  const { issues, stats, updateStatus, addGovNote } = useIssues();
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return sessionStorage.getItem('roadseva-admin-auth') === 'true';
  });
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [noteModal, setNoteModal] = useState(null); // issue id
  const [noteText, setNoteText] = useState('');

  // Login handler
  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
      sessionStorage.setItem('roadseva-admin-auth', 'true');
    } else {
      setLoginError('Incorrect password. Try "admin123".');
    }
  };

  // Chart data
  const statusData = STATUSES.map(s => ({
    name: s.key,
    value: issues.filter(i => i.status === s.key).length,
    color: s.color,
  })).filter(d => d.value > 0);

  const stateData = Object.entries(
    issues.reduce((acc, i) => {
      acc[i.state] = (acc[i.state] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value).slice(0, 15);

  // Note submit
  const handleNoteSubmit = () => {
    if (noteModal && noteText.trim()) {
      addGovNote(noteModal, noteText.trim());
      setNoteModal(null);
      setNoteText('');
    }
  };

  // Login screen
  if (!isLoggedIn) {
    return (
      <div className="admin-page" id="admin-page">
        <div className="admin-login" id="admin-login">
          <div className="login-card">
            <div className="login-icon">🏛️</div>
            <h2>Admin Login</h2>
            <p>RoadSeva India — Government Panel</p>
            <form onSubmit={handleLogin}>
              <input
                type="password"
                className="form-input"
                placeholder="Enter admin password"
                value={password}
                onChange={e => { setPassword(e.target.value); setLoginError(''); }}
                id="admin-password"
              />
              {loginError && <span className="error-msg">{loginError}</span>}
              <button type="submit" className="btn btn-primary btn-block" id="admin-login-btn">
                🔐 Login
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard
  return (
    <div className="admin-page" id="admin-dashboard">
      <div className="admin-container">
        <div className="admin-header">
          <h1>🏛️ Admin Dashboard</h1>
          <button className="btn btn-secondary" onClick={() => {
            setIsLoggedIn(false);
            sessionStorage.removeItem('roadseva-admin-auth');
          }}>
            Logout
          </button>
        </div>

        {/* Summary Cards */}
        <div className="admin-stats" id="admin-stats">
          <div className="admin-stat-card total">
            <span className="admin-stat-num">{stats.total}</span>
            <span className="admin-stat-lbl">Total Issues</span>
          </div>
          <div className="admin-stat-card resolved">
            <span className="admin-stat-num">{stats.resolved}</span>
            <span className="admin-stat-lbl">Resolved</span>
          </div>
          <div className="admin-stat-card progress">
            <span className="admin-stat-num">{stats.underReview + stats.workAllocated}</span>
            <span className="admin-stat-lbl">In Progress</span>
          </div>
          <div className="admin-stat-card pending">
            <span className="admin-stat-num">{stats.notSeen}</span>
            <span className="admin-stat-lbl">Not Seen</span>
          </div>
        </div>

        {/* Charts */}
        <div className="admin-charts" id="admin-charts">
          <div className="chart-card">
            <h3>Issues by Status</h3>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={statusData} cx="50%" cy="50%" outerRadius={100} innerRadius={50} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {statusData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="chart-card">
            <h3>Issues by State (Top 15)</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={stateData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" fontSize={11} angle={-30} textAnchor="end" height={60} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#FF6B35" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Issues Table */}
        <div className="admin-table-card" id="admin-table">
          <h3>All Issues ({issues.length})</h3>
          <div className="table-scroll">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>State</th>
                  <th>District</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {issues.map(issue => (
                  <tr key={issue.id}>
                    <td className="td-id">{issue.id}</td>
                    <td className="td-title">{issue.title}</td>
                    <td>{issue.state}</td>
                    <td>{issue.district}</td>
                    <td>{issue.dateReported}</td>
                    <td>
                      <span className="status-badge" style={{
                        backgroundColor: STATUS_COLORS[issue.status] + '20',
                        color: STATUS_COLORS[issue.status],
                        border: `1px solid ${STATUS_COLORS[issue.status]}40`
                      }}>
                        {STATUSES.find(s => s.key === issue.status)?.emoji} {issue.status}
                      </span>
                    </td>
                    <td className="td-actions">
                      <select
                        className="status-select"
                        value={issue.status}
                        onChange={e => updateStatus(issue.id, e.target.value)}
                      >
                        {STATUSES.map(s => (
                          <option key={s.key} value={s.key}>{s.emoji} {s.key}</option>
                        ))}
                      </select>
                      <button
                        className="btn-note"
                        onClick={() => { setNoteModal(issue.id); setNoteText(issue.govNote || ''); }}
                        title="Add government note"
                      >
                        📝 Note
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Note Modal */}
      {noteModal && (
        <div className="modal-overlay" onClick={() => setNoteModal(null)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <h3>📝 Government Response Note</h3>
            <p className="modal-sub">Issue: {noteModal}</p>
            <textarea
              className="form-textarea"
              rows="4"
              placeholder="Enter government response or update..."
              value={noteText}
              onChange={e => setNoteText(e.target.value)}
            />
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setNoteModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleNoteSubmit}>Save Note</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
