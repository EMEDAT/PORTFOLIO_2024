import React, { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

import { images } from '../../constants';
import { AppWrap, MotionWrap } from '../../wrapper';
import './Footer.scss';

const EMAIL = 'emedattitus24@gmail.com';

const Footer = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed

  const { name, email, message } = formData;
  const sending = status === 'sending';
  const firstName = name.trim().split(/\s+/)[0];

  const handleChangeInput = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setStatus('sending');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  // If sending fails, visitors can still send the message they typed by email.
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(`Message from ${name}`)}&body=${encodeURIComponent(message)}`;

  return (
    <>
      <h2 className="head-text">Take a coffee & chat with me</h2>

      <h5 className='describe'>(Click a link below to email me or message me on WhatsApp)</h5>

      <div className="app__footer-cards">
        <div className="app__footer-card ">
          <img src={images.email} alt="email"/>
          <a href="mailto:emedattitus24@gmail.com" className="p-text">emedattitus24@gmail.com</a>
        </div>
        <div className="app__footer-card">
          <FaWhatsapp className="app__footer-whatsapp" aria-hidden="true" />
          <a href="https://wa.me/2347069056828" target="_blank" rel="noreferrer" aria-label="Message me on WhatsApp, (+234) 706 905 6828" className="p-text">(+234) 706 905 6828</a>
        </div>
      </div>
      {status !== 'sent' ? (
        <form className="app__footer-form app__flex" onSubmit={handleSubmit}>
          <div className="app__flex">
            <input className="p-text" type="text" placeholder="Your Name" aria-label="Your name" name="name" autoComplete="name" maxLength={100} required value={name} onChange={handleChangeInput} />
          </div>
          <div className="app__flex">
            <input className="p-text" type="email" placeholder="Your Email" aria-label="Your email" name="email" autoComplete="email" maxLength={200} required value={email} onChange={handleChangeInput} />
          </div>
          <div>
            <textarea
              className="p-text"
              placeholder="Your Message"
              aria-label="Your message"
              value={message}
              name="message"
              maxLength={5000}
              required
              onChange={handleChangeInput}
            />
          </div>
          <button type="submit" className="p-text" disabled={sending}>{sending ? 'Sending...' : 'Send Message'}</button>
          {status === 'failed' && (
            <p className="app__footer-error p-text" role="alert">
              Your message didn't go through. Please try again, or <a href={mailto}>send it by email</a>.
            </p>
          )}
        </form>
      ) : (
        <div className="app__footer-sent" role="status">
          <h3 className="head-text">Thanks, {firstName}!</h3>
          <p>Expect a reply within 48 hours.</p>
        </div>
      )}
    </>
  );
};

export default AppWrap(
  MotionWrap(Footer, 'app__footer'),
  'contact',
  'app__primarybg',
);