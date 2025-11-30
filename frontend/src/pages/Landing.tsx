import { Suspense, lazy, useState } from 'react';
import AnimatedBackground from '../components/AnimatedBackground';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Footer from '../components/Footer';
import '../App.css';

// Lazy-load heavier visual sections to improve first paint
const PrototypeShowcase = lazy(() => import('../components/PrototypeShowcase'));
const ModelsShowcase = lazy(() => import('../components/ModelsShowcase'));

const Landing: React.FC = () => {
  return (
    <div className="app dark-mode">
      {/* Background and global header */}
      <AnimatedBackground />
      <Header showNav={true} />

      {/* Primary content area */}
      <main className="main-content" role="main">
        {/* Hero: concise value proposition and CTA */}
        <section id="hero" aria-label="Introduction" className="container section">
          <Hero />
        </section>

        {/* Features: quick capabilities overview */}
        <section id="features" aria-label="Key Features" className="container section">
          <Features />
        </section>

        {/* Unified Showcase: prototypes and models together to avoid redundancy */}
        <section id="showcase" aria-label="Product Showcase" className="container section">
          <div className="showcase-grid">
            <Suspense fallback={<div className="loading">Loading prototype showcase…</div>}>
              <PrototypeShowcase />
            </Suspense>
            <Suspense fallback={<div className="loading">Loading models showcase…</div>}>
              <ModelsShowcase />
            </Suspense>
          </div>
        </section>

        {/* Benefits: quick, scannable value bullets */}
        <section id="benefits" aria-label="Benefits" className="container section">
          <div className="section-header">
            <span className="section-badge">Benefits</span>
            <h2>Why Eyeconic</h2>
            <p>Reduce downtime, predict failures, and visualize operations.</p>
          </div>
          <div className="benefits-grid">
            <div className="card">
              <span className="card-icon">
                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2v4m0 12v4m10-10h-4M6 12H2m15.07-5.07l-2.83 2.83M8.76 15.24l-2.83 2.83m11.14 0l-2.83-2.83M8.76 8.76L5.93 5.93"/></svg>
              </span>
              <h3>Predictive AI</h3>
              <p>Forecast anomalies before they impact throughput.</p>
            </div>
            <div className="card">
              <span className="card-icon">
                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 20v-6m0 0V4m0 10l-4-4m4 4l4-4"/></svg>
              </span>
              <h3>Real-time Monitoring</h3>
              <p>Stream machine metrics with actionable alerts.</p>
            </div>
            <div className="card">
              <span className="card-icon">
                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
              </span>
              <h3>Visual Insights</h3>
              <p>3D models and dashboards for faster decisions.</p>
            </div>
          </div>
        </section>

        {/* Use Cases: industry scenarios */}
        <section id="use-cases" aria-label="Use Cases" className="container section alt-bg">
          <div className="section-header">
            <span className="section-badge">Use Cases</span>
            <h2>Where It Shines</h2>
            <p>Across diverse industrial environments and machinery types.</p>
          </div>
          <div className="usecases-grid">
            <div className="card">
              <span className="card-icon accent">
                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
              </span>
              <h3>Production Operations</h3>
              <p>Optimize machine cycles and prevent equipment wear.</p>
            </div>
            <div className="card">
              <span className="card-icon accent">
                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
              </span>
              <h3>Motor Health</h3>
              <p>Detect vibration anomalies and heat spikes early.</p>
            </div>
            <div className="card">
              <span className="card-icon accent">
                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8"/><path d="M17 7h4v4"/></svg>
              </span>
              <h3>Line Efficiency</h3>
              <p>Spot bottlenecks and improve throughput in minutes.</p>
            </div>
          </div>
        </section>

        {/* Testimonials: social proof */}
        <section id="testimonials" aria-label="Testimonials" className="container section">
          <div className="section-header">
            <span className="section-badge">Testimonials</span>
            <h2>Loved by Operators</h2>
            <p>Trusted in production environments.</p>
          </div>
          <div className="testimonials-grid">
            <blockquote className="quote-card">
              <svg className="quote-icon" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M11 7H7a4 4 0 00-4 4v0a2 2 0 002 2h2a2 2 0 002-2V7zm10 0h-4a4 4 0 00-4 4v0a2 2 0 002 2h2a2 2 0 002-2V7z"/></svg>
              <p>"Alerts are timely and accurate — downtime dropped 18%."</p>
              <footer>— Plant Manager, AgriCo</footer>
            </blockquote>
            <blockquote className="quote-card">
              <svg className="quote-icon" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M11 7H7a4 4 0 00-4 4v0a2 2 0 002 2h2a2 2 0 002-2V7zm10 0h-4a4 4 0 00-4 4v0a2 2 0 002 2h2a2 2 0 002-2V7z"/></svg>
              <p>"The 3D visualizations made complex issues obvious."</p>
              <footer>— Operations Lead, MillTech</footer>
            </blockquote>
          </div>
        </section>

        {/* CTA: primary conversion */}
        <section id="cta" aria-label="Get Started" className="container section cta-section">
          <div className="cta-content">
            <h2>Ready to modernize your monitoring?</h2>
            <p>Start with a guided demo and sample data.</p>
            <div className="cta-actions">
              <a className="btn primary" href="#auth">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14m-7-7l7 7-7 7"/></svg>
                Request Demo
              </a>
              <a className="btn secondary" href="#features">Explore Features</a>
            </div>
          </div>
        </section>
      </main>

      {/* Global footer */}
      <Footer />
    </div>
  );
};

export default Landing;
