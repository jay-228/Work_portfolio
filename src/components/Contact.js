// components/Contact.js - Fixed Version with Formspree API
import React, { useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // Initialize Formspree form
  const [state, handleSubmitFormspree] = useForm("mwpgnnpk");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prepare form data for Formspree
    const formDataForSubmission = new FormData();
    formDataForSubmission.append('name', formData.name);
    formDataForSubmission.append('email', formData.email);
    formDataForSubmission.append('subject', formData.subject);
    formDataForSubmission.append('message', formData.message);

    // Submit to Formspree
    await handleSubmitFormspree(e);

    // Note: The form reset will be handled by Formspree's state
    // The success message will be shown based on state.succeeded
  };

  // Show success message when form is successfully submitted
  if (state.succeeded) {
    return (
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title scroll-animate">Get In Touch</h2>
          <p className="section-subtitle scroll-animate">
            Have a idea in mind? Let's work together to bring your ideas to life.
          </p>

          <div className="contact-container">
            <div className="contact-info-card scroll-animate">
              <h3 className="contact-info-title">Contact Information</h3>
              <p className="contact-info-text">
                Feel free to reach out to me for collaboration or just to say hello!
              </p>

              <div className="contact-details">
                <div className="contact-detail-item">
                  <div className="contact-icon">📧</div>
                  <div>
                    <h4>Email</h4>
                    <p>Prachir457@Gmail.Com</p>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <div className="contact-icon">📱</div>
                  <div>
                    <h4>Phone</h4>
                    <p>+91 63549 27735</p>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <div className="contact-icon">📍</div>
                  <div>
                    <h4>Location</h4>
                    <p>Surat, India</p>
                  </div>
                </div>
              </div>

              <div className="social-section">
                <h4>Follow Me</h4>
                <div className="social-icons">
                  <a href="#" className="social-link">📘</a>
                  <a href="#" className="social-link">🐦</a>
                  <a href="#" className="social-link">📸</a>
                  <a href="#" className="social-link">💼</a>
                  <a href="#" className="social-link">🎨</a>
                </div>
              </div>
            </div>

            <div className="contact-form-card scroll-animate">
              <div className="success-message">
                <div className="success-icon">✅</div>
                <h4>Message Sent Successfully!</h4>
                <p>Thank you for your message. I'll contact you shortly. Thank you!</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title scroll-animate">Get In Touch</h2>
        <p className="section-subtitle scroll-animate">
          Have a idea in mind? Let's work together to bring your ideas to life.
        </p>

        <div className="contact-container">
          <div className="contact-info-card scroll-animate">
            <h3 className="contact-info-title">Contact Information</h3>
            <p className="contact-info-text">
              Feel free to reach out to me for collaboration or just to say hello!
            </p>

            <div className="contact-details">
              <div className="contact-detail-item">
                <div className="contact-icon">📧</div>
                <div>
                  <h4>Email</h4>
                  <p>Prachir457@Gmail.Com</p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon">📱</div>
                <div>
                  <h4>Phone</h4>
                  <p>+91 63549 27735</p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon">📍</div>
                <div>
                  <h4>Location</h4>
                  <p>Surat, India</p>
                </div>
              </div>
            </div>

            <div className="social-section">
              <h4>Follow Me</h4>
              <div className="social-icons">
                <a href="#" className="social-link">📘</a>
                <a href="#" className="social-link">🐦</a>
                <a href="#" className="social-link">📸</a>
                <a href="#" className="social-link">💼</a>
                <a href="#" className="social-link">🎨</a>
              </div>
            </div>
          </div>

          <div className="contact-form-card scroll-animate">
            <h3 className="form-title">Send Me a Message</h3>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    disabled={state.submitting}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Your Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                    disabled={state.submitting}
                  />
                  <ValidationError
                    prefix="Email"
                    field="email"
                    errors={state.errors}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  disabled={state.submitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Enter your message"
                  disabled={state.submitting}
                ></textarea>
                <ValidationError
                  prefix="Message"
                  field="message"
                  errors={state.errors}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary submit-btn"
                disabled={state.submitting}
              >
                {state.submitting ? 'Sending...' : 'Send Message'}
              </button>

              {state.errors && state.errors.length > 0 && (
                <div className="error-message">
                  Please check the form for errors
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;