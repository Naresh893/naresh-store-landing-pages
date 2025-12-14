import SEOHead from '@/components/SEOHead';
import Hero from '@/components/Hero';
import FeatureCard from '@/components/FeatureCard';

export default function India() {
    return (
        <>
            <SEOHead
                title="Naresh Store India - Digital Solutions for Indian Market"
                description="Premium digital solutions tailored for the Indian market. Affordable pricing, local support, and features designed for Indian businesses and entrepreneurs."
                keywords="naresh store india, digital services india, indian market, affordable solutions, local support, indian businesses, startup india"
                url="https://india.naresh.store"
            />

            <main>
                <Hero
                    title="नमस्ते! Welcome to Naresh Store India"
                    subtitle="Premium digital solutions designed specifically for the Indian market. Empowering Indian businesses and entrepreneurs with cutting-edge technology at affordable prices."
                    primaryCTA={{ text: "स्टार्ट करें (Get Started)", href: "#features" }}
                    secondaryCTA={{ text: "View Pricing in ₹", href: "https://pricing.naresh.store" }}
                />

                <section id="features" className="india-features">
                    <div className="container">
                        <h2 className="section-title text-center gradient-text mb-xl">
                            Made for India, Made for You
                        </h2>

                        <div className="features-grid">
                            <FeatureCard
                                icon="🇮🇳"
                                title="India-First Features"
                                description="Built with Indian businesses in mind, featuring local payment gateways, regional language support, and India-specific integrations."
                                delay={0}
                            />
                            <FeatureCard
                                icon="💰"
                                title="Affordable Pricing"
                                description="Transparent pricing in INR with options for all budgets. Special rates for Indian startups and SMEs."
                                delay={0.1}
                            />
                            <FeatureCard
                                icon="🕐"
                                title="Indian Time Zone Support"
                                description="24/7 customer support aligned with Indian time zones. Our team is always available when you need us."
                                delay={0.2}
                            />
                            <FeatureCard
                                icon="🌐"
                                title="Regional Language Support"
                                description="Interface available in Hindi, Tamil, Telugu, Bengali, and more regional languages coming soon."
                                delay={0.3}
                            />
                            <FeatureCard
                                icon="📱"
                                title="Mobile-First Design"
                                description="Optimized for Indian mobile networks and devices, ensuring smooth performance even on 3G/4G."
                                delay={0.4}
                            />
                            <FeatureCard
                                icon="🔐"
                                title="Data Privacy"
                                description="Your data stays in India. Full compliance with Indian data protection laws and regulations."
                                delay={0.5}
                            />
                        </div>
                    </div>
                </section>

                <section className="stats-section">
                    <div className="container">
                        <div className="stats-grid">
                            <div className="stat-card glass animate-fadeInUp">
                                <div className="stat-number gradient-text">10,000+</div>
                                <div className="stat-label">Indian Customers</div>
                            </div>
                            <div className="stat-card glass animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
                                <div className="stat-number gradient-text">28</div>
                                <div className="stat-label">States Covered</div>
                            </div>
                            <div className="stat-card glass animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                                <div className="stat-number gradient-text">99.9%</div>
                                <div className="stat-label">Uptime</div>
                            </div>
                            <div className="stat-card glass animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
                                <div className="stat-number gradient-text">5+</div>
                                <div className="stat-label">Regional Languages</div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="india-pricing">
                    <div className="container">
                        <h2 className="text-center gradient-text mb-md">Special Offers for India</h2>
                        <p className="text-center mb-xl" style={{ color: 'var(--color-text-secondary)', fontSize: '1.2rem' }}>
                            Get up to 50% off on all plans for Indian businesses and startups
                        </p>

                        <div className="offer-cards">
                            <div className="offer-card glass">
                                <h3>🎓 Student Discount</h3>
                                <p>50% off for students with valid .edu.in email</p>
                            </div>
                            <div className="offer-card glass">
                                <h3>🚀 Startup Plan</h3>
                                <p>Special pricing for DPIIT-registered startups</p>
                            </div>
                            <div className="offer-card glass">
                                <h3>🏢 Enterprise</h3>
                                <p>Custom solutions for large Indian enterprises</p>
                            </div>
                        </div>

                        <div className="text-center mt-xl">
                            <a href="https://pricing.naresh.store" className="btn btn-primary" style={{ fontSize: '1.1rem' }}>
                                View Detailed Pricing →
                            </a>
                        </div>
                    </div>
                </section>

                <section className="cta-section">
                    <div className="container text-center">
                        <h2 className="gradient-text mb-md">Join the Digital India Revolution</h2>
                        <p className="mb-lg" style={{ color: 'var(--color-text-secondary)', fontSize: '1.2rem' }}>
                            Be part of India's digital transformation. Start your journey today.
                        </p>
                        <a href="https://app.naresh.store" className="btn btn-primary" style={{ fontSize: '1.1rem' }}>
                            Start Free Trial →
                        </a>
                    </div>
                </section>
            </main>

            <style jsx>{`
        .india-features {
          padding: var(--spacing-3xl) 0;
        }
        
        .section-title {
          font-size: clamp(2rem, 4vw, 3rem);
        }
        
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: var(--spacing-lg);
        }
        
        .stats-section {
          padding: var(--spacing-3xl) 0;
          background: linear-gradient(135deg, rgba(255, 153, 51, 0.1) 0%, rgba(0, 128, 0, 0.1) 50%, rgba(255, 255, 255, 0.1) 100%);
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: var(--spacing-lg);
        }
        
        .stat-card {
          text-align: center;
          padding: var(--spacing-xl);
          border-radius: var(--radius-xl);
          transition: transform var(--transition-base);
          opacity: 0;
        }
        
        .stat-card:hover {
          transform: translateY(-8px);
        }
        
        .stat-number {
          font-size: clamp(2.5rem, 4vw, 3.5rem);
          font-weight: 900;
          line-height: 1;
        }
        
        .stat-label {
          margin-top: var(--spacing-sm);
          color: var(--color-text-secondary);
          font-size: 1rem;
        }
        
        .india-pricing {
          padding: var(--spacing-3xl) 0;
        }
        
        .offer-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: var(--spacing-lg);
        }
        
        .offer-card {
          padding: var(--spacing-xl);
          border-radius: var(--radius-xl);
          text-align: center;
          transition: all var(--transition-base);
        }
        
        .offer-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-glow);
        }
        
        .offer-card h3 {
          font-size: 1.5rem;
          margin-bottom: var(--spacing-sm);
        }
        
        .offer-card p {
          color: var(--color-text-secondary);
        }
        
        .cta-section {
          padding: var(--spacing-3xl) 0;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        @media (max-width: 768px) {
          .features-grid {
            grid-template-columns: 1fr;
          }
          
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .offer-cards {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </>
    );
}
