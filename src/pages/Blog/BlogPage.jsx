import { Link } from 'react-router-dom';
import { posts } from './posts.js';
import heroImage from '../../assets/hero/blog-krotra-insights.webp';
import '../../styles/blog-page.css';

export default function BlogPage() {
  return (
    <main className="blog-page">
      <section className="blog-hero responsive-banner-hero" aria-labelledby="blog-title">
        <img decoding="async" className="blog-hero-image" src={heroImage} alt="" fetchPriority="high" />
        <div className="container">
          <div className="blog-hero-copy">
            <p className="blog-eyebrow">Krotra Insights</p>
            <h1 id="blog-title">Ideas for a stronger <span>financial future</span></h1>
            <p>Helpful guidance, stories and updates from the Krotra community.</p>
          </div>
        </div>
      </section>
      <section className="blog-posts" aria-labelledby="blog-posts-title">
        <div className="container">
          <h2 id="blog-posts-title">Explore our articles</h2>
          <div className="blog-grid">
            {posts.map((post) => <BlogCard key={post.slug} post={post} />)}
          </div>
        </div>
      </section>
    </main>
  );
}

export function BlogCard({ post }) {
  return (
    <article className="blog-card">
      <img decoding="async" src={post.image} alt="" style={{ objectPosition: post.imagePosition }} loading="lazy" />
      <div className="blog-card-body">
        <p className="blog-eyebrow">{post.category}</p>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <Link className="blog-link" to={`/blog/${post.slug}`} aria-label={`Read more about ${post.title}`}>
          Read more <i className="bi bi-arrow-right" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
