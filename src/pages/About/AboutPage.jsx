import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import facilityImage from '../../assets/about/facility.webp';
import aboutHeroBanner from '../../assets/about/about-hero-banner.webp';
import ctaBackgroundImage from '../../assets/about/cta-background.webp';
import missionMountainImage from '../../assets/about/mission-mountain.webp';
import visionMountainImage from '../../assets/about/vision-mountain.webp';
import simranImage from '../../assets/home/review-deepika.webp';
import rakeshImage from '../../assets/home/hero-man.webp';
import rahulImage from '../../assets/home/review-imran.webp';
import nehaImage from '../../assets/home/support-woman.webp';
import deepikaImage from '../../assets/home/review-deepika.webp';
import imranImage from '../../assets/home/review-imran.webp';
import '../../styles/about-page.css';

import ownerPortrait from '../../assets/about/company-owner-formal-v2.webp';
import teamPortrait2 from '../../assets/about/team-member-2-formal.webp';
import teamPortrait3 from '../../assets/about/team-member-3-formal.webp';
import teamPortrait4 from '../../assets/about/team-member-4-formal.webp';
import teamPortrait5 from '../../assets/about/team-member-5-formal.webp';

const team = [
  { name: 'Neeraj Krotra', role: 'Co-Founder', image: ownerPortrait, copy: 'Guides Krotra?s vision and growth, with a focus on financial inclusion, responsible service and community development.' },
  { name: 'Satinder kour', role: 'Sale Manager', image: teamPortrait2, copy: 'Supports customer enquiries, explains available services and coordinates with the team to help customers take the next step.' },
  { name: 'Davinder kumar', role: 'Junior Collection Collector', image: teamPortrait3, copy: 'Assists with payment follow-ups, maintains collection records and helps customers with routine repayment queries under senior guidance.' },
  { name: 'Suraj parkash', role: 'Admin', image: teamPortrait4, copy: 'Coordinates day-to-day office administration, documentation and internal communication to keep team operations organised.' },
  { name: 'Raman kunar', role: 'Senior Collection Collector', image: teamPortrait5, copy: 'Coordinates collection follow-ups, reviews payment records and guides junior staff in clear and respectful customer communication.' },
];

const Icon = ({ children }) => <span className="about-icon" aria-hidden="true">{children}</span>;

