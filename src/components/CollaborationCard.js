

import React from 'react';

function CollaborationCard({ children, isSmall }) {
  return (
    <div className={`collaboration-card ${isSmall ? 'collaboration-card--small' : ''}`}>
      {children}
    </div>
  );
}

export default CollaborationCard;