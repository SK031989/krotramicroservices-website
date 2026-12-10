import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import facilityImage from '../../assets/about/facility.png';
import aboutHeroBanner from '../../assets/about/about-hero-banner.png';
import ctaBackgroundImage from '../../assets/about/cta-background.jpg';
import missionMountainImage from '../../assets/about/mission-mountain.png';
import visionMountainImage from '../../assets/about/vision-mountain.png';
import simranImage from '../../assets/home/review-deepika.jpg';
import rakeshImage from '../../assets/home/hero-man.jpg';
import rahulImage from '../../assets/home/review-imran.jpg';
import nehaImage from '../../assets/home/support-woman.png';
import deepikaImage from '../../assets/home/review-deepika.jpg';
import imranImage from '../../assets/home/review-imran.jpg';
import '../../styles/about-page.css';
import surinderPortrait from '../../assets/about/surinder-portrait.png';
import simranPortrait from '../../assets/about/simran-portrait.png';
import amitPortrait from '../../assets/about/amit-portrait.png';
import nehaPortrait from '../../assets/about/neha-portrait.png';

const team = [
  { name: 'Surinder Kumar', role: 'Founder & Director', image: surinderPortrait, copy: 'Drives the overall vision and strategy of Krotra with a focus on inclusive and ethical finance.' },
  { name: 'Simran Kaur', role: 'Chief Executive Officer', image: simranPortrait, copy: 'Leads operations and program implementation, ensuring high-impact and people-centric financial services.' },
  { name: 'Amit Pangotra', role: 'Head – Finance & Compliance', image: amitPortrait, copy: 'Oversees financial management, risk, and regulatory compliance with a strong focus on transparency and governance.' },
  { name: 'Neha Sharma', role: 'Program & Partnerships Lead', image: nehaPortrait, copy: 'Builds strategic partnerships and leads community programs in women empowerment, education and livelihoods.' },
  { name: 'Deepika Verma', role: 'Community Programs Lead', image: deepikaImage, copy: 'Connects our programs with local communities and helps turn financial access into lasting opportunity.' },
  { name: 'Imran Khan', role: 'Operations Manager', image: imranImage, copy: 'Keeps our field operations simple, reliable and focused on the people we serve every day.' },
];

const Icon = ({ children }) => <span className="about-icon" aria-hidden="true">{children}</span>;

