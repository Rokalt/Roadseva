/**
 * MapPage.js
 * Full-screen interactive India map with color-coded markers,
 * state/district filter bar, and detailed issue popups with status timeline.
 */

import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, CircleMarker, Popup, Tooltip } from 'react-leaflet';
import { useIssues } from '../context/IssueContext';
import { STATUSES, STATUS_COLORS, INDIA_CENTER, INDIA_ZOOM } from '../data/constants';
import { getStates, getDistricts } from '../data/districts';
import 'leaflet/dist/leaflet.css';

// Status timeline component
const StatusTimeline = ({ timeline, currentStatus }) => {
  const steps = [
    { key: 'notSeen',       label: 'Reported',       emoji: '🔴', date: timeline.notSeen },
    { key: 'underReview',   label: 'Under Review',   emoji: '🟠', date: timeline.underReview },
    { key: 'workAllocated', label: 'Work Allocated', emoji: '🟡', date: timeline.workAllocated },
    { key: 'workDone',      label: 'Work Done',      emoji: '🟢', date: timeline.workDone },
  ];

  return (
    <div className="status-timeline">
      {steps.map((step, i) => (
        <div key={step.key} className={`timeline-step ${step.date ? 'completed' : 'pending'}`}>
          <div className="timeline-connector">{i > 0 && <div className={`timeline-line ${step.date ? 'filled' : ''}`} />}</div>
          <div className="timeline-dot">{step.emoji}</div>
          <div className="timeline-info">
            <span className="timeline-label">{step.label}</span>
            <span className="timeline-date">{step.date || '—'}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

const MapPage = () => {
  const { issues } = useIssues();
  const [filterState, setFilterState] = useState('');
  const [filterDistrict, setFilterDistrict] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const states = useMemo(() => getStates(), []);
  const districts = useMemo(() => filterState ? getDistricts(filterState) : [], [filterState]);

  // Reset district when state changes
  const handleStateChange = (e) => {
    setFilterState(e.target.value);
    setFilterDistrict('');
  };

  // Filtered issues
  const filtered = useMemo(() => {
    return issues.filter(issue => {
      if (filterState && issue.state !== filterState) return false;
      if (filterDistrict && issue.district !== filterDistrict) return false;
      if (filterStatus && issue.status !== filterStatus) return false;
      return true;
    });
  }, [issues, filterState, filterDistrict, filterStatus]);

  return (
    <div className="map-page" id="map-page">
      {/* Filter Bar */}
      <div className="map-filter-bar" id="map-filters">
        <div className="filter-group">
          <label>State</label>
          <select value={filterState} onChange={handleStateChange} id="filter-state">
            <option value="">All States</option>
            {states.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="filter-group">
          <label>District</label>
          <select value={filterDistrict} onChange={e => setFilterDistrict(e.target.value)} id="filter-district" disabled={!filterState}>
            <option value="">All Districts</option>
            {districts.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div className="filter-group">
          <label>Status</label>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} id="filter-status">
            <option value="">All Statuses</option>
            {STATUSES.map(s => <option key={s.key} value={s.key}>{s.emoji} {s.key}</option>)}
          </select>
        </div>
        <div className="filter-count">
          Showing {filtered.length} of {issues.length} issues
        </div>
      </div>

      {/* Map */}
      <div className="map-wrapper">
        <MapContainer
          center={INDIA_CENTER}
          zoom={INDIA_ZOOM}
          className="leaflet-map"
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {filtered.map(issue => (
            <CircleMarker
              key={issue.id}
              center={[issue.lat, issue.lng]}
              radius={10}
              fillColor={STATUS_COLORS[issue.status]}
              color={STATUS_COLORS[issue.status]}
              weight={2}
              fillOpacity={0.7}
              className="issue-marker"
            >
              {/* Hover tooltip */}
              <Tooltip direction="top" offset={[0, -10]} className="marker-tooltip">
                <strong>{issue.title}</strong><br />
                📅 {issue.dateReported} · <span style={{ color: STATUS_COLORS[issue.status] }}>{issue.status}</span>
              </Tooltip>

              {/* Click popup */}
              <Popup className="issue-popup" maxWidth={360} minWidth={300}>
                <div className="popup-content">
                  <div className="popup-header">
                    <span className="popup-id">{issue.id}</span>
                    <span className="popup-status-badge" style={{
                      backgroundColor: STATUS_COLORS[issue.status] + '20',
                      color: STATUS_COLORS[issue.status],
                      border: `1px solid ${STATUS_COLORS[issue.status]}40`
                    }}>
                      {issue.status}
                    </span>
                  </div>
                  <h3 className="popup-title">{issue.title}</h3>
                  <p className="popup-desc">{issue.description}</p>
                  <div className="popup-meta">
                    <span>📍 {issue.district}, {issue.state}</span>
                    <span>📅 {issue.dateReported}</span>
                    <span>👤 {issue.reportedBy}</span>
                    <span>🏷️ {issue.type}</span>
                  </div>

                  {issue.photo && (
                    <img src={issue.photo} alt="Issue" className="popup-photo" />
                  )}

                  <StatusTimeline timeline={issue.timeline} currentStatus={issue.status} />

                  {issue.govNote && (
                    <div className="popup-gov-note">
                      <strong>🏛️ Government Response:</strong>
                      <p>{issue.govNote}</p>
                    </div>
                  )}
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>

        {/* Legend */}
        <div className="map-legend" id="map-legend">
          <h4>Status Legend</h4>
          {STATUSES.map(s => (
            <div className="legend-item" key={s.key}>
              <span className="legend-dot" style={{ backgroundColor: s.color }} />
              <span>{s.key}</span>
            </div>
          ))}
        </div>

        {/* Floating Report Button */}
        <Link to="/report" className="fab-report" id="fab-report" title="Report New Issue">
          + Report
        </Link>
      </div>
    </div>
  );
};

export default MapPage;
