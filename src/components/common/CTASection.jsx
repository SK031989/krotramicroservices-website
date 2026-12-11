import { Link } from 'react-router-dom';
import defaultCtaBackground from '../../assets/about/cta-background.webp';

export default function CTASection({ icon = 'bi-hand-heart-fill', title, description, buttonText, to = '/contact', className = '', backgroundImage = defaultCtaBackground }) {
  return (
    <section className={`common-cta ${backgroundImage ? 'common-cta-with-image' : ''} ${className}`.trim()} style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : undefined}>
      <div className="container">
        <div className="common-cta-content">

        
      <div className="common-cta-copy d-flex gap-3 align-items-center text-center">
          <div className="common-cta-icon" aria-hidden="true"><i className={`bi ${icon}`} /></div>
            <div className="w-auto text-start">
              <h2>{title}</h2>
              <p>{description}</p>
            </div>
        </div>
  
      <Link className="common-cta-button" to={to}>{buttonText} <i className="bi bi-arrow-right" /></Link>
    </div>
    </div>
    </section>
  );
}
