import React, { useEffect, useState } from 'react';

export function EnquiryModal({ open, initialContext = null, onClose }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    interest: 'Custom Furniture',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open && initialContext) {
      setForm((prev) => ({
        ...prev,
        interest: initialContext.interest || prev.interest,
        message: initialContext.note || prev.message,
      }));
      setSubmitted(false);
      setError('');
    }
  }, [open, initialContext]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      className={`enq-ov ${open ? 'is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      aria-label="Havora Studio Enquiry"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="enq-panel">
        <div className="enq-head">
          <div>
            <span className="enq-eyebrow">Havora Studio</span>
            <h2 className="enq-title">Enquire or Preorder</h2>
          </div>
          <button
            type="button"
            className="nav-ov-close"
            aria-label="Close enquiry"
            onClick={handleResetAndClose}
          >
            <svg viewBox="0 0 32 32" fill="none">
              <line x1="3" y1="3" x2="29" y2="29" stroke="#21170F" strokeWidth="1.8" />
              <line x1="29" y1="3" x2="3" y2="29" stroke="#21170F" strokeWidth="1.8" />
            </svg>
          </button>
        </div>

        {submitted ? (
          <div className="enq-success">
            <p className="enq-success-title">Enquiry received.</p>
            <p className="enq-success-copy">
              Thank you, {form.name}. Our studio will follow up regarding{' '}
              <strong>{form.interest}</strong> at {form.email}.
            </p>
            <button type="button" className="enq-submit" onClick={handleResetAndClose}>
              Done
            </button>
          </div>
        ) : (
          <form className="enq-form" onSubmit={handleSubmit} noValidate>
            <label className="enq-field">
              <span>Name</span>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your full name"
                required
              />
            </label>
            <label className="enq-field">
              <span>Email</span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                required
              />
            </label>
            <label className="enq-field">
              <span>Interest</span>
              <select
                value={form.interest}
                onChange={(e) => setForm({ ...form, interest: e.target.value })}
              >
                <option value="Custom Furniture">Custom Furniture</option>
                <option value="Residential Interior Design">Residential Interior Design</option>
                <option value="Commercial Interior Design">Commercial Interior Design</option>
                <option value="Pendant Lamp Preorder ($249)">Pendant Lamp Preorder ($249)</option>
              </select>
            </label>
            <label className="enq-field">
              <span>Project Notes</span>
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Room dimensions, furniture pieces, or timeline (optional)"
              />
            </label>
            {error && <p className="enq-error">{error}</p>}
            <button type="submit" className="enq-submit">
              Send Enquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
