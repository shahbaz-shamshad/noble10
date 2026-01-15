

import React from 'react';

function AiDevelopmentCard({ title, description, bullets }) {
 
  const firstRow = bullets.slice(0, 2);
  const secondRow = bullets.slice(2, 4);

  return (
    <div className="ai-development-card">
      <h3 className="ai-card-title">{title}</h3>
      <p className="ai-card-description">{description}</p>

      <div className="ai-bullets-grid">
        
        <div className="ai-bullets-row">
          {firstRow.map((bullet, index) => (
            <div key={index} className="ai-bullet-item">
              <span className="ai-bullet-check">✓</span>
              <span>{bullet}</span>
            </div>
          ))}
        </div>

        
        <div className="ai-bullets-row">
          {secondRow.map((bullet, index) => (
            <div key={index} className="ai-bullet-item">
              <span className="ai-bullet-check">✓</span>
              <span>{bullet}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AiDevelopmentCard;