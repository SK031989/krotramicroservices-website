import { useState } from 'react';
import coupleImage from '../../assets/hero/wedding-loan-photo.jpg';
import supportImage from '../../assets/home/support-woman.png';
import '../../styles/apply-loan-page.css';

const initialValues = { name: '', mobile: '', email: '', purpose: '', amount: '', message: '', terms: false };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Full name is required.';
  if (!/^\d{10}$/.test(values.mobile.replace(/\s+/g, ''))) errors.mobile = 'Enter a valid 10-digit mobile number.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = 'Enter a valid email address.';
  if (!values.purpose) errors.purpose = 'Select a loan purpose.';
  if (values.amount && (!Number.isFinite(Number(values.amount)) || Number(values.amount) < 1)) errors.amount = 'Enter an amount greater than zero.';
  if (!values.terms) errors.terms = 'Please accept the Terms & Conditions and Privacy Policy.';
  return errors;
}

export default function ApplyLoanPage() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '', reference: '' });

  function updateField(event) {
    const { name, value, type, checked } = event.target;
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    if (status.state === 'error') setStatus({ state: 'idle', message: '', reference: '' });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const apiBase = (import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV
      ? 'http://localhost:8000/api/v1'
      : 'https://api.krotramicroservices.com/api/v1')).replace(/\/$/, '');
    setStatus({ state: 'sending', message: '', reference: '' });

    try {
      const response = await fetch(`${apiBase}/contact/enquiries`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: `+91${values.mobile.replace(/\s+/g, '')}`,
          topic: 'loan_information',
          message: values.message.trim() || `Loan enquiry for ${values.purpose}.`,
          loan_product: values.purpose,
          requested_amount: values.amount ? Number(values.amount) : null,
          consent: values.terms,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        const firstError = Object.values(result.errors || {}).flat()[0];
        throw new Error(firstError || result.message || 'We could not submit your loan enquiry. Please try again.');
      }

      form.reset();
      setValues(initialValues);
      setErrors({});
      setStatus({
        state: 'sent',
        message: 'Your loan enquiry has been sent to our team for review.',
        reference: result.data?.reference || '',
      });
    } catch (error) {
      setStatus({
        state: 'error',
        message: error.message || 'We could not reach the application service. Please try again.',
        reference: '',
      });
    }
  }

  return (
    <main className="apply-loan-page">
      <section className="apply-loan-hero" aria-labelledby="apply-loan-title">
        <div className="apply-loan-container apply-loan-hero-inner">
          <div className="apply-loan-hero-copy"><span className="apply-loan-pill">Loan Enquiry</span><h1 id="apply-loan-title">Loan Enquiry</h1><h2>Let’s Plan a Better <span>Financial Future</span></h2><p>Fill in the form below and our team will get back to you with the best loan solution.</p><div className="apply-loan-points"><span><i className="bi bi-check-circle-fill" /> Quick Response</span><span><i className="bi bi-check-circle-fill" /> Secure &amp; Confidential</span><span><i className="bi bi-check-circle-fill" /> Hassle-Free Process</span></div></div>
          <div className="apply-loan-hero-image"><img src={coupleImage} alt="Couple discussing their financial future" /></div>
        </div>
      </section>

      <section className="apply-loan-container apply-loan-main">
        <div className="apply-loan-form-card">
          <form onSubmit={handleSubmit} noValidate>
            <div className="apply-loan-form-heading"><span><i className="bi bi-file-earmark-person" /></span><div><h2>Loan Enquiry Form</h2><p>Share your contact details and our team will follow up. Do not send sensitive identity documents here.</p></div></div>
            <div className="apply-loan-fields">
              <Field label="Full Name" name="name" icon="bi-person" placeholder="Enter your full name" value={values.name} error={errors.name} onChange={updateField} required />
              <Field label="Mobile Number" name="mobile" icon="bi-telephone" prefix="+91" placeholder="Enter mobile number" value={values.mobile} error={errors.mobile} onChange={updateField} required inputMode="numeric" />
              <Field label="Email Address" name="email" icon="bi-envelope" placeholder="Enter your email address" value={values.email} error={errors.email} onChange={updateField} type="email" required />
              <Field label="Loan Type" name="purpose" icon="bi-signpost-split" value={values.purpose} error={errors.purpose} onChange={updateField} required select><option value="">Select loan type</option><option>Personal Loan</option><option>Business Loan</option><option>Home Loan</option><option>Education Loan</option><option>Wedding Loan</option><option>Agriculture Loan</option></Field>
              <Field label="Requested Amount (Optional)" name="amount" icon="bi-currency-rupee" placeholder="Enter requested amount" value={values.amount} error={errors.amount} onChange={updateField} type="number" min="1" step="0.01" />
            </div>
            <label className="apply-loan-message"><span>Your Message <small>(Optional)</small></span><span className="apply-loan-textarea-wrap"><i className="bi bi-chat-square-text" /><textarea name="message" value={values.message} onChange={updateField} placeholder="Tell us more about your requirement..." /></span></label>
            <label className="apply-loan-terms"><input name="terms" type="checkbox" checked={values.terms} onChange={updateField} /><span>I agree to the <a href="/legal">Terms &amp; Conditions</a> and <a href="/legal">Privacy Policy</a>.</span></label>{errors.terms && <p className="apply-loan-error">{errors.terms}</p>}
            <button className="apply-loan-submit" type="submit" disabled={status.state === 'sending'}><i className="bi bi-send-fill" /> {status.state === 'sending' ? 'Submitting...' : 'Submit Enquiry'} <i className="bi bi-arrow-right" /></button>
            {status.state === 'sent' && <p className="apply-loan-success" role="status">{status.message}{status.reference ? ` Reference: ${status.reference}` : ''}</p>}
            {status.state === 'error' && <p className="apply-loan-error apply-loan-submit-error" role="alert">{status.message}</p>}
          </form>
        </div>
        <aside className="apply-loan-benefits"><h2>Why Choose Krotra?</h2>{[['bi-shield-check', 'Secure & Trusted', 'Your data is safe with us.'], ['bi-lightning-charge', 'Quick Support', 'Get help from our team.'], ['bi-hand-thumbs-up', 'Inclusive Growth', 'Together for a financially stronger community.'], ['bi-heart-fill', 'Women Empowerment', 'Supporting women’s financial independence.']].map(([icon, title, copy]) => <div key={title}><span><i className={`bi ${icon}`} /></span><p><strong>{title}</strong><small>{copy}</small></p></div>)}<img src={supportImage} alt="Krotra support representative" /></aside>
      </section>
      <section className="apply-loan-trust"><div className="apply-loan-container"><div><i className="bi bi-shield-check" /><span><strong>Transparent Process</strong><small>Clear and simple</small></span></div><div><i className="bi bi-grid" /><span><strong>Flexible Options</strong><small>Built around your needs</small></span></div><div><i className="bi bi-people" /><span><strong>Community Focused</strong><small>Support that matters</small></span></div><div><i className="bi bi-graph-up-arrow" /><span><strong>Better Tomorrow</strong><small>Plan your next step</small></span></div></div></section>
    </main>
  );
}

function Field({ label, name, icon, prefix, placeholder, value, error, onChange, required, type = 'text', select, children, ...props }) {
  return <label className={`apply-loan-field${error ? ' has-error' : ''}`}><span>{label}{required && <b>*</b>}</span><span className="apply-loan-input-wrap"><i className={`bi ${icon}`} />{prefix && <em>{prefix}</em>}{select ? <select name={name} value={value} onChange={onChange} {...props}>{children}</select> : <input name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} required={required} {...props} />}</span>{error && <small className="apply-loan-error">{error}</small>}</label>;
}
