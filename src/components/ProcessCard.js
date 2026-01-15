

import React from 'react';

function ProcessCard({ image, title, description }) {
  return (
    <div className="process-card">
      <img src={image} alt={title} className="process-card-image" />
      <h3 className="process-card-title">{title}</h3>
      <p className="process-card-description">{description}</p>
    </div>
  );
}

export default ProcessCard;