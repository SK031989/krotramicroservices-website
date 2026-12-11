import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BlogCard } from './BlogPage.jsx';
import { posts } from './posts.js';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

function BackToBlog() {
  return <Link className="blog-link" to="/blog"><i className="bi bi-arrow-left" aria-hidden="true" />Back to blog</Link>;
}

export default function BlogDetailPage() {
  const { language, t } = useLanguage();
  const { slug } = useParams();
  const heading = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [slug]);
  const post = posts.find((entry) => entry.slug === slug);

  useEffect(() => {
    document.title = t(post ? `${post.title} | Blog | Krotra` : 'Article Not Found | Blog | Krotra');
  }, [post, language]);

  if (!post) {
    return (
      <main className="blog-page blog-posts">
        <section aria-labelledby="blog-missing-title">
          <div className="container">
            <h1 ref={heading} tabIndex={-1} id="blog-missing-title">Article not found</h1>
            <BackToBlog />
          </div>
        </section>
      </main>
    );
  }

  const relatedPosts = posts.filter((entry) => entry.slug !== slug);

  return (
    <main className="blog-page">
      <section className="blog-detail-hero" aria-labelledby="blog-article-title">
        <div className="container">
          <BackToBlog />
          <div className="blog-detail-heading">
            <p className="blog-eyebrow">{post.category}</p>
            <h1 ref={heading} tabIndex={-1} id="blog-article-title">{post.title}</h1>
            <p>{post.excerpt}</p>
          </div>
        </div>
      </section>

      <section className="blog-article-section" aria-labelledby="blog-article-title">
        <div className="container">
          <article className="blog-article">
            <img decoding="async" src={post.image} alt="" style={{ objectPosition: post.imagePosition }} fetchPriority="high" />
            <div className="blog-article-copy">
              {post.sections.map(({ heading, text }) => (
                <div key={heading}>
                  <h2>{heading}</h2>
                  <p>{text}</p>
                </div>
              ))}
              <Link className="blog-button" to={post.action.to}>{post.action.label}<i className="bi bi-arrow-right" aria-hidden="true" /></Link>
            </div>
          </article>
        </div>
      </section>

      <section className="blog-posts" aria-labelledby="blog-related-title">
        <div className="container">
          <h2 id="blog-related-title">Related articles</h2>
          <div className="blog-grid blog-related-grid">
            {relatedPosts.map((entry) => <BlogCard key={entry.slug} post={entry} />)}
          </div>
        </div>
      </section>
    </main>
  );
}
