import { useState } from 'react';
import { Link } from 'react-router-dom';
import coupleImage from '../../assets/hero/wedding-loan-photo.jpg';
import supportImage from '../../assets/home/support-woman.png';
import '../../styles/apply-loan-page.css';

const initialValues = { name: '', mobile: '', email: '', pan: '', dob: '', purpose: '', message: '', terms: false, file: null };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Full name is required.';
  if (!/^\d{10}$/.test(values.mobile.replace(/\s+/g, ''))) errors.mobile = 'Enter a valid 10-digit mobile number.';
  if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'Enter a valid email address.';
  if (!/^[A-Z]{5}\d{4}[A-Z]$/.test(values.pan.toUpperCase())) errors.pan = 'Enter a valid PAN number.';
  if (!values.dob) errors.dob = 'Date of birth is required.';
  if (!values.purpose) errors.purpose = 'Select a loan purpose.';
  if (!values.file) errors.file = 'Upload your PAN card.';
  if (values.file && (!['image/jpeg', 'image/png', 'application/pdf'].includes(values.file.type) || values.file.size > 2 * 1024 * 1024)) errors.file = 'Use JPG, PNG or PDF up to 2 MB.';
  if (!values.terms) errors.terms = 'Please accept the Terms & Conditions and Privacy Policy.';
  return errors;
}

export default function ApplyLoanPage() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function updateField(event) {
    const { name, value, type, checked, files } = event.target;
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : type === 'file' ? files?.[0] || null : value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setSubmitted(true);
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
            <div className="apply-loan-form-heading"><span><i className="bi bi-file-earmark-person" /></span><div><h2>Loan Enquiry Form</h2><p>Please fill in your details and we will get back to you soon.</p></div></div>
            <div className="apply-loan-fields">
              <Field label="Full Name" name="name" icon="bi-person" placeholder="Enter your full name" value={values.name} error={errors.name} onChange={updateField} required />
              <Field label="Mobile Number" name="mobile" icon="bi-telephone" prefix="+91" placeholder="Enter mobile number" value={values.mobile} error={errors.mobile} onChange={updateField} required inputMode="numeric" />
              <Field label="Email Address" name="email" icon="bi-envelope" placeholder="Enter your email address" value={values.email} error={errors.email} onChange={updateField} type="email" />
              <Field label="PAN Card Number" name="pan" icon="bi-credit-card-2-front" placeholder="ABCDE1234F" value={values.pan} error={errors.pan} onChange={updateField} required maxLength="10" />
              <Field label="Date of Birth" name="dob" icon="bi-calendar3" placeholder="Select date of birth" value={values.dob} error={errors.dob} onChange={updateField} required type="date" />
              <Field label="Loan Purpose" name="purpose" icon="bi-signpost-split" value={values.purpose} error={errors.purpose} onChange={updateField} required select><option value="">Select loan purpose</option><option>Personal Loan</option><option>Business Loan</option><option>Home Loan</option><option>Education Loan</option><option>Wedding Loan</option><option>Agriculture Loan</option></Field>
            </div>
            <label className={`apply-loan-upload${errors.file ? ' has-error' : ''}`}><span className="apply-loan-upload-icon"><i className="bi bi-file-earmark-image" /></span><span><strong>Upload PAN Card <b>*</b></strong><small>Upload clear image of your PAN Card<br />(JPG, PNG, PDF – Max 2 MB)</small></span><span className="apply-loan-file-button"><i className="bi bi-cloud-arrow-up" /> Choose File</span><em>{values.file?.name || 'No file chosen'}</em><input name="file" type="file" accept="image/jpeg,image/png,application/pdf" onChange={updateField} /></label>{errors.file && <p className="apply-loan-error apply-loan-file-error">{errors.file}</p>}
            <label className="apply-loan-message"><span>Your Message <small>(Optional)</small></span><span className="apply-loan-textarea-wrap"><i className="bi bi-chat-square-text" /><textarea name="message" value={values.message} onChange={updateField} placeholder="Tell us more about your requirement..." /></span></label>
            <label className="apply-loan-terms"><input name="terms" type="checkbox" checked={values.terms} onChange={updateField} /><span>I agree to the <a href="/legal">Terms &amp; Conditions</a> and <a href="/legal">Privacy Policy</a>.</span></label>{errors.terms && <p className="apply-loan-error">{errors.terms}</p>}
            <button className="apply-loan-submit" type="submit"><i className="bi bi-send-fill" /> Submit Enquiry <i className="bi bi-arrow-right" /></button>{submitted && <p className="apply-loan-success" role="status">Thank you. Your enquiry is ready for review by our team.</p>}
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
