import React, { useEffect, useState } from 'react';
import './Gain.css';

const Gain = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetching random users
    fetch('https://randomuser.me/api/?results=6')
      .then((res) => res.json())
      .then((data) => {
        setTestimonials(data.results);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch users, using fallbacks", err);
        setLoading(false);
      });
  }, []);

  // Static fallback data in case API fails
  const fallbackUsers = [
    { name: { first: 'Mitchell', last: 'Starc' }, picture: { medium: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop' } },
    { name: { first: 'Pat', last: 'Cummins' }, picture: { medium: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop' } },
    { name: { first: 'Josh', last: 'Hazlewood' }, picture: { medium: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop' } },
    { name: { first: 'Stuart', last: 'Broad' }, picture: { medium: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop' } },
    { name: { first: 'James', last: 'Anderson' }, picture: { medium: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop' } },
    { name: { first: 'Chris', last: 'Woakes' }, picture: { medium: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=150&h=150&fit=crop' } },
  ];

  const displayUsers = testimonials.length > 0 ? testimonials : fallbackUsers;

  return (
    <div className="gain-container">
      {/* Reporting Section (Same as before) */}
      <section className="reporting-section">
        <div className="reporting-visual">
          <div className="profile-analytics-card">
            <div className="card-top"></div>
            <div className="profile-info">
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop" alt="User" />
              <h4>David Warner</h4>
              <p>david@gmail.com</p>
            </div>
            <div className="stats-row">
              <div className="stat-item">
                <div className="stat-icon blue"><i className="fa-solid fa-phone"></i></div>
                <span className="count">120</span>
                <span className="label">Missed calls</span>
              </div>
              <div className="stat-item">
                <div className="stat-icon yellow"><i className="fa-solid fa-microphone"></i></div>
                <span className="count">172</span>
                <span className="label">Voice sent</span>
              </div>
              <div className="stat-item">
                <div className="stat-icon green"><i className="fa-solid fa-comment-dots"></i></div>
                <span className="count">532</span>
                <span className="label">Messages sent</span>
              </div>
            </div>
          </div>
        </div>

        <div className="reporting-content">
          <h2>Gain perspective on sales progress Reporting & Analysis</h2>
          <p>
            Aircalling's analytics help sales managers make more data-driven decisions. 
            You can track individual productivity and numbers of meetings.
          </p>
          <button className="learn-more-btn">Learn More</button>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="testimonials-header">
          <h2>What users say about aircalling</h2>
          <p>All the users reviews we display here so you can see and read</p>
        </div>

        {loading ? (
          <div className="loading-spinner">Loading reviews...</div>
        ) : (
          <div className="testimonials-grid">
            {displayUsers.map((user, index) => (
              <div key={index} className="testimonial-card">
                <i className="fa-solid fa-quote-left quote-mark"></i>
                <p className="review-text">
                  "This software has become a major asset on a daily basis in the organization of my telephone appointments."
                </p>
                <div className="user-meta">
                  <img 
                    src={user.picture.medium} 
                    alt={user.name.first} 
                    className="user-img" 
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/150' }}
                  />
                  <div className="user-details">
                    <h5>{`${user.name.first} ${user.name.last}`}</h5>
                    <span>Verified User</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Gain;