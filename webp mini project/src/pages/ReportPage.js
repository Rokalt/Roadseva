/**
 * ReportPage.js
 * Form to report a road issue with interactive map pin and state/district selection.
 */

import React, { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { useIssues } from '../context/IssueContext';
import { ISSUE_TYPES, INDIA_CENTER } from '../data/constants';
import { getStates, getDistricts } from '../data/districts';
import 'leaflet/dist/leaflet.css';

// Fix default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Click handler component for pin placement
const MapClickHandler = ({ onLocationSelect }) => {
  useMapEvents({
    click(e) {
      onLocationSelect(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
};

const ReportPage = () => {
  const navigate = useNavigate();
  const { addIssue } = useIssues();

  const [form, setForm] = useState({
    reportedBy: '',
    type: '',
    description: '',
    lat: null,
    lng: null,
    state: '',
    district: '',
    photo: null,
  });

  const [pinPlaced, setPinPlaced] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedId, setSubmittedId] = useState('');
  const [errors, setErrors] = useState({});

  const states = useMemo(() => getStates(), []);
  const districts = useMemo(() => form.state ? getDistricts(form.state) : [], [form.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'state') {
      setForm(prev => ({ ...prev, state: value, district: '' }));
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleLocationSelect = useCallback((lat, lng) => {
    setForm(prev => ({ ...prev, lat: parseFloat(lat.toFixed(4)), lng: parseFloat(lng.toFixed(4)) }));
    setPinPlaced(true);
    if (errors.location) setErrors(prev => ({ ...prev, location: '' }));
  }, [errors.location]);

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert('Photo must be under 2MB');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setForm(prev => ({ ...prev, photo: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const errs = {};
    if (!form.type) errs.type = 'Please select an issue type';
    if (!form.description.trim()) errs.description = 'Please describe the issue';
    if (!form.lat || !form.lng) errs.location = 'Please click on the map to pin the location';
    if (!form.state) errs.state = 'Please select the state';
    if (!form.district) errs.district = 'Please select the district';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const title = `${form.type} near ${form.district}, ${form.state}`;
    const newId = addIssue({
      title,
      type: form.type,
      description: form.description,
      lat: form.lat,
      lng: form.lng,
      state: form.state,
      district: form.district,
      reportedBy: form.reportedBy.trim() || 'Anonymous',
      photo: form.photo,
    });

    setSubmittedId(newId);
    setSubmitted(true);

    setTimeout(() => {
      navigate('/map');
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="report-page" id="report-page">
        <div className="report-success" id="report-success">
          <div className="success-icon">✅</div>
          <h2>Issue Reported Successfully!</h2>
          <p className="success-id">Issue ID: <strong>#{submittedId}</strong></p>
          <p className="success-msg">Your issue has been received and will appear on the map. Redirecting to map...</p>
          <div className="success-loader" />
        </div>
      </div>
    );
  }

  return (
    <div className="report-page" id="report-page">
      <div className="report-container">
        <div className="report-header">
          <h1>📝 Report a Road Issue</h1>
          <p>Help improve India's roads by reporting problems in your area.</p>
        </div>

        <form className="report-form" onSubmit={handleSubmit} id="report-form">
          {/* Name */}
          <div className="form-group">
            <label className="form-label">Your Name <span className="optional">(optional)</span></label>
            <input
              type="text"
              name="reportedBy"
              className="form-input"
              placeholder="Anonymous"
              value={form.reportedBy}
              onChange={handleChange}
              id="input-name"
            />
          </div>

          {/* Issue Type */}
          <div className="form-group">
            <label className="form-label">Issue Type *</label>
            <select
              name="type"
              className={`form-select ${errors.type ? 'input-error' : ''}`}
              value={form.type}
              onChange={handleChange}
              id="input-type"
            >
              <option value="">Select issue type...</option>
              {ISSUE_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            {errors.type && <span className="error-msg">{errors.type}</span>}
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea
              name="description"
              className={`form-textarea ${errors.description ? 'input-error' : ''}`}
              placeholder="Describe the road issue in detail..."
              rows="4"
              value={form.description}
              onChange={handleChange}
              id="input-description"
            />
            {errors.description && <span className="error-msg">{errors.description}</span>}
          </div>

          {/* Location Picker */}
          <div className="form-group">
            <label className="form-label">Location * <span className="hint">Click on the map to pin</span></label>
            <div className={`report-map-container ${errors.location ? 'map-error' : ''}`}>
              <MapContainer
                center={INDIA_CENTER}
                zoom={5}
                className="report-map"
                scrollWheelZoom={true}
              >
                <TileLayer
                  attribution='&copy; OpenStreetMap'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <MapClickHandler onLocationSelect={handleLocationSelect} />
                {pinPlaced && form.lat && form.lng && (
                  <Marker position={[form.lat, form.lng]} />
                )}
              </MapContainer>
            </div>
            {pinPlaced && (
              <div className="coords-display">
                📍 Lat: {form.lat}, Lng: {form.lng}
              </div>
            )}
            {errors.location && <span className="error-msg">{errors.location}</span>}
          </div>

          {/* State */}
          <div className="form-group">
            <label className="form-label">State *</label>
            <select
              name="state"
              className={`form-select ${errors.state ? 'input-error' : ''}`}
              value={form.state}
              onChange={handleChange}
              id="input-state"
            >
              <option value="">Select state...</option>
              {states.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            {errors.state && <span className="error-msg">{errors.state}</span>}
          </div>

          {/* District */}
          <div className="form-group">
            <label className="form-label">District *</label>
            <select
              name="district"
              className={`form-select ${errors.district ? 'input-error' : ''}`}
              value={form.district}
              onChange={handleChange}
              id="input-district"
              disabled={!form.state}
            >
              <option value="">{form.state ? 'Select district...' : 'Select state first...'}</option>
              {districts.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            {errors.district && <span className="error-msg">{errors.district}</span>}
          </div>

          {/* Photo */}
          <div className="form-group">
            <label className="form-label">Upload Photo <span className="optional">(optional, max 2MB)</span></label>
            <input
              type="file"
              accept="image/*"
              className="form-file"
              onChange={handlePhotoUpload}
              id="input-photo"
            />
            {form.photo && (
              <img src={form.photo} alt="Preview" className="photo-preview" />
            )}
          </div>

          {/* Submit */}
          <button type="submit" className="btn btn-primary btn-submit" id="submit-report">
            🚀 Submit Report
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReportPage;