export default function AboutPage() {
  const [activeTeam, setActiveTeam] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setActiveTeam((current) => (current + 1) % 3), 4200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="about-page">
      <section className="about-mockup-hero position-relative responsive-banner-hero" aria-labelledby="about-title">
        <div className="container"><div className="about-hero">


          <div className="about-hero-grid">
            <div className="about-hero-copy">
              <p className="about-pill">About Krotra</p>

              <h1 id="about-title">About Us</h1><h2>A Trusted Partner for <span>Inclusive Financial Growth</span></h2>
              <p>Krotra Micro Service Foundation is a Section 8 not-for-profit organization
                dedicated to financial inclusion, entrepreneurship and community development
                across Jammu & Kashmir, with a focus on Kathua.
              </p>
              <div className="about-hero-actions">
                <a className="about-primary-button" href="#journey">Our Journey <span aria-hidden="true">&rarr;</span>
                </a>
                <a className="about-outline-button" href="#team">Meet Our Team</a>
              </div>
            </div>
          </div>
        </div>
        </div><div className="about-hero-art">
          <span className="about-hero-swoosh" aria-hidden="true" />
          <img src={aboutHeroBanner} alt="Krotra team member in the Krotra office" />
        </div>

      </section>

      <div className="about-content">
        <section className="about-story py-5" id="journey" aria-labelledby="journey-title">
          <div className="container"><div className="about-story-inner">
            <div className="about-story-visual">
              <img src={facilityImage} alt="Krotra Micro Service Foundation office building" />
            </div>
            <div className="about-story-copy">
              <p className="about-kicker">Our Story</p>
              <h2 id="journey-title">The Krotra Journey</h2>
              <p>Krotra Micro Service Foundation was established with a clear vision &mdash; to make financial services more accessible, responsible and people-centric. We work at the grassroots level to support individuals, families, women, small businesses and communities with reliable and affordable financial solutions, along with capacity building and livelihood support.</p>
              <div className="about-highlights">
                <span><Icon><i className="bi bi-leaf-fill" /></Icon>Inclusive Finance</span><span><Icon><i className="bi bi-people-fill" /></Icon>Community Development</span><span><Icon><i className="bi bi-bar-chart-fill" /></Icon>Sustainable Growth</span>
              </div>
            </div>
          </div></div>
        </section>

        <section className="about-values py-5" aria-label="Our mission, vision and values"><div className="container"><div className="about-values-grid"><article className="about-value-card mission" style={{ '--about-card-image': `url(${missionMountainImage})` }}><Icon><i className="bi bi-bullseye" /></Icon><div><h3>Our Mission</h3><p>To provide accessible and responsible financial support, promote livelihood opportunities and enable economic empowerment in the communities we serve.</p></div></article><article className="about-value-card vision" style={{ '--about-card-image': `url(${visionMountainImage})` }}><Icon><i className="bi bi-eye-fill" /></Icon><div><h3>Our Vision</h3><p>To build a financially inclusive and self-reliant society where every individual has the opportunity to grow with dignity.</p></div></article><article className="about-value-card values"><Icon><i className="bi bi-gem" /></Icon><div><h3>Our Values</h3><ul><li><i className="bi bi-check-circle-fill" />People First</li><li><i className="bi bi-check-circle-fill" />Transparency &amp; Trust</li><li><i className="bi bi-check-circle-fill" />Ethical Practices</li><li><i className="bi bi-check-circle-fill" />Community Impact</li><li><i className="bi bi-check-circle-fill" />Sustainable Development</li></ul></div></article></div></div></section>
        <section className="about-impact py-5" aria-label="Krotra impact statistics"><div className="container"><div className="about-impact-grid"><div><Icon><i className="bi bi-people-fill" /></Icon><strong>10,000+</strong><span>People Supported</span></div><div><Icon><i className="bi bi-wallet2" /></Icon><strong>2,500+</strong><span>Micro Loans Facilitated</span></div><div><Icon><i className="bi bi-shop" /></Icon><strong>850+</strong><span>Small Businesses Enabled</span></div><div><Icon><i className="bi bi-geo-alt-fill" /></Icon><strong>50+</strong><span>Communities Reached</span></div></div></div></section>
        <section className="about-team" id="team" aria-labelledby="team-title"><div className="container"><p className="about-kicker">Our Team</p><h2 id="team-title">Meet Our Leadership Team</h2><p className="about-section-intro">A dedicated team of professionals committed to financial inclusion and community development.</p><div className="about-team-viewport"><div className="about-team-track" style={{ '--team-index': activeTeam }}>{team.map((member, index) => <article className={`about-team-card team-card-${index + 1}`} key={member.name}><div className="about-team-card-image"><img src={member.image} alt={member.name} /></div><div className="about-team-card-body"><h3>{member.name}</h3><strong>{member.role}</strong><span className="team-linkedin">in</span><p>{member.copy}</p></div></article>)}</div></div><div className="about-slider-dots" aria-label="Team slider controls">{[0, 1, 2].map((dot) => <button type="button" key={dot} className={activeTeam === dot ? 'active' : ''} onClick={() => setActiveTeam(dot)} aria-label={`Show team slide ${dot + 1}`} />)}</div></div></section>
        <section className="about-closing"><div className="container"><div className="about-closing-inner" style={{ backgroundImage: `url(${ctaBackgroundImage})` }}><Icon><i className="bi bi-people" /></Icon><div><h2><span>Be a Part of Our Journey</span></h2><p>Partner with Krotra to create lasting financial and social impact in our communities.</p></div><Link to="/contact">Get in Touch <i className="bi bi-arrow-right" /></Link></div></div></section>
      </div>
    </main>
  );
}
