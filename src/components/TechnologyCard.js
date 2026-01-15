

import React from 'react';

function TechnologyCard({ image, name }) {
  return (
    <div className="technology-card">
      <img src={image} alt={name} className="technology-image" />
      <h4 className="technology-name">{name}</h4>
    </div>
  );
}

export default TechnologyCard;