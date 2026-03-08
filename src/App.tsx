import { useState, useEffect } from 'react';
import './App.css';
import {
  ShoppingBag, Search, User, ArrowRight,
  Menu, X, ChevronRight
} from 'lucide-react';

const products = [
  {
    name: 'The Classic Timepiece',
    price: '$450.00',
    tag: 'Bestseller',
    img: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2080&auto=format&fit=crop',
  },
  {
    name: 'Signature Billfold',
    price: '$185.00',
    tag: 'New',
    img: 'https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=1974&auto=format&fit=crop',
  },
  {
    name: 'Glow Boosting Serum',
    price: '$98.00',
    tag: 'Popular',
    img: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?q=80&w=1974&auto=format&fit=crop',
  },
  {
    name: 'Hydrating Face Mist',
    price: '$48.00',
    tag: '',
    img: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=1976&auto=format&fit=crop',
  },
];

const blogPosts = [
  {
    title: 'The Art of Personalized Gifting',
    date: 'March 2, 2026',
    category: 'Gifting',
    img: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=2040&auto=format&fit=crop',
  },
  {
    title: 'Luxury Skincare: A Complete Guide',
    date: 'February 18, 2026',
    category: 'Beauty',
    img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=2080&auto=format&fit=crop',
  },
  {
    title: 'Sustainable Luxury: Our Journey',
    date: 'January 30, 2026',
    category: 'Sustainability',
    img: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=2080&auto=format&fit=crop',
  },
];

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.querySelector('.navbar');
      if (window.scrollY > 40) {
        navbar?.classList.add('scrolled');
      } else {
        navbar?.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      {/* Promotional Top Bar */}
      <div className="top-bar">
        <p>Free shipping on orders over $75 · <a href="#">Shop Now <ArrowRight size={12} /></a></p>
      </div>

      {/* Navigation */}
      <nav className="navbar">
        <div className="container nav-container">
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <div className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            <a href="#products">Shop</a>
            <a href="#collections">Collections</a>
            <a href="#blog">Journal</a>
            <a href="#about">About</a>
          </div>

          <a href="#" className="logo animate-fade-in">Aura</a>

          <div className="nav-actions animate-fade-in delay-100">
            <button className="icon-btn" aria-label="Search"><Search size={19} /></button>
            <button className="icon-btn" aria-label="Account"><User size={19} /></button>
            <button className="icon-btn cart-btn" aria-label="Cart">
              <ShoppingBag size={19} />
              <span className="cart-count">2</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-container">
          {/* Left: Text + CTA */}
          <div className="hero-left animate-fade-in delay-100">
            <span className="hero-eyebrow">Natural &amp; Personalized</span>
            <h1 className="hero-title">Beauty<br />Meets<br />Luxury</h1>
            <p className="hero-subtitle">
              Discover our curated collection of premium skincare and beauty gifts,
              personalized for the ones you love.
            </p>
            <div className="hero-actions">
              <button className="btn-primary">Shop Collection</button>
              <a href="#about" className="hero-link">
                Learn More <ArrowRight size={15} />
              </a>
            </div>
          </div>

          {/* Center: Main product image */}
          <div className="hero-center animate-fade-in delay-200">
            <div className="hero-image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=1976&auto=format&fit=crop"
                alt="Luxury Beauty Gift"
                className="hero-image"
              />
            </div>
          </div>

          {/* Right: Featured card + badge */}
          <div className="hero-right animate-fade-in delay-300">
            <div className="featured-card">
              <img
                src="https://images.unsplash.com/photo-1556228578-8c89e6adf883?q=80&w=1974&auto=format&fit=crop"
                alt="Nature Drop – Hydrating Face Mist"
                className="featured-card-img"
              />
              <div className="featured-card-body">
                <p className="featured-card-label">The Ultimate Collection</p>
                <h4 className="featured-card-title">Nature Drop – Hydrating Face Mist</h4>
                <p className="featured-card-price">$48.00</p>
                <a href="#products" className="featured-card-link">
                  Shop Now <ChevronRight size={13} />
                </a>
              </div>
            </div>

            <div className="hero-badge">
              <span className="badge-icon">✦</span>
              <p>Shine Shot – Glow Boosting Serum</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products" id="products">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Products</h2>
            <p className="section-subtitle">Your Glow, Our Craft</p>
          </div>

          <div className="products-grid">
            {products.map((product, i) => (
              <div key={i} className="product-card">
                {product.tag && <span className="product-tag">{product.tag}</span>}
                <div className="product-image-container">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="product-image"
                  />
                </div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-price">{product.price}</p>
                  <button className="btn-add">Customize →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="promo-banner" id="collections">
        <div className="container promo-content">
          <div className="promo-text">
            <h2>The Ultimate Skincare Collection</h2>
            <p>
              Discover our best-selling personalized luxury sets, crafted for every skin type
              and every special occasion.
            </p>
            <button className="btn-light">Shop the Collection</button>
          </div>
          <div className="promo-image">
            <img
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=2080&auto=format&fit=crop"
              alt="Skincare Collection"
            />
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="blog" id="blog">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Latest Insights</h2>
            <p className="section-subtitle">From the Journal</p>
          </div>

          <div className="blog-grid">
            {blogPosts.map((post, i) => (
              <div key={i} className="blog-card">
                <div className="blog-image-container">
                  <img src={post.img} alt={post.title} className="blog-image" />
                </div>
                <div className="blog-info">
                  <span className="blog-category">{post.category}</span>
                  <h3 className="blog-title">{post.title}</h3>
                  <p className="blog-date">{post.date}</p>
                  <a href="#" className="blog-link">Read More <ArrowRight size={13} /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="about">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#" className="footer-logo">AURA</a>
              <p className="footer-desc">
                Elevating the standard of personal gifting. Pieces designed to capture moments and define legacies.
              </p>
              <div className="social-links">
                <a href="#" className="social-icon" aria-label="Instagram">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>
                </a>
                <a href="#" className="social-icon" aria-label="Facebook">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href="#" className="social-icon" aria-label="X (Twitter)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
              </div>
            </div>

            <div className="footer-col">
              <h4 className="footer-heading">Shop</h4>
              <ul className="footer-links">
                <li><a href="#">Skincare</a></li>
                <li><a href="#">Gift Sets</a></li>
                <li><a href="#">Personalized</a></li>
                <li><a href="#">Corporate Gifting</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-heading">Help</h4>
              <ul className="footer-links">
                <li><a href="#">Track Order</a></li>
                <li><a href="#">Personalization Guide</a></li>
                <li><a href="#">Shipping &amp; Returns</a></li>
                <li><a href="#">Contact Us</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-heading">Newsletter</h4>
              <p className="footer-newsletter-desc">
                Subscribe for exclusive offers and new arrivals.
              </p>
              <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Your email address"
                  className="newsletter-input"
                  required
                />
                <button type="submit" className="btn-newsletter">
                  <ArrowRight size={17} />
                </button>
              </form>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Aura Luxury. All rights reserved.</p>
            <div className="footer-legal">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
