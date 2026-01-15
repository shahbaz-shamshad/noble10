

import React from 'react';

function SendMessageSection() {
    return (
        <section className="send-message-section">
            <div className="container">

                <div className="form-card">
                    <h2 className="send-message-heading">Send Us a Message</h2>
                    <form className="send-message-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="name" className="form-label">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    className="form-input"
                                    placeholder="Your Name"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email" className="form-label">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    className="form-input"
                                    placeholder="your@email.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="message" className="form-label">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                className="form-textarea"
                                rows="6"
                                placeholder="Write your message here..."
                                required
                            ></textarea>
                        </div>

                        <div className="recaptcha-container">
                            <div className="recaptcha-placeholder">
                                reCAPTCHA
                            </div>
                        </div>

                        <button type="submit" className="send-message-button">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}

export default SendMessageSection;