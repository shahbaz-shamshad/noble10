


import React from 'react';
import ContactCard from '../components/ContactCard';

function ContactSection() {
  return (
    <>

      <section className="full-width contact-section">
        <div className="container text-center">
          <h1>Contact Us</h1>
          <p>Let's discuss how we can help transform your ideas into reality</p>
        </div>
      </section>


      <section className="full-width contact-cards-section">
        <div className="container">
          <div className="contact-cards-grid">

            <ContactCard
              icon={<span className="icon-email">✉️</span>}
              title="Email Us"
              content="info@nobel10.com"
              link="info@nobel10.com"
              isEmail={true}
            />


            <ContactCard
              icon={<span className="icon-location">📍</span>}
              title="Location"
              content="Lahore, Pakistan"
              isMap={true}
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default ContactSection;