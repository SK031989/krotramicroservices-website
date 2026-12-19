import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import contactHeroImage from '../../assets/home/contact-hero-reference.webp';
import facilityImage from '../../assets/about/facility.webp';
import '../../styles/contact-page.css';

const contactIcons = {
  user: <><circle cx="12" cy="8" r="3" /><path d="M5 20v-1a7 7 0 0 1 14 0v1z" /></>,
  email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  phone: <path d="M5 4h3l2 5-2 2a15 15 0 0 0 5 5l2-2 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  list: <><path d="M9 6h11M9 12h11M9 18h11" /><path d="M4 6h.01M4 12h.01M4 18h.01" /></>,
  message: <><path d="M4 5h16v12H9l-5 4z" /><path d="M8 10h8M8 13h5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  location: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  communication: <><path d="M4 5h16v12H9l-5 4z" /><path d="M8 10h8M8 13h5" /></>,
  support: <><path d="M4 13v-2a8 8 0 0 1 16 0v2" /><path d="M4 13h3v6H6a2 2 0 0 1-2-2zM20 13h-3v6h1a2 2 0 0 0 2-2zM17 19a5 5 0 0 1-5 2" /></>,
  information: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>,
  privacy: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
};

function ContactIcon({ name, className = '' }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{contactIcons[name]}</svg>;
}

function getFieldError(name, value) {
  const trimmedValue = value.trim();

  if (name === 'name' && !trimmedValue) return 'Please enter your full name.';
  if (name === 'email') {
    if (trimmedValue && !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(trimmedValue)) {
      return 'Enter a valid email address (e.g. name@example.com).';
    }
  }
  if (name === 'phone') {
    if (!trimmedValue) return 'Please enter your phone number.';
    const digits = trimmedValue.replace(/\D/g, '');
    const localDigits = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(localDigits) || /^(\d)\1+$/.test(localDigits)) {
      return 'Enter a valid 10-digit mobile number starting with 6–9.';
    }
  }
  if (name === 'topic' && !trimmedValue) return 'Please select a loan type.';
  if (name === 'message') {
    if (!trimmedValue) return 'Please enter a message.';
    if (trimmedValue.length < 10) return 'Please enter at least 10 characters.';
  }

  return '';
}

const formFields = ['name', 'email', 'phone', 'topic', 'message'];

