import React, { useEffect, useId, useState } from 'react';
import { Apple, ArrowRight, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import AndroidIcon from './AndroidIcon';
import { DEVICES } from '../config';
import {
  detectDevice,
  isValidEmail,
  storeSignup,
  submitWaitlist
} from '../lib/waitlist';

const DEVICE_ICONS = {
  iOS: Apple,
  Android: AndroidIcon
};

/**
 * Email + platform capture. `signup` and `onJoined` are owned by the page so
 * that every instance of this form switches to the confirmed state together.
 */
export default function WaitlistForm({ signup, onJoined, emailInputId, autoFocusEmail = false }) {
  const generatedId = useId();
  const emailId = emailInputId || `email-${generatedId}`;
  const errorId = `error-${generatedId}`;
  const deviceGroupId = `device-${generatedId}`;

  const [email, setEmail] = useState('');
  const [device, setDevice] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | submitting | error
  const [error, setError] = useState('');
  const [honeypot, setHoneypot] = useState('');

  // Preselect the platform the visitor is browsing from; they can override it.
  useEffect(() => {
    setDevice(detectDevice());
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'submitting') return;

    // A bot that fills the hidden field gets a success screen and nothing else.
    if (honeypot) {
      onJoined({ email, device: device || DEVICES[0] });
      return;
    }

    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      setStatus('error');
      document.getElementById(emailId)?.focus();
      return;
    }

    if (!device) {
      setError('Let us know which device you use so we can invite you first.');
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
      setError('Something went wrong on our end. Please try again in a moment.');
    }
  };

  if (signup) {
    return (
      <div
        className="glass rounded-3xl p-8 text-center shadow-brand-lg"
        role="status"
        aria-live="polite"
      >
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/15 ring-1 ring-brand/40">
          <CheckCircle2 className="h-7 w-7 text-brand" />
        </div>
        <h3 className="font-display text-2xl font-semibold text-white">You&rsquo;re on the list</h3>
        <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-white/60">
          We&rsquo;ll email{' '}
          <span className="font-medium text-white/90">{signup.email}</span> as soon as the{' '}
          {signup.device} beta opens up. Thanks for backing us early.
        </p>
      </div>
    );
  }

  const isSubmitting = status === 'submitting';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass rounded-3xl p-5 shadow-brand-lg sm:p-6"
    >
      {/* Email */}
      <label htmlFor={emailId} className="mb-1.5 block text-left text-sm font-medium text-white/70">
        Email address
      </label>
      <input
        id={emailId}
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        autoFocus={autoFocusEmail}
        placeholder="you@example.com"
        value={email}
        disabled={isSubmitting}
        aria-invalid={status === 'error' && !isValidEmail(email)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => {
          setEmail(event.target.value);
          if (status === 'error') {
            setStatus('idle');
            setError('');
          }
        }}
        className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-white placeholder:text-white/35 transition-colors duration-200 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40 disabled:opacity-60"
      />

      {/* Honeypot — hidden from people, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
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

      {/* Device */}
      <fieldset className="mt-4" disabled={isSubmitting}>
        <legend className="mb-1.5 text-left text-sm font-medium text-white/70">
          Which device do you use?
        </legend>
        <div className="grid grid-cols-2 gap-3">
          {DEVICES.map((option) => {
            const Icon = DEVICE_ICONS[option];
            return (
              <label key={option} className="cursor-pointer">
                <input
                  type="radio"
                  name={deviceGroupId}
                  value={option}
                  checked={device === option}
                  onChange={() => {
                    setDevice(option);
                    if (status === 'error') {
                      setStatus('idle');
                      setError('');
                    }
                  }}
                  className="peer sr-only"
                />
                <span className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-[15px] font-medium text-white/70 transition-all duration-200 hover:border-white/30 hover:text-white peer-checked:border-brand peer-checked:bg-brand peer-checked:text-black peer-focus-visible:ring-2 peer-focus-visible:ring-brand/60 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-black">
                  <Icon className="h-[18px] w-[18px]" />
                  {option}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-4 flex items-start gap-2 text-left text-sm text-red-400"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-base font-semibold text-black transition-all duration-200 hover:bg-brand-dark hover:shadow-brand-lg disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Adding you&hellip;
          </>
        ) : (
          <>
            Join the waitlist
            <ArrowRight className="h-5 w-5" />
          </>
        )}
      </button>

      <p className="mt-3 text-center text-[13px] leading-relaxed text-white/45">
        One email when your invite is ready.
      </p>
    </form>
  );
}
