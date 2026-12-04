import { useState } from 'react';
import { Link } from 'react-router-dom';
import businessImage from '../../assets/home/service-business.png';
import '../../styles/business-loan-page.css';

const initialForm = { name: '', mobile: '', email: '', type: '', amount: '', tenure: '' };

export default function BusinessLoanPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setSent(false);
  }

  function submit(event) {
    event.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Full name is required.';
    if (!/^\d{10}$/.test(form.mobile.replace(/\s+/g, ''))) next.mobile = 'Enter a valid 10-digit number.';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.';
    if (!form.type) next.type = 'Select your business type.';
    if (!form.amount) next.amount = 'Enter a loan amount.';
    if (!form.tenure) next.tenure = 'Select preferred tenure.';
    setErrors(next);
    if (!Object.keys(next).length) setSent(true);
  }

  return (
    <main className="business-loan-page">
      <section className="business-loan-hero"><div className="business-loan-container business-loan-hero-inner"><div className="business-loan-hero-copy"><span className="business-loan-pill">Business Loan</span><h1>Business Loan</h1><p>Financial support for your business growth and expansion.</p><div><Link className="business-loan-button business-loan-button-primary" to="#business-enquiry">Apply for Enquiry <i className="bi bi-arrow-right" /></Link><Link className="business-loan-button business-loan-button-secondary" to="/eligibility">Check Eligibility</Link></div></div><div className="business-loan-hero-image"><img src={businessImage} alt="Business owner in his shop" /></div></div></section>

      <section className="business-loan-container business-loan-benefit-section"><div className="business-loan-heading"><p>Key Benefits</p></div><div className="business-loan-benefits"><Benefit icon="bi-coin" title="Flexible Amount" copy="Choose an amount as per your business need." /><Benefit icon="bi-calendar3" title="Suitable Tenure" copy="Repayment option based on your plan." /><Benefit icon="bi-percent" title="Competitive Terms" copy="Simple and transparent process." /><Benefit icon="bi-graph-up-arrow" title="Business Growth" copy="Support to expand and grow your business." /></div></section>

      <section className="business-loan-container business-loan-main"><div className="business-loan-form-card" id="business-enquiry"><h2><i className="bi bi-file-earmark-text" /> Enquiry Form – Business Loan</h2><form onSubmit={submit} noValidate><div className="business-loan-fields"><BusinessField label="Full Name" name="name" icon="bi-person" placeholder="Full Name" value={form.name} error={errors.name} onChange={update} required /><BusinessField label="Mobile Number" name="mobile" icon="bi-telephone" placeholder="Mobile Number" value={form.mobile} error={errors.mobile} onChange={update} required inputMode="numeric" /><BusinessField label="Email Address" name="email" icon="bi-envelope" placeholder="Email Address" value={form.email} error={errors.email} onChange={update} type="email" /><BusinessField label="Business Type" name="type" icon="bi-shop" value={form.type} error={errors.type} onChange={update} required select><option value="">Business Type</option><option>Retail Shop</option><option>Manufacturing</option><option>Services</option><option>Agriculture</option><option>Self Employed</option></BusinessField><BusinessField label="Loan Amount (₹)" name="amount" icon="bi-currency-rupee" placeholder="Loan Amount (₹)" value={form.amount} error={errors.amount} onChange={update} required inputMode="numeric" /><BusinessField label="Preferred Tenure" name="tenure" icon="bi-calendar3" value={form.tenure} error={errors.tenure} onChange={update} select><option value="">Preferred Tenure</option><option>12 Months</option><option>24 Months</option><option>36 Months</option><option>48 Months</option><option>60 Months</option></BusinessField></div><button className="business-loan-submit" type="submit">Submit Enquiry <i className="bi bi-arrow-right" /></button>{sent && <p className="business-loan-success" role="status">Thank you. Your business loan enquiry is ready for review.</p>}</form></div><aside className="business-loan-documents"><h2><i className="bi bi-file-earmark-text" /> Required Documents</h2><ul><li>Identity Proof (Aadhaar / PAN / Voter ID)</li><li>Address Proof (Aadhaar / Utility Bill / Rental Agreement)</li><li>Business Proof (Registration, GST, Shop Act, etc.)</li><li>Income / Business Statement (Bank Statement, ITR, etc.)</li></ul></aside></section>

      <section className="business-loan-process"><div className="business-loan-container"><div className="business-loan-heading"><p>How It Works</p></div><div className="business-loan-process-grid"><Process icon="bi-file-earmark-check" title="1. Submit Enquiry" copy="Share your business details." /><b><i className="bi bi-arrow-right" /></b><Process icon="bi-search" title="2. Verification" copy="Our team reviews your information." /><b><i className="bi bi-arrow-right" /></b><Process icon="bi-check-circle" title="3. Support" copy="Get guidance on next steps." /></div></div></section>
      <section className="business-loan-cta business-loan-container"><i className="bi bi-shop-window" /><div><h2>Grow Your Business with the Right Support</h2><p>Get in touch with us today for a business loan enquiry.</p></div><Link className="business-loan-button business-loan-button-gold" to="#business-enquiry">Apply for Enquiry <i className="bi bi-arrow-right" /></Link></section>
    </main>
  );
}

function Benefit({ icon, title, copy }) { return <article><i className={`bi ${icon}`} /><h3>{title}</h3><p>{copy}</p></article>; }
function Process({ icon, title, copy }) { return <article><i className={`bi ${icon}`} /><strong>{title}</strong><p>{copy}</p></article>; }
function BusinessField({ label, name, icon, placeholder, value, error, onChange, required, type = 'text', select, children, ...props }) { return <label className={error ? 'business-field error' : 'business-field'}><span className="visually-hidden">{label}</span><span className="business-input-wrap"><i className={`bi ${icon}`} />{select ? <select name={name} value={value} onChange={onChange} {...props}>{children}</select> : <input name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} required={required} {...props} />}</span>{error && <small>{error}</small>}</label>; }
