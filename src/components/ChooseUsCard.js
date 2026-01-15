

import React from 'react';

function ChooseUsCard({ title, description }) {
  return (
    <div className="choose-us-card">
      <h3 className="choose-us-card-title">{title}</h3>
      <p className="choose-us-card-description">{description}</p>
    </div>
  );
}

export default ChooseUsCard;