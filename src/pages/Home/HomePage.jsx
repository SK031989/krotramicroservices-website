import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import homeLoanImage from '../../assets/hero/home-loan-scene.png';
import carLoanImage from '../../assets/hero/car-loan-scene.png';
import weddingLoanImage from '../../assets/hero/wedding-loan-scene.png';
import personalLoanImage from '../../assets/hero/personal-loan-scene.png';
import homeCardImage from '../../assets/home/home-card.png';
import carCardImage from '../../assets/home/car-card.png';
import personalCardImage from '../../assets/home/personal-card.png';
import businessCardImage from '../../assets/home/business-card.png';
import supportWomanImage from '../../assets/home/support-woman.png';
import reviewAnitaImage from '../../assets/home/review-anita.png';
import reviewSimranImage from '../../assets/home/review-simran.png';
import reviewRahulImage from '../../assets/home/review-rahul.png';
import reviewNehaImage from '../../assets/home/review-neha.png';
import partnerSbiImage from '../../assets/home/partner-sbi.png';
import partnerHdfcImage from '../../assets/home/partner-hdfc.png';
import partnerIciciImage from '../../assets/home/partner-icici.png';
import partnerAxisImage from '../../assets/home/partner-axis.png';
import partnerKotakImage from '../../assets/home/partner-kotak.png';
import partnerPnbImage from '../../assets/home/partner-pnb.png';
import '../../styles/home-hero.css';
import '../../styles/home-sections.css';

const heroSlides = [
  {
    id: 'home',
    label: 'Home Loan',
    heading: 'Find a place to call',
    highlight: 'home.',
    copy: 'Explore home loan options for your plans and learn what to consider before taking the next step.',
    action: 'Explore Home Loans',
    secondaryAction: 'See how it works',
    features: ['Competitive Interest Rates', 'Quick Approval', 'Trusted Support', 'Secure & Transparent'],
    tagline: 'Your Dream Home... Our Support...',
    image: homeLoanImage,
  },
  {
    id: 'car',
    label: 'Car Loan',
    heading: 'Drive Your Dream',
    highlight: 'Car',
    copy: 'Get a Car Loan with easy process, attractive interest rates and flexible repayment options.',
    action: 'Apply for Car Loan',
    secondaryAction: 'Learn More',
    features: ['Quick Approval', 'Attractive Interest Rate', 'Flexible Repayment', '100% Secure'],
    tagline: 'Your Dream Drive Starts Here...',
    image: carLoanImage,
  },
  {
    id: 'wedding',
    label: 'Wedding Loan',
    heading: 'Make Your Dream Wedding',
    highlight: 'a Reality',
    copy: 'Get easy and affordable Wedding Loan to plan your special day without financial worries.',
    action: 'Apply for Wedding Loan',
    secondaryAction: 'Learn More',
    features: ['Quick Approval', 'Attractive Interest Rate', 'Flexible Repayment', '100% Secure'],
    tagline: 'Because Every Celebration Matters...',
    image: weddingLoanImage,
  },
  {
    id: 'personal',
    label: 'Personal Loan',
    heading: 'Turn Your Dreams',
    highlight: 'Into Reality',
    copy: 'Get quick and easy Personal Loan with flexible terms and minimal documentation.',
    action: 'Apply for Personal Loan',
    secondaryAction: 'Learn More',
    features: ['Quick Approval', 'Low Interest Rate', 'Flexible Repayment', '100% Secure'],
    tagline: 'Trusted by Thousands. Your Financial Partner.',
    image: personalLoanImage,
  },
];

const loanOptions = [
  { title: 'Home Loan', copy: 'Own your dream home with easy loan options.', image: homeCardImage, alt: 'A modern home with a green lawn', tone: 'home' },
  { title: 'Car Loan', copy: 'Drive your dream car with smart financing.', image: carCardImage, alt: 'A silver car on a tree-lined road', tone: 'car' },
  { title: 'Personal Loan', copy: 'Meet your personal needs with flexible finance.', image: personalCardImage, alt: 'A man holding a phone and smiling', tone: 'personal' },
  { title: 'Business Loan', copy: 'Grow your business with reliable financial support.', image: businessCardImage, alt: 'A business owner in an office', tone: 'business' },
];

