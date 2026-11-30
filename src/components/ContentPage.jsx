import { Link } from 'react-router-dom';

export default function ContentPage({ eyebrow, title, intro, children }) {
  return (
    <main className="container content-page page">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><span>{title}</span></nav>
      <header className="content-hero">
        <div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="content-intro">{intro}</p></div>
        <div className="content-hero-art" aria-hidden="true"><span>k</span><i /><b /></div>
      </header>
      <div className="content-body">{children}</div>
    </main>
  );
}
