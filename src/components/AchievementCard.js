

import React from 'react';

function AchievementCard({ title, description }) {
  return (
    <div className="achievement-card">
      <h3 className="achievement-card-title">{title}</h3>
      <p className="achievement-card-description">{description}</p>
    </div>
  );
}

export default AchievementCard;