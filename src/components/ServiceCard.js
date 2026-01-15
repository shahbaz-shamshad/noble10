

import React from 'react';

function ServiceCard({ title, description, icon }) {
  return (
    <div className="service-card">
      <div className="card-logo">
        <div className="logo-placeholder">{icon}</div>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default ServiceCard;