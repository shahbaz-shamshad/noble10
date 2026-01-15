
import React from 'react';

function ExpertiseCard({ logo, title, description, bullets }) {
  return (
    <div className="expertise-card">
      <div className="expertise-card-header">
        <img src={logo} alt={`${title} logo`} className="expertise-card-logo" />
        
      </div>
      <h3 className="expertise-card-title">{title}</h3>
      <p className="expertise-card-description">{description}</p>
      <ul className="expertise-card-bullets">
        {bullets.map((bullet, index) => (
          <li key={index}>{bullet}</li>
        ))}
      </ul>
    </div>
  );
}

export default ExpertiseCard;