export default function ContactPage() {
  const [status, setStatus] = useState({ state: 'idle', message: '', reference: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [loanProducts, setLoanProducts] = useState([]);
  const [emailValue, setEmailValue] = useState('');
  const [phoneValue, setPhoneValue] = useState('');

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
      });
    return () => { active = false; };
  }, [apiBase]);

  function handleFieldBlur(event) {
    const { name, value } = event.target;
    if (!formFields.includes(name)) return;
    setFieldErrors((current) => ({ ...current, [name]: getFieldError(name, value) }));
  }

  function handleFieldChange(event) {
    const { name, value } = event.target;
    if (!formFields.includes(name)) return;
    if (name === 'email') {
      setEmailValue(value);
    }
    if (name === 'phone') {
      const digits = value.replace(/\D/g, '').slice(0, 10);
      setPhoneValue(digits);
    }
    setFieldErrors((current) => {
      if (!(name in current)) return current;
      return { ...current, [name]: getFieldError(name, value) };
    });
    if (status.state === 'error') setStatus({ state: 'idle', message: '', reference: '' });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const errors = Object.fromEntries(formFields
      .map((name) => [name, getFieldError(name, String(formData.get(name) || ''))])
      .filter(([, error]) => error));

    setFieldErrors(errors);
    if (Object.keys(errors).length) {
      form.elements.namedItem(Object.keys(errors)[0])?.focus();
      return;
    }

    const selectedTopic = String(formData.get('topic') || '').trim();
    const isGeneral = selectedTopic === 'general';
    setStatus({ state: 'sending', message: '', reference: '' });

    try {
      const response = await fetch(`${apiBase}/contact/enquiries`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(formData.get('name')).trim(),
          email: emailValue.trim() || null,
          phone: `+91${phoneValue.replace(/\D/g, '')}`,
          topic: isGeneral ? 'general' : 'loan_information',
          loan_product: isGeneral ? null : selectedTopic,
          message: String(formData.get('message')).trim(),
          consent: true,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        const firstError = Object.values(result.errors || {}).flat()[0];
        throw new Error(firstError || result.message || 'We could not submit your enquiry. Please try again.');
      }

      form.reset();
      setEmailValue('');
      setPhoneValue('');
      setFieldErrors({});
      setStatus({
        state: 'sent',
        message: result.message || 'Thank you! Your enquiry has been received. Our team will contact you within 24 hours.',
        reference: result.data?.lead_id || (result.data?.reference ? String(result.data.reference).replaceAll('-', '').slice(0, 8).toUpperCase() : ''),
      });
    } catch (error) {
      setStatus({ state: 'error', message: error.message || 'We could not reach the enquiry service. Please try again.', reference: '' });
    }
  }

  return (
    <main className="contact-design">
      <div className="contact-hero responsive-banner-hero" aria-labelledby="contact-hero-title">
         <div className="contact-hero-image-wrap">
            <img decoding="async" src={contactHeroImage} alt="Customer support representative with a headset and laptop" fetchPriority="high" />
          </div>
          <div className="contact-text-hero">
            <div className="container contact-hero-inner">
            
              <div className="contact-hero-copy">
              
                <h1 id="contact-hero-title">We’re Here to <em>Help</em></h1>
                <p className="contact-hero-description">Have a question about loan options, eligibility or our process? Get in touch with us — we’re happy to assist you.</p>
                <div className="contact-hero-actions">
                  <a className="contact-button contact-button-primary" href="tel:+917051010122">
                    <ContactIcon name="phone" />
                    Call Now
                  </a>
                  <a className="contact-button contact-button-secondary" href="mailto:help@krotramicroservices.com">
                    <ContactIcon name="email" />
                    Email Us
                  </a>
                </div>
              </div>
            
            </div>
          </div>
      </div>

     
        <section className="contact-message-section py-5" aria-labelledby="contact-message-title">
          <div className="container">
            <div className="contact-section-heading">
              <p className="contact-eyebrow">Get in touch</p>
              <h2 id="contact-message-title">Send Us a Message</h2>
              <p>Share your question and our team will be able to direct your enquiry.</p>
            </div>

            <div className="contact-main-grid">
              <form className="contact-form" id="contact-form" onSubmit={handleSubmit} onBlur={handleFieldBlur} onChange={handleFieldChange} noValidate>
                <div className="contact-form-fields">
                  <label className="contact-field">
                    <span>Full Name <b aria-hidden="true">*</b></span>
                    <span className="contact-input-wrap">
                      <ContactIcon name="user" className="contact-field-icon" />
                      <input name="name" type="text" autoComplete="name" maxLength="120" placeholder="Your full name" required aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined} />
                    </span>
                    {fieldErrors.name && <span className="contact-field-error" id="contact-name-error">{fieldErrors.name}</span>}
                  </label>

                  <div className="contact-field">
                    <label htmlFor="contact-email-input">Email Address <small>(Optional)</small></label>
                    <span className="contact-input-wrap">
                      <ContactIcon name="email" className="contact-field-icon" />
                      <input
                        id="contact-email-input"
                        name="email"
                        type="email"
                        autoComplete="email"
                        maxLength="254"
                        placeholder="you@example.com"
                        value={emailValue}
                        onChange={(e) => setEmailValue(e.target.value)}
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                      />
                    </span>
                    {fieldErrors.email && <span className="contact-field-error" id="contact-email-error">{fieldErrors.email}</span>}
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-phone-input">Mobile Number <b aria-hidden="true">*</b></label>
                    <span className="contact-input-wrap has-prefix">
                      <span className="contact-phone-prefix" aria-hidden="true">+91</span>
                      <span className="contact-phone-inner">
                        <ContactIcon name="phone" className="contact-field-icon" />
                        <input
                          id="contact-phone-input"
                          name="phone"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel-national"
                          maxLength={10}
                          placeholder="Enter 10-digit mobile number"
                          value={phoneValue}
                          onChange={(e) => setPhoneValue(e.target.value.replace(/\D/g, '').slice(0, 10))}
                          required
                          aria-invalid={Boolean(fieldErrors.phone)}
                          aria-describedby={fieldErrors.phone ? 'contact-phone-error' : undefined}
                        />
                      </span>
                    </span>
                    {fieldErrors.phone && <span className="contact-field-error" id="contact-phone-error">{fieldErrors.phone}</span>}
                  </div>

                  <label className="contact-field">
                    <span>Select Loan Type <b aria-hidden="true">*</b></span>
                    <span className="contact-input-wrap">
                      <ContactIcon name="list" className="contact-field-icon" />
                      <select name="topic" defaultValue="" required aria-label="Select Loan Type" aria-invalid={Boolean(fieldErrors.topic)} aria-describedby={fieldErrors.topic ? 'contact-topic-error' : undefined}>
                        <option value="" disabled>Select a loan type</option>
                        {loanProducts.map((productName) => (
                          <option key={productName} value={productName}>{productName}</option>
                        ))}
                        <option value="general">General Inquiry</option>
                      </select>
                    </span>
                    {fieldErrors.topic && <span className="contact-field-error" id="contact-topic-error">{fieldErrors.topic}</span>}
                  </label>

                  <label className="contact-field contact-field-full">
                    <span>Message <b aria-hidden="true">*</b></span>
                    <span className="contact-input-wrap contact-textarea-wrap">
                      <ContactIcon name="message" className="contact-field-icon" />
                      <textarea name="message" rows="5" maxLength="2000" placeholder="How can we help?" required aria-invalid={Boolean(fieldErrors.message)} aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined} />
                    </span>
                    {fieldErrors.message && <span className="contact-field-error" id="contact-message-error">{fieldErrors.message}</span>}
                  </label>
                </div>

                <button className="contact-button contact-button-primary contact-form-submit" type="submit" disabled={status.state === 'sending'}>
                  {status.state === 'sending' ? 'Sending...' : 'Send Message'}
                  <span aria-hidden="true">→</span>
                </button>
                {status.message && (
                  <p className={`contact-form-status contact-form-status-${status.state}`} role={status.state === 'error' ? 'alert' : 'status'}>
                    {status.message}
                    {status.reference && <> Lead ID: <strong>{status.reference}</strong></>}
                    {status.state === 'error' && <> You can also <a href="mailto:help@krotramicroservices.com">email us</a>.</>}
                  </p>
                )}
              </form>

              <aside className="contact-connect-card" aria-labelledby="contact-details-title">
                <p className="contact-eyebrow">Here to help</p>
                <h3 id="contact-details-title">Contact Details</h3>
                <p className="contact-card-intro">Choose the best way to get in touch with our team.</p>
                <a className="contact-detail" href="tel:+917051010122">
                  <span className="contact-detail-icon"><ContactIcon name="phone" /></span>
                  <span><strong>Phone</strong><small>+91 7051010122</small></span>
                  <span className="contact-detail-arrow" aria-hidden="true">↗</span>
                </a>
                <a className="contact-detail" href="tel:+919055710122">
                  <span className="contact-detail-icon"><ContactIcon name="phone" /></span>
                  <span><strong>Phone</strong><small>+91 9055710122</small></span>
                  <span className="contact-detail-arrow" aria-hidden="true">↗</span>
                </a>
                <a className="contact-detail" href="mailto:help@krotramicroservices.com">
                  <span className="contact-detail-icon"><ContactIcon name="email" /></span>
                  <span><strong>Email</strong><small>help@krotramicroservices.com</small></span>
                  <span className="contact-detail-arrow" aria-hidden="true">↗</span>
                </a>
                <div className="contact-detail">
                  <span className="contact-detail-icon"><ContactIcon name="clock" /></span>
                  <span><strong>Working Hours</strong><small>Monday to Saturday<br />10 AM to 7 PM</small></span>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="contact-location-section py-5" aria-label="Office address and map">
          <div className="container">
            <div className="contact-location-grid">
              <article className="contact-address-card" aria-labelledby="contact-address-title">
                <p className="contact-eyebrow">Visit us</p>
                <h2 id="contact-address-title">Our Office Address</h2>
                <p className="contact-company-name">Krotra Micro Services Foundation</p>
                <img className="contact-address-photo" src={facilityImage} alt="Krotra Micro Service Foundation office" loading="lazy" decoding="async" />
                <div className="contact-address-note">
                  <ContactIcon name="location" />
                  <p>Ward No. 09, Near TDS College, Kathua - 184101, India.</p>
                </div>
              </article>

              <div className="contact-map-card" aria-labelledby="contact-map-title">
                <p className="contact-eyebrow">Find our location</p>
                
                <h2 id="contact-map-title">Find Our Office</h2>
                <p className="contact-map-address">Ward No. 09, Near TDS College, Kathua - 184101, India.</p>
                <iframe className="contact-office-map" title="Krotra office address in Kathua" src="https://www.google.com/maps?q=Ward+No+09+Near+TDS+College+Kathua+184101&amp;output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
                <a className="contact-map-link" href="https://www.google.com/maps/search/?api=1&amp;query=Ward+No+09+Near+TDS+College+Kathua+184101" target="_blank" rel="noopener noreferrer">Open in Google Maps <i className="bi bi-arrow-up-right" aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-features-section py-5" aria-labelledby="contact-features-title">
          <div className="container">
            <div className="contact-section-heading">
              <p className="contact-eyebrow">The Krotra experience</p>
              <h2 id="contact-features-title">Support, Made Simple</h2>
              <p>Helpful ways to get the information you need.</p>
            </div>
            <div className="contact-feature-grid">
              <article className="contact-feature-card">
                <span className="contact-feature-icon"><ContactIcon name="communication" /></span>
                <h3>Easy Communication</h3>
                <p>Reach us by phone or email with your questions.</p>
              </article>
              <article className="contact-feature-card">
                <span className="contact-feature-icon"><ContactIcon name="support" /></span>
                <h3>Customer Support</h3>
                <p>Get help finding the right place to direct your enquiry.</p>
              </article>
              <article className="contact-feature-card">
                <span className="contact-feature-icon"><ContactIcon name="information" /></span>
                <h3>Clear Loan Information</h3>
                <p>Ask us about loan options and application steps.</p>
              </article>
              <article className="contact-feature-card">
                <span className="contact-feature-icon"><ContactIcon name="privacy" /></span>
                <h3>Privacy Awareness</h3>
                <p>Only include the details needed to respond to your enquiry.</p>
              </article>
            </div>
          </div>
        </section>
      
    </main>
  );
}