export default function AboutPage() {
  const [activeTeam, setActiveTeam] = useState(0);
  const [visibleTeam, setVisibleTeam] = useState(() => window.innerWidth <= 480 ? 1 : window.innerWidth <= 991 ? 2 : 4);
  const teamTouch = useRef(null);
  const slideCount = Math.max(1, team.length - visibleTeam + 1);

  useEffect(() => {
    const updateVisibleTeam = () => {
      setVisibleTeam(window.innerWidth <= 480 ? 1 : window.innerWidth <= 991 ? 2 : 4);
      setActiveTeam(0);
    };
    window.addEventListener('resize', updateVisibleTeam);
    return () => window.removeEventListener('resize', updateVisibleTeam);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!teamTouch.current) setActiveTeam((current) => (current + 1) % slideCount);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [slideCount, activeTeam]);

  const handleTeamTouchStart = (event) => {
    teamTouch.current = event.touches.length === 1
      ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
      : null;
  };

  const handleTeamTouchEnd = (event) => {
    const start = teamTouch.current;
    teamTouch.current = null;
    if (!start || event.touches.length > 0) return;

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) < 40 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

    setActiveTeam((current) => Math.max(0, Math.min(slideCount - 1, current + (deltaX < 0 ? 1 : -1))));
  };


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
          <img decoding="async" src={aboutHeroBanner} alt="Krotra team member in the Krotra office" />
        </div>

      </section>

      <div className="about-content">
        <section className="about-story py-5" id="journey" aria-labelledby="journey-title">
          <div className="container"><div className="about-story-inner">
            <div className="about-story-visual">
              <img decoding="async" src={facilityImage} alt="Krotra Micro Service Foundation office building" />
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

        <section className="about-owner" aria-labelledby="owner-title">
          <div className="container">
            <div className="about-owner-inner">
              <figure className="about-owner-portrait">
                <img src={ownerPortrait} alt="Neeraj Krotra, co-founder of Krotra Micro Service Foundation" width="1086" height="1448" loading="lazy" decoding="async" />
                <figcaption><span>Co-Founder</span><strong>Neeraj Krotra</strong></figcaption>
              </figure>
              <div className="about-owner-copy">
                <p className="about-kicker">The People Behind Krotra</p>
                <h2 id="owner-title">Building Opportunities.<br />Growing Together.</h2>
                <p>Krotra Micro Service Foundation is a Section 8 not-for-profit organisation focused on financial inclusion, entrepreneurship and community development in Jammu &amp; Kashmir, with a special focus on Kathua.</p>
                <p>Our co-founder and team share a commitment to making financial services more accessible and people-centric. Our work centres on individuals, families, women and small businesses, with an emphasis on responsible financial support and livelihood opportunities.</p>
                <ul className="about-owner-priorities">
                  <li><i className="bi bi-check-circle-fill" aria-hidden="true" /> Financial inclusion and responsible support</li>
                  <li><i className="bi bi-check-circle-fill" aria-hidden="true" /> Entrepreneurship and community development</li>
                  <li><i className="bi bi-check-circle-fill" aria-hidden="true" /> Transparency, trust and respect for people</li>
                </ul>
                <div className="about-owner-location"><i className="bi bi-geo-alt" aria-hidden="true" /><span>Ward No. 09, Near TDS College, Kathua ? 184101, India.</span></div>
                <Link className="about-primary-button" to="/contact">Connect With Us <i className="bi bi-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
          </div>
        </section>

        <section className="about-values py-5" aria-label="Our mission, vision and values"><div className="container"><div className="about-values-grid"><article className="about-value-card mission" style={{ '--about-card-image': `url(${missionMountainImage})` }}><Icon><i className="bi bi-bullseye" /></Icon><div><h3>Our Mission</h3><p>To provide accessible and responsible financial support, promote livelihood opportunities and enable economic empowerment in the communities we serve.</p></div></article><article className="about-value-card vision" style={{ '--about-card-image': `url(${visionMountainImage})` }}><Icon><i className="bi bi-eye-fill" /></Icon><div><h3>Our Vision</h3><p>To build a financially inclusive and self-reliant society where every individual has the opportunity to grow with dignity.</p></div></article><article className="about-value-card values"><Icon><i className="bi bi-gem" /></Icon><div><h3>Our Values</h3><ul><li><i className="bi bi-check-circle-fill" />People First</li><li><i className="bi bi-check-circle-fill" />Transparency &amp; Trust</li><li><i className="bi bi-check-circle-fill" />Ethical Practices</li><li><i className="bi bi-check-circle-fill" />Community Impact</li><li><i className="bi bi-check-circle-fill" />Sustainable Development</li></ul></div></article></div></div></section>
        <section className="about-impact py-5" aria-label="Krotra impact statistics"><div className="container"><div className="about-impact-grid"><div><Icon><i className="bi bi-people-fill" /></Icon><strong>10,000+</strong><span>People Supported</span></div><div><Icon><i className="bi bi-wallet2" /></Icon><strong>2,500+</strong><span>Micro Loans Facilitated</span></div><div><Icon><i className="bi bi-shop" /></Icon><strong>850+</strong><span>Small Businesses Enabled</span></div><div><Icon><i className="bi bi-geo-alt-fill" /></Icon><strong>50+</strong><span>Communities Reached</span></div></div></div></section>
        <section className="about-team" id="team" aria-labelledby="team-title"><div className="container"><p className="about-kicker">Our Team</p><h2 id="team-title">Meet Our Leadership Team</h2><p className="about-section-intro">A dedicated team of professionals committed to financial inclusion and community development.</p><div className="about-team-viewport" onTouchStart={handleTeamTouchStart} onTouchEnd={handleTeamTouchEnd} onTouchCancel={() => { teamTouch.current = null; }}><div className="about-team-track" style={{ '--team-index': activeTeam, '--team-visible': visibleTeam }}>{team.map((member, index) => <article className={`about-team-card team-card-${index + 1}`} key={member.name}><div className="about-team-card-image"><img src={member.image} alt={member.name} loading="lazy" decoding="async" /></div><div className="about-team-card-body"><h3>{member.name}</h3>{member.role && <strong>{member.role}</strong>}{member.copy && <p>{member.copy}</p>}</div></article>)}</div></div><div className="about-slider-dots" aria-label="Team slider controls">{Array.from({ length: slideCount }, (_, dot) => dot).map((dot) => <button type="button" key={dot} className={activeTeam === dot ? 'active' : ''} onClick={() => setActiveTeam(dot)} aria-label={`Show team slide ${dot + 1}`} />)}</div></div></section>
        <section className="about-closing"><div className="container"><div className="about-closing-inner" style={{ backgroundImage: `url(${ctaBackgroundImage})` }}><Icon><i className="bi bi-people" /></Icon><div><h2><span>Be a Part of Our Journey</span></h2><p>Partner with Krotra to create lasting financial and social impact in our communities.</p></div><Link to="/contact">Get in Touch <i className="bi bi-arrow-right" /></Link></div></div></section>
      </div>
    </main>
  );
}
