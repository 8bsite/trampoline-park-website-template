'use client';

import { useState, type FormEvent } from 'react';

const ERROR = 'Please fill in your name, a valid email and a date.';
const SENT = "Thanks! We've got your request and will email you within the hour.";
const SESSIONS = ['Open Jump', 'Little Hops', 'After School', 'Rebound', 'Glow Night', 'Birthday party'];

/**
 * The booking request form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive requests, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setStatus(ERROR);
      form.querySelector<HTMLElement>(':invalid')?.focus();
      return;
    }
    setStatus(SENT);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="m-surface ct__form" action="#" method="post" noValidate onSubmit={submit}>
      <h3 className="m-text-4">Ask for a slot</h3>
      <p className="m-text">Tell us when and how many; we'll email back within the hour to confirm.</p>
      <div className="ct__fields">
        <label className="ct__field">
          <span className="m-text-6">Your name</span>
          <input className="m-field" name="name" autoComplete="name" required />
        </label>
        {" "}
        <label className="ct__field">
          <span className="m-text-6">Email</span>
          <input className="m-field" type="email" name="email" autoComplete="email" required />
        </label>
        {" "}
        <label className="ct__field">
          <span className="m-text-6">Date</span>
          <input className="m-field" type="date" name="date" required />
        </label>
        {" "}
        <label className="ct__field">
          <span className="m-text-6">Jumpers</span>
          <input className="m-field" type="number" name="jumpers" min="1" max="40" defaultValue="2" required />
        </label>
        {" "}
        <label className="ct__field ct__field--wide">
          <span className="m-text-6">Session</span>
          {" "}
          <select className="m-field" name="session">
            {" "}
            {SESSIONS.map(name => (
              <option key={name}>{name}</option>
            ))}
            {" "}
          </select>
          {" "}
        </label>
      </div>
      {" "}
      <button className="m-btn ct__send" type="submit">
        <span className="m-btn__label">Send request</span>
      </button>
      {" "}
      <p className="m-text-6 ct__status" role="status" aria-live="polite" data-error={ERROR} data-sent={SENT}>{status}</p>
    </form>
  );
}
