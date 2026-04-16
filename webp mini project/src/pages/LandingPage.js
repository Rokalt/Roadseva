/**
 * LandingPage.js
 * Hero section, stats bar, and CTA buttons.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { useIssues } from '../context/IssueContext';
import Footer from '../components/Footer';

const LandingPage = () => {
  const { stats } = useIssues();

  return (
    <div className="landing-page" id="landing-page">
      {/* Hero Section */}
      <section className="hero" id="hero-section">
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 className="hero-title">
            Report Road Issues.<br />
            <span className="hero-highlight">Track Government Action.</span>
          </h1>
          <p className="hero-subtitle">
            RoadSeva empowers citizens of Rajasthan to report road problems and
            track real-time progress of government repairs — transparently.
          </p>
          <div className="hero-buttons">
            <Link to="/map" className="btn btn-primary btn-lg" id="hero-view-map">
              🗺️ View Map
            </Link>
            <Link to="/report" className="btn btn-secondary btn-lg" id="hero-report">
              📝 Report an Issue
            </Link>
          </div>
        </div>
        <div className="hero-decoration">
          <div className="hero-circle c1" />
          <div className="hero-circle c2" />
          <div className="hero-circle c3" />
        </div>
      </section>

      {/* Stats Bar */}
      <section className="stats-bar" id="stats-bar">
        <div className="stats-container">
          <div className="stat-card">
            <span className="stat-number">{stats.total}</span>
            <span className="stat-label">Total Issues</span>
            <div className="stat-icon">📊</div>
          </div>
          <div className="stat-card stat-resolved">
            <span className="stat-number">{stats.resolved}</span>
            <span className="stat-label">Resolved</span>
            <div className="stat-icon">✅</div>
          </div>
          <div className="stat-card stat-review">
            <span className="stat-number">{stats.underReview + stats.workAllocated}</span>
            <span className="stat-label">In Progress</span>
            <div className="stat-icon">🔧</div>
          </div>
          <div className="stat-card stat-pending">
            <span className="stat-number">{stats.notSeen}</span>
            <span className="stat-label">Not Seen Yet</span>
            <div className="stat-icon">🔴</div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works" id="how-it-works">
        <div className="section-container">
          <h2 className="section-heading">How RoadSeva Works</h2>
          <div className="rajasthani-divider" />
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <div className="step-icon">📍</div>
              <h3>Report</h3>
              <p>Pin the location on the map and describe the road issue</p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <div className="step-icon">👀</div>
              <h3>Track</h3>
              <p>Watch real-time status updates as the government responds</p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <div className="step-icon">🔧</div>
              <h3>Resolve</h3>
              <p>See the issue turn green when repairs are complete</p>
            </div>
          </div>
        </div>
      </section>

      {/* Issue Type Showcase */}
      <section className="issue-types-section" id="issue-types">
        <div className="section-container">
          <h2 className="section-heading">Report Any Road Problem</h2>
          <div className="rajasthani-divider" />
          <div className="issue-type-grid">
            {[
              { icon: '🕳️', name: 'Potholes', desc: 'Dangerous road craters' },
              { icon: '🚧', name: 'Damaged Roads', desc: 'Broken or eroded surfaces' },
              { icon: '🌊', name: 'Waterlogging', desc: 'Flooded road sections' },
              { icon: '🚫', name: 'Broken Dividers', desc: 'Damaged road barriers' },
              { icon: '⚠️', name: 'Missing Signage', desc: 'No warning/speed signs' },
              { icon: '📋', name: 'Other Issues', desc: 'Any road-related problem' },
            ].map((t) => (
              <div className="issue-type-card" key={t.name}>
                <span className="issue-type-icon">{t.icon}</span>
                <h4>{t.name}</h4>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
