import { useState } from 'react';
import { Link } from 'react-router-dom';
import supportBanner from '../../assets/home/contact-hero-reference.webp';
import '../../styles/faq-page.css';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

const questions = [
  { category: 'Loan Enquiry', question: 'Do you offer loans with Daily, Weekly and Monthly EMI options?', answer: 'Yes. We offer loans with Daily (per day), Weekly and Monthly EMI repayment options. Contact our team to discuss the repayment schedule suitable for your needs and confirm the applicable loan terms.' },
  { category: 'General', question: 'What does Krotra Micro Service Foundation do?', answer: 'Krotra shares information about financial inclusion, loan needs and community support. Explore our About page to learn more about our mission and work.' },
  { category: 'General', question: 'Which loan categories can I explore?', answer: 'Our website has information about personal, business, home, education, vehicle, wedding, agriculture and women-focused loan needs. Contact our team to discuss the information relevant to you.' },
  { category: 'General', question: 'Where can I learn about your services?', answer: 'Visit Our Services or Loan Options from the website menu. You can also contact our team with a general question about your needs.' },
  { category: 'Loan Enquiry', question: 'How do I send a loan enquiry?', answer: 'Open the Loan Enquiry page, enter your contact details and loan purpose, review the consent statement and submit. Check the confirmation or error message shown after submission.' },
  { category: 'Loan Enquiry', question: 'Does an enquiry mean my loan is approved?', answer: 'An enquiry is a request for information or follow-up. It does not confirm a loan application, approval, interest rate or disbursement. Any next steps and terms must be confirmed through the relevant lender process.' },
  { category: 'Loan Enquiry', question: 'What should I write in my enquiry?', answer: 'Share your general question, loan purpose and how our team can contact you. Keep passwords, PINs, OTPs and bank account details out of the message.' },
  { category: 'Loan Enquiry', question: 'What if my enquiry does not submit?', answer: 'Check the highlighted fields and your internet connection, then try again. If you still see an error, contact our team by phone or email. A form without a success confirmation should not be assumed to have been received.' },
  { category: 'Eligibility & Documents', question: 'How can I check the basic eligibility requirements?', answer: 'Visit the Eligibility page for general considerations such as age, income, residence and credit profile. Requirements depend on the loan type and lender; the lender confirms the final eligibility decision.' },
  { category: 'Eligibility & Documents', question: 'Which documents might be requested?', answer: 'The website lists common examples such as identity proof, address proof, income proof and a recent photograph. Additional documents may depend on the loan type and lender. Confirm the exact list before sharing documents.' },
  { category: 'Eligibility & Documents', question: 'Can I enquire if I am self-employed?', answer: 'You can contact our team to ask about your needs as a self-employed person or business owner. Eligibility and any supporting documents are assessed through the relevant lender process.' },
  { category: 'Eligibility & Documents', question: 'Should I send identity documents by email?', answer: 'For a general enquiry, share only your question and contact information. Ask our team to confirm the appropriate document submission process before sending identity documents or financial records.' },
  { category: 'EMI Calculator', question: 'How do I use the EMI calculator?', answer: 'Choose the loan amount, interest rate and tenure on the calculator page. The displayed results update using the selected inputs. Check the repayment frequency and labels on the calculator you are using.' },
  { category: 'EMI Calculator', question: 'Is the calculator result a loan offer?', answer: 'The calculator provides an illustration based on your inputs. It is not an approval or a confirmed offer. Actual repayment amounts may differ according to the lender’s terms, fees and repayment schedule.' },
  { category: 'Support', question: 'How can I contact Krotra?', answer: 'Call +91 7051010122 or +91 9055710122, email help@krotramicroservices.com or use the Contact page to send your question.' },
  { category: 'Support', question: 'When will I receive a reply?', answer: 'Our team will review your enquiry and follow up using the contact details you provide. A fixed response time is not confirmed on this website. You can call or email if you need to follow up.' },
  { category: 'Support', question: 'Does contacting Krotra trigger a credit check?', answer: 'A general enquiry through our contact form, phone or email does not itself constitute a loan application. Ask about the lender’s assessment and consent process before proceeding with an application.' },
];
const categories = ['All Questions', ...new Set(questions.map(item => item.category))];

