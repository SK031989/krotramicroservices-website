import { Link } from 'react-router-dom';

export default function CTASection({ icon = 'bi-hand-heart-fill', title, description, buttonText, to = '/contact', className = '', backgroundImage }) {
  return (
    <section className={`common-cta ${backgroundImage ? 'common-cta-with-image' : ''} ${className}`.trim()} style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : undefined}>
      <div className="container">
        <div className="common-cta-content">

        
      
      {!backgroundImage && <div className="common-cta-icon" aria-hidden="true"><i className={`bi ${icon}`} /></div>}
      <div className="common-cta-copy">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <Link className="common-cta-button" to={to}>{buttonText} <i className="bi bi-arrow-right" /></Link>
    </div>
    </div>
    </section>
  );
}