const whyChoose = [
  ['%', 'Competitive Interest Rates', 'Attractive and transparent rates.'],
  ['↯', 'Quick & Simple Process', 'Hassle-free application and faster decisions.'],
  ['✓', 'Secure & Reliable', 'Your data and documents are kept safe.'],
  ['♧', 'Dedicated Support', 'Get help at every step of your loan journey.'],
];

const steps = [
  ['▤', '1. Apply Online', 'Fill in a simple application with basic details.'],
  ['●', '2. Get Verified', 'Our team reviews your details for accurate information.'],
  ['▣', '3. Loan Approval', 'Receive approval with suitable terms.'],
  ['↗', '4. Get Disbursed', 'Amount is transferred to your account quickly.'],
];

const reviews = [
  { quote: 'Smooth and transparent process. I got my home loan approved quickly.', name: 'Anita Sharma', product: 'Home Loan Customer', image: reviewAnitaImage },
  { quote: 'Great support and competitive interest rates. Highly recommended!', name: 'Simran Kaur', product: 'Personal Loan Customer', image: reviewSimranImage },
  { quote: 'The team was very helpful throughout my car loan journey.', name: 'Rahul Verma', product: 'Car Loan Customer', image: reviewRahulImage },
  { quote: 'Hassle-free process for my wedding loan. Truly a supportive team.', name: 'Neha Thakur', product: 'Wedding Loan Customer', image: reviewNehaImage },
];

const partners = [
  ['SBI', partnerSbiImage],
  ['HDFC Bank', partnerHdfcImage],
  ['ICICI Bank', partnerIciciImage],
  ['Axis Bank', partnerAxisImage],
  ['Kotak Mahindra Bank', partnerKotakImage],
  ['PNB', partnerPnbImage],
];

function calculateEmi(amount, months, annualRate) {
  const monthlyRate = annualRate / 1200;

  if (monthlyRate === 0) return Math.round(amount / months);

  const rateFactor = (1 + monthlyRate) ** months;
  return Math.round((amount * monthlyRate * rateFactor) / (rateFactor - 1));
}

