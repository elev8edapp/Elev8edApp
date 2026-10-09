import React, { useEffect, useId, useState } from 'react';
import { DEVICES } from '../config';
import {
  detectDevice,
  isValidEmail,
  storeSignup,
  submitWaitlist
} from '../lib/waitlist';

/** The Google Form keeps the values in DEVICES; people see the phone's name. */
const DEVICE_NAME = {
  iOS: 'iPhone',
  Android: 'Android'
};

/**
 * Email + phone capture. `signup` and `onJoined` are owned by the page so
 * that every instance of this form switches to the confirmed state together.
 */
export default function WaitlistForm({ signup, onJoined, emailInputId }) {
  const generatedId = useId();
  const emailId = emailInputId || `email-${generatedId}`;
  const errorId = `error-${generatedId}`;
  const deviceGroupId = `device-${generatedId}`;

  const [email, setEmail] = useState('');
  const [device, setDevice] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | submitting | error
  const [error, setError] = useState('');
  const [honeypot, setHoneypot] = useState('');

  // Preselect the phone the visitor is browsing from; they can change it.
  useEffect(() => {
    setDevice(detectDevice());
  }, []);

  const clearError = () => {
    if (status === 'error') {
      setStatus('idle');
      setError('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'submitting') return;

    // A bot that fills the hidden field gets a success screen and nothing else.
    if (honeypot) {
      onJoined({ email, device: device || DEVICES[0] });
      return;
    }

    if (!isValidEmail(email)) {
      setError('Check your email address.');
      setStatus('error');
      document.getElementById(emailId)?.focus();
      return;
    }

    if (!device) {
      setError('Pick your phone so we invite you to the right beta.');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setError('');

    try {
      await submitWaitlist({ email, device });
      const saved = { email: email.trim(), device };
      storeSignup(saved);
      onJoined(saved);
    } catch {
      setStatus('error');
      setError('Something went wrong on our end. Try again in a moment.');
    }
  };

  if (signup) {
    return (
      <div className="joined" role="status" aria-live="polite">
        <span className="tick lg" aria-hidden="true" />
        <div>
          <p className="joined-t">You&rsquo;re on the list</p>
          <p className="joined-b">
            We&rsquo;ll email <b>{signup.email}</b> when the{' '}
            {DEVICE_NAME[signup.device] || signup.device} beta opens.
          </p>
        </div>
      </div>
    );
  }

  const isSubmitting = status === 'submitting';
  const emailInvalid = status === 'error' && !isValidEmail(email);

  return (
    <form className="waitlist" onSubmit={handleSubmit} noValidate>
      <div className="field-row">
        <label htmlFor={emailId} className="sr">
          Email
        </label>
        <input
          id={emailId}
          className="input"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Your email"
          value={email}
          disabled={isSubmitting}
          aria-invalid={emailInvalid}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => {
            setEmail(event.target.value);
            clearError();
          }}
        />
        <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Joining…' : 'Join the waitlist'}
        </button>
      </div>

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div aria-hidden="true" className="honeypot">
        <label htmlFor={`company-${generatedId}`}>Company</label>
        <input
          id={`company-${generatedId}`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <fieldset className="device" disabled={isSubmitting}>
        <legend className="device-label">Your phone</legend>
        {DEVICES.map((option) => (
          <label key={option}>
            <input
              className="sr"
              type="radio"
              name={deviceGroupId}
              value={option}
              checked={device === option}
              onChange={() => {
                setDevice(option);
                clearError();
              }}
            />
            <span className="chip">{DEVICE_NAME[option] || option}</span>
          </label>
        ))}
      </fieldset>

      {error && (
        <p id={errorId} role="alert" className="form-msg">
          {error}
        </p>
      )}
    </form>
  );
}
