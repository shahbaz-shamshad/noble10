
import React from 'react';

function ContactCard({ icon, title, content, link, isEmail = false, isMap = false }) {
  return (
    <div className="contact-card">
      <div className="contact-card-icon">
        {icon}
      </div>
      <h3 className="contact-card-title">{title}</h3>
      {isEmail ? (
        <a href={`mailto:${link}`} className="contact-card-link">
          {content}
        </a>
      ) : isMap ? (
        <a 
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(content)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card-link"
        >
          {content}
        </a>
      ) : (
        <p className="contact-card-info">{content}</p>
      )}
    </div>
  );
}

export default ContactCard;