export default function HomePage() {
  const [amount, setAmount] = useState(500000);
  const [months, setMonths] = useState(8);
  const [interestRate, setInterestRate] = useState(10.5);
  const [activeSlide, setActiveSlide] = useState(0);
  const [reviewOffset, setReviewOffset] = useState(0);
  const slide = heroSlides[activeSlide];
  const featureSymbols = ['⌂', '↯', '♧', '✓'];
  const monthlyEmi = calculateEmi(amount, months, interestRate);
  const totalRepayment = monthlyEmi * months;

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % heroSlides.length);
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, []);

  const goToSlide = (index) => {
    setActiveSlide((index + heroSlides.length) % heroSlides.length);
  };
  return (
    <main className="home-page">
      <section className="hero home-hero" aria-roledescription="carousel" aria-label="Loan options">
        <div className="home-hero-inner container">
          <div className="hero-content home-hero-content" key={slide.id} aria-live="polite">
            <p className="eyebrow"><span className="eyebrow-dot" /> {slide.label}</p>
            <h1>{slide.heading} <em>{slide.highlight}</em></h1>
            <p className="hero-copy">{slide.copy}</p>
            <ul className="hero-feature-list">
              {slide.features.map((feature, index) => (
                <li key={feature}>
                  <span className="hero-feature-icon" aria-hidden="true">{featureSymbols[index]}</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <div className="actions">
              <Link className="button button-primary" to="/loan-products">{slide.action} <span aria-hidden="true">→</span></Link>
              <Link className="button button-secondary" to="/how-it-works">{slide.secondaryAction} <span aria-hidden="true">→</span></Link>
            </div>
            <p className="hero-tagline">{slide.tagline}</p>
            <div className="hero-slider-controls" aria-label="Choose a loan slide">
              <button type="button" className="hero-slider-arrow" onClick={() => goToSlide(activeSlide - 1)} aria-label="Previous loan slide">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
              </button>
              <div className="hero-slider-dots" role="group" aria-label="Loan slides">
                {heroSlides.map((item, index) => (
                  <button
                    type="button"
                    key={item.id}
                    className={index === activeSlide ? 'hero-slider-dot active' : 'hero-slider-dot'}
                    onClick={() => goToSlide(index)}
                    aria-label={`Show ${item.label} slide`}
                    aria-pressed={index === activeSlide}
                  />
                ))}
              </div>
              <button type="button" className="hero-slider-arrow" onClick={() => goToSlide(activeSlide + 1)} aria-label="Next loan slide">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
              </button>
              <span className="hero-slide-count" aria-hidden="true">0{activeSlide + 1} / 0{heroSlides.length}</span>
            </div>
          </div>

          <div className={`hero-art home-hero-art home-hero-art-${slide.id}`}>
            <img key={slide.id} className="home-hero-image" src={slide.image} alt={slide.label} />
          </div>
        </div>
      </section>

      <section className="home-solutions-section" aria-labelledby="home-solutions-title">
        <div className="container home-sections-container">
          <div className="home-section-heading">
            <div>
              <p className="eyebrow">Our Loan Solutions</p>
              <h2 id="home-solutions-title">Financial Support for Every Life <span>Plan</span></h2>
            </div>
            <Link className="home-section-link" to="/loan-products">Explore All Loan Options <span aria-hidden="true">→</span></Link>
          </div>
          <div className="home-loan-grid">
            {loanOptions.map((loan) => (
              <article className={`home-loan-card home-loan-card-${loan.tone}`} key={loan.title}>
                <div className="card-img">

                <img className="home-loan-card-image" src={loan.image} alt={loan.alt} />
                </div>
                <div className="home-loan-card-content">
                  <h3>{loan.title}</h3>
                  <p>{loan.copy}</p>
                  <Link to="/loan-products" className="home-apply-link">Apply Now <span aria-hidden="true">→</span></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-finance-section" aria-label="EMI calculator and Krotra benefits">
        <div className="container home-sections-container home-finance-grid">
          <div className="home-emi-card">
            <div className="home-emi-heading">
              <span className="home-emi-icon" aria-hidden="true">▦</span>
              <div>
                <h2>EMI Calculator</h2>
                <p>Adjust your amount and repayment term.</p>
              </div>
            </div>
            <div className="home-emi-ranges">
              <div className="home-emi-range-group">
                <div className="home-emi-range-labels">
                  <label htmlFor="home-loan-amount">Loan Amount</label>
                  <output htmlFor="home-loan-amount" aria-live="polite">₹{amount.toLocaleString('en-IN')}</output>
                </div>
                <input
                  className="home-emi-range"
                  id="home-loan-amount"
                  type="range"
                  min="100000"
                  max="4000000"
                  step="25000"
                  value={amount}
                  style={{ '--range-progress': `${((amount - 100000) / 3900000) * 100}%` }}
                  onChange={(event) => setAmount(Number(event.target.value))}
                  aria-valuetext={`₹${amount.toLocaleString('en-IN')}`}
                />
                <div className="home-emi-range-limits"><span>₹1,00,000</span><span>₹40,00,000</span></div>
              </div>

              <div className="home-emi-range-group">
                <div className="home-emi-range-labels">
                  <label htmlFor="home-loan-tenure">Loan Tenure</label>
                  <output htmlFor="home-loan-tenure" aria-live="polite">{months} {months === 1 ? 'Month' : 'Months'}</output>
                </div>
                <input
                  className="home-emi-range"
                  id="home-loan-tenure"
                  type="range"
                  min="1"
                  max="12"
                  step="1"
                  value={months}
                  style={{ '--range-progress': `${((months - 1) / 11) * 100}%` }}
                  onChange={(event) => setMonths(Number(event.target.value))}
                  aria-valuetext={`${months} ${months === 1 ? 'month' : 'months'}`}
                />
                <div className="home-emi-range-limits"><span>1 Month</span><span>12 Months</span></div>
              </div>
            </div>

            <div className="home-emi-summary" aria-live="polite">
              <div className="home-emi-summary-row"><span>Pay Monthly</span><strong>₹{monthlyEmi.toLocaleString('en-IN')}</strong></div>
              <div className="home-emi-summary-row"><span>Term of Use</span><strong>{months} {months === 1 ? 'Month' : 'Months'}</strong></div>
              <div className="home-emi-summary-row"><span>Total Pay Back</span><strong>₹{totalRepayment.toLocaleString('en-IN')}</strong></div>
              <Link className="home-emi-apply" to="/loan-products">Apply For Loan <span aria-hidden="true">→</span></Link>
              <p className="home-emi-disclaimer">Estimate at {interestRate}% p.a. Actual rates and terms may vary.</p>
            </div>
          </div>

          <div className="home-why-card">
            <div className="home-why-content">
              <h2>Why Choose <span>Krotra?</span></h2>
              <ul>
                {whyChoose.map(([icon, title, copy]) => (
                  <li key={title}>
                    <span className="home-why-icon" aria-hidden="true">{icon}</span>
                    <span><strong>{title}</strong><small>{copy}</small></span>
                  </li>
                ))}
              </ul>
            </div>
            <img className="home-why-image" src={supportWomanImage} alt="Krotra customer support representative" />
          </div>
        </div>
      </section>

      <section className="home-process-section" aria-labelledby="home-process-title">
        <div className="container home-process-bar">
          <div className="home-process-intro">
            <h2 id="home-process-title">A Simple<br />Loan Process</h2>
            <p>Get your loan in a few easy steps.</p>
          </div>
          <ol className="home-process-steps">
            {steps.map(([icon, title, copy]) => (
              <li key={title}>
                <span className="home-process-icon" aria-hidden="true">{icon}</span>
                <span><strong>{title}</strong><small>{copy}</small></span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-reviews-section" aria-labelledby="home-reviews-title">
        <div className="container home-sections-container">
          <div className="home-reviews-heading">
            <p className="eyebrow">Customer Reviews</p>
            <h2 id="home-reviews-title">What Our Customers Say</h2>
            <p>Real experiences from people who have trusted Krotra for their financial needs.</p>
          </div>
          <div className="home-reviews-row">
            <button type="button" className="home-review-arrow" aria-label="Previous reviews" onClick={() => setReviewOffset((reviewOffset + reviews.length - 1) % reviews.length)}>‹</button>
            <div className="home-review-grid">
              {reviews.map((_, index) => {
                const review = reviews[(index + reviewOffset) % reviews.length];
                return (
                  <article className="home-review-card" key={review.name}>
                    <span className="home-review-quote" aria-hidden="true">“</span>
                    <p className="home-review-copy">“{review.quote}”</p>
                    <span className="home-review-stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>
                    <div className="home-review-author">
                      <img src={review.image} alt="" />
                      <span><strong>{review.name}</strong><small>{review.product}</small></span>
                    </div>
                  </article>
                );
              })}
            </div>
            <button type="button" className="home-review-arrow" aria-label="Next reviews" onClick={() => setReviewOffset((reviewOffset + 1) % reviews.length)}>›</button>
          </div>
        </div>
      </section>

      <section className="home-partners-section" aria-labelledby="home-partners-title">
        <div className="container home-sections-container">
          <div className="home-partners-heading">
            <p className="eyebrow">Our Partners</p>
            <h2 id="home-partners-title">Trusted Financial Partners</h2>
            <p>We work with leading financial institutions to bring you better loan options and services.</p>
          </div>
          <div className="home-partner-grid">
            <div className="home-partner-track">
              {[0, 1].map((copy) => (
                <div className="home-partner-group" key={`partner-group-${copy}`} aria-hidden={copy === 1}>
                  {partners.map(([name, image]) => (
                    <div className="home-partner-logo" key={name}>
                      <img src={image} alt={name} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
