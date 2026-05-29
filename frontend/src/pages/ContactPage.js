import React, { useState } from 'react';

const API_URL = 'http://localhost:5000/api';

function validate(fields) {
  const errors = {};
  if (!fields.name || fields.name.trim().length < 2)
    errors.name = 'Name must be at least 2 characters.';
  if (!fields.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()))
    errors.email = 'Enter a valid email address.';
  if (!fields.message || fields.message.trim().length < 10)
    errors.message = 'Message must be at least 10 characters.';
  return errors;
}

export default function ContactPage() {
  const [fields, setFields] = useState({ name: '', email: '', message: '' });
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState('');

  const errors = validate(fields);

  const handleChange = (e) => {
    setFields({ ...fields, [e.target.name]: e.target.value });
  };

  const handleBlur = (e) => {
    setTouched({ ...touched, [e.target.name]: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(errors).length > 0) return;

    setLoading(true);
    setServerError('');

    try {
      const res = await fetch(`${API_URL}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitted(true);
      } else {
        setServerError(data.error || 'Something went wrong.');
      }
    } catch {
      setServerError('Could not connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setFields({ name: '', email: '', message: '' });
    setTouched({});
    setSubmitted(false);
    setServerError('');
  };

  const inputClass = (field) => {
    const base = 'w-full px-4 py-3 rounded-xl border text-gray-900 text-sm bg-rose-50 outline-none transition-all duration-200 focus:bg-white font-sans';
    if (touched[field] && errors[field]) return `${base} border-red-400 focus:ring-2 focus:ring-red-200`;
    if (touched[field] && !errors[field]) return `${base} border-green-400 focus:ring-2 focus:ring-green-100`;
    return `${base} border-rose-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-100`;
  };

  if (submitted) {
    return (
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="bg-white rounded-3xl shadow-lg border border-rose-100 p-10 max-w-md w-full text-center animate-fade-up">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center text-4xl mx-auto mb-6">
            ✓
          </div>
          <h2 className="font-serif text-3xl text-gray-900 mb-3">Form Submitted Successfully</h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-8">
            Thank you for reaching out! The She Can Foundation team will get back to you soon.
          </p>
          <button
            onClick={reset}
            className="px-6 py-2.5 rounded-full border border-rose-200 text-rose-500 text-sm font-medium hover:bg-rose-50 transition-colors"
          >
            Send another message
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 flex flex-col items-center px-4 py-12">
      {/* Hero */}
      <div className="text-center mb-10 max-w-lg">
        <span className="inline-flex items-center gap-1.5 bg-rose-100 text-rose-600 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
          💌 Get in Touch
        </span>
        <h1 className="font-serif text-5xl text-gray-900 leading-tight mb-4">
          We'd love to <em className="text-rose-500 not-italic">hear from you</em>
        </h1>
        <p className="text-gray-500 text-base leading-relaxed">
          Have a question, idea, or just want to say hello? Fill in the form and our team will get back to you shortly.
        </p>
      </div>

      {/* Card */}
      <div className="bg-white rounded-3xl shadow-xl border border-rose-100 w-full max-w-lg p-8 relative overflow-hidden">
        {/* Top accent bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-400 via-pink-300 to-rose-600 rounded-t-3xl" />

        <form onSubmit={handleSubmit} noValidate className="space-y-5 pt-2">
          {/* Name */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={fields.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. Priya Sharma"
              className={inputClass('name')}
            />
            {touched.name && errors.name && (
              <p className="text-red-500 text-xs mt-1.5">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Email Address <span className="text-rose-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={fields.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="you@example.com"
              className={inputClass('email')}
            />
            {touched.email && errors.email && (
              <p className="text-red-500 text-xs mt-1.5">{errors.email}</p>
            )}
          </div>

          {/* Message */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Your Message <span className="text-rose-500">*</span>
            </label>
            <textarea
              name="message"
              value={fields.message}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Tell us what's on your mind…"
              rows={5}
              className={`${inputClass('message')} resize-none`}
            />
            {touched.message && errors.message && (
              <p className="text-red-500 text-xs mt-1.5">{errors.message}</p>
            )}
          </div>

          {serverError && (
            <p className="text-red-500 text-sm text-center">{serverError}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-rose-500 hover:bg-rose-600 disabled:opacity-60 text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
                Sending…
              </>
            ) : 'Send Message ✦'}
          </button>
        </form>
      </div>
    </main>
  );
}
