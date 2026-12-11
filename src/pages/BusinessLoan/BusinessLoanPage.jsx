import { useState } from 'react';
import { Link } from 'react-router-dom';
import lightHeroBanner from '../../assets/home/business-loan-light-banner.webp';
import darkHeroBanner from '../../assets/home/business-loan-dark-banner.webp';
import '../../styles/business-loan-page.css';
import ctaBackground from '../../assets/about/cta-background.webp';

const initialForm = { name: '', mobile: '', email: '', type: '', amount: '', tenure: '' };

export default function BusinessLoanPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '', reference: '' });

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    if (status.state === 'error' || status.state === 'sent') {
      setStatus({ state: 'idle', message: '', reference: '' });
    }
  }

  async function submit(event) {
    event.preventDefault();
    const mobile = form.mobile.replace(/\s+/g, '');
    const next = {};
    if (!form.name.trim()) next.name = 'Full name is required.';
    if (!/^\d{10}$/.test(mobile)) next.mobile = 'Enter a valid 10-digit number.';
    if (!form.email.trim()) next.email = 'Email address is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (!form.type) next.type = 'Select your business type.';
    if (!form.amount || !Number.isFinite(Number(form.amount)) || Number(form.amount) < 1 || Number(form.amount) > 999999999999.99) next.amount = 'Enter a valid loan amount greater than zero.';
    if (!form.tenure) next.tenure = 'Select preferred tenure.';
    setErrors(next);
    if (Object.keys(next).length) return;

    const apiBase = (import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV
      ? 'http://localhost:8000/api/v1'
      : 'https://api.krotramicroservices.com/api/v1')).replace(/\/$/, '');
    setStatus({ state: 'sending', message: '', reference: '' });

    try {
      const response = await fetch(`${apiBase}/contact/enquiries`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: `+91${mobile}`,
          topic: 'loan_information',
          loan_product: 'Business Loan',
          requested_amount: Number(form.amount),
          message: `Business type: ${form.type}. Preferred tenure: ${form.tenure}.`,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        const firstError = Object.values(result.errors || {}).flat()[0];
        throw new Error(firstError || result.message || 'We could not submit your enquiry. Please try again.');
      }

      setForm(initialForm);
      setErrors({});
      setStatus({
        state: 'sent',
        message: result.message || 'Your business loan enquiry has been sent to our team.',
        reference: result.data?.reference || '',
      });
    } catch (error) {
      setStatus({
        state: 'error',
        message: error.message || 'We could not reach the enquiry service. Please try again.',
        reference: '',
      });
    }
  }

  return (
    <main className="business-loan-page">
      <section className="business-loan-hero responsive-banner-hero" style={{ '--business-hero-light': `url(${lightHeroBanner})`, '--business-hero-dark': `url(${darkHeroBanner})` }}><div className="container"><div className="business-loan-hero-inner"><div className="business-loan-hero-copy"><span className="business-loan-pill">Business Loan</span><h1>Business <span>Loan</span></h1><p>Financial support for your business growth and expansion.</p><div><a className="business-loan-button business-loan-button-primary" href="#business-enquiry">Apply for Enquiry <i className="bi bi-arrow-right" /></a><Link className="business-loan-button business-loan-button-secondary" to="/eligibility">Check Eligibility</Link></div></div></div></div></section>

      <section className="business-loan-benefit-section"><div className="container"><div className="business-loan-heading"><p>Key Benefits</p></div><div className="business-loan-benefits"><Benefit icon="bi-coin" title="Flexible Amount" copy="Choose an amount as per your business need." /><Benefit icon="bi-calendar3" title="Suitable Tenure" copy="Repayment option based on your plan." /><Benefit icon="bi-percent" title="Competitive Terms" copy="Simple and transparent process." /><Benefit icon="bi-graph-up-arrow" title="Business Growth" copy="Support to expand and upgrade your business." /></div></div></section>

      <section className="business-loan-main"><div className="container"><div className="business-loan-main-inner"><div className="business-loan-form-card" id="business-enquiry"><h2><i className="bi bi-file-earmark-text" /> Enquiry Form – Business Loan</h2><form onSubmit={submit} noValidate><div className="business-loan-fields"><BusinessField label="Full Name" name="name" icon="bi-person" placeholder="Full Name" value={form.name} error={errors.name} onChange={update} required /><BusinessField label="Mobile Number" name="mobile" icon="bi-telephone" placeholder="Mobile Number" value={form.mobile} error={errors.mobile} onChange={update} required inputMode="numeric" /><BusinessField label="Email Address" name="email" icon="bi-envelope" placeholder="Email Address" value={form.email} error={errors.email} onChange={update} type="email" required /><BusinessField label="Business Type" name="type" icon="bi-shop" value={form.type} error={errors.type} onChange={update} required select><option value="">Business Type *</option><option>Retail Shop</option><option>Manufacturing</option><option>Services</option><option>Agriculture</option><option>Self Employed</option></BusinessField><BusinessField label="Loan Amount (₹)" name="amount" icon="bi-currency-rupee" placeholder="Loan Amount (₹)" value={form.amount} error={errors.amount} onChange={update} required type="number" min="1" max="999999999999.99" step="0.01" /><BusinessField label="Preferred Tenure" name="tenure" icon="bi-calendar3" value={form.tenure} error={errors.tenure} onChange={update} required select><option value="">Preferred Tenure *</option><option>12 Months</option><option>24 Months</option><option>36 Months</option><option>48 Months</option><option>60 Months</option></BusinessField></div><button className="business-loan-submit" type="submit" disabled={status.state === 'sending'}>{status.state === 'sending' ? 'Submitting...' : 'Submit Enquiry'} <i className="bi bi-arrow-right" /></button>{status.state === 'sent' && <p className="business-loan-success" role="status">{status.message}{status.reference ? ` Reference: ${status.reference}` : ''}</p>}{status.state === 'error' && <p className="business-loan-error" role="alert">{status.message}</p>}</form></div><aside className="business-loan-documents"><h2><i className="bi bi-file-earmark-text" /> Required Documents</h2><ul><li><span><strong>Identity Proof</strong> (Aadhaar / PAN / Voter ID)</span></li><li><span><strong>Address Proof</strong> (Aadhaar / Utility Bill / Rental Agreement)</span></li><li><span><strong>Business Proof</strong> (Registration, GST, Shop Act, etc.)</span></li><li><span><strong>Income / Business Statement</strong> (Bank Statement, ITR, etc.)</span></li></ul></aside></div></div></section>

      <section className="business-loan-process">
        <div className="container">
            <div className="business-loan-heading">
              <p>How It Works</p>
            </div>
            <div className="business-loan-process-grid">
              <Process icon="bi-file-earmark-check" title="1. Submit Enquiry" copy="Share your business details." /><b><i className="bi bi-arrow-right" /></b><Process icon="bi-search" title="2. Verification" copy="Our team reviews your information." /><b><i className="bi bi-arrow-right" /></b><Process icon="bi-check-circle" title="3. Support" copy="Get guidance on next steps." /></div></div></section>
      <section className="business-loan-closing"><div className="container"><div className="business-loan-closing-inner" style={{ backgroundImage: `url(${ctaBackground})` }}><i className="bi bi-shop-window" aria-hidden="true" /><div><h2><span>Grow Your Business with the Right Support</span></h2><p>Get in touch with us today for a business loan enquiry.</p></div><a className="business-loan-button business-loan-button-gold" href="#business-enquiry">Apply for Enquiry <i className="bi bi-arrow-right" /></a></div></div></section>
    </main>
  );
}

function Benefit({ icon, title, copy }) { return <article><i className={`bi ${icon}`} /><h3>{title}</h3><p>{copy}</p></article>; }
function Process({ icon, title, copy }) { return <article><i className={`bi ${icon}`} /><strong>{title}</strong><p>{copy}</p></article>; }
function BusinessField({ label, name, icon, placeholder, value, error, onChange, required, type = 'text', select, children, ...props }) { return <label className={error ? 'business-field error' : 'business-field'}><span className="visually-hidden">{label}</span><span className="business-input-wrap"><i className={`bi ${icon}`} />{select ? <select name={name} value={value} onChange={onChange} {...props}>{children}</select> : <input name={name} type={type} value={value} onChange={onChange} placeholder={required ? (placeholder || label) + ' *' : placeholder} required={required} {...props} />}</span>{error && <small>{error}</small>}</label>; }
