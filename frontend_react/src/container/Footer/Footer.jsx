import React, { useState } from 'react';

import { images } from '../../constants';
import { AppWrap, MotionWrap } from '../../wrapper';
import './Footer.scss';

const EMAIL = 'emedattitus24@gmail.com';

const Footer = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '', website: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed

  const { name, email, message, website } = formData;
  const sending = status === 'sending';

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

      <h5 className='describe'>(Click on link below to message directly on mail or make a direct phone call)</h5>

      <div className="app__footer-cards">
        <div className="app__footer-card ">
          <img src={images.email} alt="email"/>
          <a href="mailto:emedattitus24@gmail.com" className="p-text">emedattitus24@gmail.com</a>
        </div>
        <div className="app__footer-card">
          <img src={images.mobile} alt="phone" style={{width: 24}}/>
          <a href="tel:(+234) 706 905 6828" className="p-text"> (+234) 706 905 6828 </a>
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
          <input className="app__footer-trap" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={handleChangeInput} />
          <button type="submit" className="p-text" disabled={sending}>{sending ? 'Sending...' : 'Send Message'}</button>
          {status === 'failed' && (
            <p className="app__footer-error p-text" role="alert">
              Your message didn't go through. Please try again, or <a href={mailto}>send it by email</a>.
            </p>
          )}
        </form>
      ) : (
        <div role="status">
          <h3 className="head-text">
            Thank you for getting in touch!
          </h3>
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