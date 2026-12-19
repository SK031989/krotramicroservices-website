import { useEffect, useState } from 'react';
import coupleImage from '../../assets/hero/wedding-loan-photo.webp';
import supportImage from '../../assets/home/support-woman.webp';
import '../../styles/apply-loan-page.css';

const initialValues = { name: '', mobile: '', email: '', purpose: '', amount: '', message: '', terms: false };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Full name is required.';
  const digits = values.mobile.replace(/\D/g, '');
  if (!/^[6-9]\d{9}$/.test(digits) || /^(\d)\1{9}$/.test(digits)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
  }
  if (values.email.trim() && !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address (e.g. name@example.com).';
  }
  if (!values.purpose) errors.purpose = 'Select a loan purpose.';
  if (values.amount && (!Number.isFinite(Number(values.amount)) || Number(values.amount) < 1)) errors.amount = 'Enter an amount greater than zero.';
  if (!values.terms) errors.terms = 'Please accept the Terms & Conditions and Privacy Policy.';
  return errors;
}

export default function ApplyLoanPage() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '', reference: '' });
  const [loanProducts, setLoanProducts] = useState([]);
  const [productsLoaded, setProductsLoaded] = useState(false);

  const apiBase = (import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV
    ? 'http://localhost:8000/api/v1'
    : 'https://api.krotramicroservices.com/api/v1')).replace(/\/$/, '');

  useEffect(() => {
    let active = true;
    fetch(`${apiBase}/website/loan-products`, { headers: { Accept: 'application/json' } })
      .then((res) => (res.ok ? res.json() : null))
      .then((result) => {
        if (!active) return;
        const names = (result?.data?.loan_products || []).map((item) => item.name).filter(Boolean);
        setLoanProducts(names);
      })
      .catch(() => {
        if (active) setLoanProducts([]);
      })
      .finally(() => {
        if (active) setProductsLoaded(true);
      });
    return () => { active = false; };
  }, [apiBase]);

  function updateField(event) {
    const { name, value, type, checked } = event.target;
    const nextValue = name === 'mobile'
      ? value.replace(/\D/g, '').slice(0, 10)
      : type === 'checkbox'
        ? checked
        : value;
    setValues((current) => ({ ...current, [name]: nextValue }));
    setErrors((current) => ({ ...current, [name]: '' }));
    if (status.state === 'error') setStatus({ state: 'idle', message: '', reference: '' });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus({ state: 'sending', message: '', reference: '' });

    try {
      const response = await fetch(`${apiBase}/website/loan-applications`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim() || null,
          phone: `+91${values.mobile.replace(/\D/g, '')}`,
          loan_product: values.purpose,
          requested_amount: values.amount ? Number(values.amount) : null,
          message: values.message.trim() || null,
          consent: values.terms,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        const firstError = Object.values(result.errors || {}).flat()[0];
        throw new Error(firstError || result.message || 'We could not submit your loan application. Please try again.');
      }

      form.reset();
      setValues(initialValues);
      setErrors({});
      setStatus({
        state: 'sent',
        message: result.message || 'Thank you! Your loan application has been received. Our team will contact you within 24 hours.',
        reference: result.data?.application_id || (result.data?.reference ? String(result.data.reference).replaceAll('-', '').slice(0, 8).toUpperCase() : ''),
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
      <section className="apply-loan-hero responsive-banner-hero" aria-labelledby="apply-loan-title">
        <div className="container"><div className="apply-loan-hero-inner">
          <div className="apply-loan-hero-copy"><span className="apply-loan-pill">Loan Enquiry</span><h1 id="apply-loan-title">Loan Enquiry</h1><h2>Let’s Plan a Better <span>Financial Future</span></h2><p>Fill in the form below and our team will get back to you with the best loan solution.</p><div className="apply-loan-points"><span><i className="bi bi-check-circle-fill" /> Quick Response</span><span><i className="bi bi-check-circle-fill" /> Secure &amp; Confidential</span><span><i className="bi bi-check-circle-fill" /> Hassle-Free Process</span></div></div>
          <div className="apply-loan-hero-image"><img decoding="async" src={coupleImage} alt="Couple discussing their financial future" /></div>
        </div></div>
      </section>

      <section className="apply-loan-main-section"><div className="container"><div className="apply-loan-main">
        <div className="apply-loan-form-card">
          <form onSubmit={handleSubmit} noValidate>
            <div className="apply-loan-form-heading"><span><i className="bi bi-file-earmark-text" /></span><div><h2>Loan Enquiry Form</h2><p>Please fill in your details and we will get back to you soon.</p></div></div>
            <div className="apply-loan-fields">
              <Field label="Full Name" name="name" icon="bi-person" placeholder="Enter your full name" value={values.name} error={errors.name} onChange={updateField} required />
              <Field
                label="Mobile Number"
                name="mobile"
                icon="bi-telephone"
                prefix="+91"
                placeholder="Enter 10-digit mobile number"
                value={values.mobile}
                error={errors.mobile}
                onChange={updateField}
                required
                inputMode="numeric"
                maxLength={10}
              />
              <Field
                label="Email Address (Optional)"
                name="email"
                icon="bi-envelope"
                placeholder="Enter your email address"
                value={values.email}
                error={errors.email}
                onChange={updateField}
                type="email"
              />
              <Field label="PAN Card Number" name="pan" icon="bi-credit-card" placeholder="ABCDE1234F" value={values.pan || ''} error={errors.pan} onChange={updateField} required maxLength={10} />
              <Field label="Date of Birth" name="dob" icon="bi-calendar3" value={values.dob || ''} error={errors.dob} onChange={updateField} type="date" required />
              <Field label="Loan Purpose" name="purpose" icon="bi-list-ul" value={values.purpose} error={errors.purpose} onChange={updateField} required select><option value="">{productsLoaded && loanProducts.length === 0 ? 'No active loan products available' : 'Select loan purpose'}</option>{loanProducts.map((productName) => <option key={productName} value={productName}>{productName}</option>)}</Field>
            </div>
            <label className="apply-loan-upload"><span className="apply-loan-upload-icon"><i className="bi bi-credit-card" /></span><span><strong>Upload PAN Card <b>*</b></strong><small>Upload clear image of your PAN Card<br />(JPG, PNG, PDF – Max 2 MB)</small></span><span className="apply-loan-file-button"><i className="bi bi-cloud-arrow-up" /> Choose File</span><input type="file" accept=".jpg,.jpeg,.png,.pdf" onChange={event => setValues(current => ({ ...current, panFile: event.target.files?.[0] || null }))} /><em>{values.panFile?.name || 'No file chosen'}</em></label>
            <label className="apply-loan-message"><span>Your Message <small>(Optional)</small></span><span className="apply-loan-textarea-wrap"><i className="bi bi-chat-square-text" /><textarea name="message" value={values.message} onChange={updateField} placeholder="Tell us more about your requirement..." /></span></label>
            <label className="apply-loan-terms"><input name="terms" type="checkbox" checked={values.terms} onChange={updateField} /><span>I agree to the <a href="/terms-and-conditions">Terms &amp; Conditions</a> and <a href="/privacy-policy">Privacy Policy</a>.</span></label>{errors.terms && <p className="apply-loan-error">{errors.terms}</p>}
            <button className="apply-loan-submit" type="submit" disabled={status.state === 'sending'}><i className="bi bi-send-fill" /> {status.state === 'sending' ? 'Submitting...' : 'Submit Enquiry'} <i className="bi bi-arrow-right" /></button>
            {status.state === 'sent' && <p className="apply-loan-success" role="status">{status.message}{status.reference && <> Application ID: <strong>{status.reference}</strong></>}</p>}
            {status.state === 'error' && <p className="apply-loan-error apply-loan-submit-error" role="alert">{status.message}</p>}
          </form>
        </div>
        <aside className="apply-loan-benefits"><h2>Why Choose Krotra?</h2>{[['bi-shield-check', 'Secure & Trusted', 'Your data is safe with us.'], ['bi-lightning-charge', 'Quick Support', 'Get help from our team.'], ['bi-hand-thumbs-up', 'Inclusive Growth', 'Together for a financially stronger community.'], ['bi-heart-fill', 'Women Empowerment', 'Supporting women’s financial independence.']].map(([icon, title, copy]) => <div key={title}><span><i className={`bi ${icon}`} /></span><p><strong>{title}</strong><small>{copy}</small></p></div>)}<p className="apply-loan-priority">Your Financial<br />Wellbeing is Our Priority</p></aside>
      </div></div></section>
      <section className="apply-loan-trust"><div className="container"><div className="apply-loan-trust-items"><div><i className="bi bi-shield-check" /><strong>Transparent Process</strong></div><div><i className="bi bi-grid" /><strong>Flexible Options</strong></div><div><i className="bi bi-people" /><strong>Community Focused</strong></div><div><i className="bi bi-graph-up-arrow" /><strong>Better Tomorrow</strong></div></div></div></section>
    </main>
  );
}

function Field({ label, name, icon, prefix, placeholder, value, error, onChange, required, type = 'text', select, children, inlineAction, extra, ...props }) {
  return <div className={`apply-loan-field${error ? ' has-error' : ''}`}><span><label htmlFor={`apply-${name}`}>{label}{required && <b>*</b>}</label></span><span className={`apply-loan-input-wrap${inlineAction ? ' krotra-otp-input-host' : ''}`}><i className={`bi ${icon}`} />{prefix && <em>{prefix}</em>}{select ? <select id={`apply-${name}`} name={name} value={value} onChange={onChange} {...props}>{children}</select> : <input id={`apply-${name}`} name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} required={required} {...props} />}{inlineAction}</span>{error && <small className="apply-loan-error">{error}</small>}{extra}</div>;
}