export default function FAQPage() {
  const { t } = useLanguage();
  const [category, setCategory] = useState('All Questions');
  const [search, setSearch] = useState('');
  const query = search.trim().toLowerCase();
  const filtered = questions.filter(item => (category === 'All Questions' || item.category === category) && `${item.question} ${item.answer} ${t(item.question)} ${t(item.answer)}`.toLowerCase().includes(query));
  return (
    <main className="faq-page">
      <section className="faq-hero responsive-banner-hero" aria-labelledby="faq-title" style={{ backgroundImage: `url(${supportBanner})` }}>
        <div className="container"><div className="faq-hero-copy">
          <span className="faq-hero-pill">We’re here to help</span>
          <h1 id="faq-title">Your Questions.<br /><span>Clear Answers.</span></h1>
          <p>Find helpful answers about loan enquiries, eligibility, documents and the next steps with Krotra.</p>
          <a className="faq-gold-button" href="#faq-questions">Explore FAQs <i className="bi bi-arrow-down" aria-hidden="true" /></a>
          <div className="faq-hero-points"><span><i className="bi bi-check-circle-fill" /> Simple guidance</span><span><i className="bi bi-chat-dots" /> Helpful support</span></div>
        </div></div>
      </section>
      <section className="faq-content-section" id="faq-questions" aria-labelledby="faq-heading">
        <div className="container">
          <div className="faq-intro"><span className="faq-eyebrow">Help & Information</span><h2 id="faq-heading">Frequently Asked Questions</h2><p>Choose a topic or search for the answer you need.</p></div>
          <label className="faq-search"><i className="bi bi-search" aria-hidden="true" /><span className="visually-hidden">Search questions and answers</span><input type="search" placeholder="Search a question, e.g. documents or EMI..." value={search} onChange={event => setSearch(event.target.value)} />{search && <button type="button" aria-label="Clear search" onClick={() => setSearch('')}><i className="bi bi-x-lg" /></button>}</label>
          <div className="faq-layout">
            <aside className="faq-sidebar"><h3>Browse Topics</h3><nav aria-label="FAQ topics">{categories.map(item => <button type="button" key={item} aria-pressed={category === item} className={category === item ? 'selected' : ''} onClick={() => setCategory(item)}>{item}<i className="bi bi-chevron-right" aria-hidden="true" /></button>)}</nav><div className="faq-sidebar-help"><i className="bi bi-headset" aria-hidden="true" /><h3>Need a little help?</h3><p>Our team can guide you with your next step.</p><Link to="/contact">Contact our team <i className="bi bi-arrow-right" /></Link></div></aside>
            <div className="faq-answers"><p className="faq-count" role="status">{filtered.length} {filtered.length === 1 ? 'answer' : 'answers'} found</p>{filtered.length ? filtered.map(item => <details className="faq-answer" key={item.question}><summary><span>{item.question}</span><i className="bi bi-plus-lg" aria-hidden="true" /></summary><p>{item.answer}</p></details>) : <div className="faq-empty"><i className="bi bi-search" aria-hidden="true" /><h3>No matching questions</h3><p>Try a different keyword or browse all topics.</p><button type="button" onClick={() => { setSearch(''); setCategory('All Questions'); }}>Show all questions</button></div>}</div>
          </div>
        </div>
      </section>
      <section className="faq-contact-section"><div className="container"><div className="faq-contact-panel"><span className="faq-contact-icon"><i className="bi bi-chat-heart" aria-hidden="true" /></span><div><h2>Still Have a Question?</h2><p>Let’s make your next step a little clearer. Get in touch with our team.</p></div><Link className="faq-gold-button" to="/contact">Get in Touch <i className="bi bi-arrow-right" /></Link></div></div></section>
    </main>
  );
}
