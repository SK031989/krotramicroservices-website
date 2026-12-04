import '../../styles/blog-page.css';

const posts = [
  ['Financial Literacy', 'Simple ways to plan your borrowing and repayment with confidence.'],
  ['Women Entrepreneurship', 'Practical support ideas for women building sustainable businesses.'],
  ['Rural Growth', 'How accessible finance can strengthen local livelihoods and communities.'],
];

export default function BlogPage() {
  return <main className="blog-page"><section className="blog-hero"><div className="blog-container"><p className="blog-eyebrow">Krotra Insights</p><h1>Ideas for a stronger financial future</h1><p>Helpful guidance, stories and updates from the Krotra community.</p></div></section><section className="blog-container blog-grid">{posts.map(([title, copy]) => <article className="blog-card" key={title}><span className="blog-card-icon"><i className="bi bi-journal-text" /></span><h2>{title}</h2><p>{copy}</p><button type="button">Read more <i className="bi bi-arrow-right" /></button></article>)}</section></main>;
}
