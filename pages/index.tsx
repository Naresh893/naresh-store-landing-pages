import SEOHead from '@/components/SEOHead';
import Hero from '@/components/Hero';
import FeatureCard from '@/components/FeatureCard';

export default function Home() {
    return (
        <>
            <SEOHead
                title="Welcome to Naresh Store"
                description="Discover premium digital solutions and services at Naresh Store. Your one-stop destination for innovation, creativity, and cutting-edge technology."
                keywords="naresh store, digital solutions, web services, technology, innovation, premium services"
                url="https://naresh.store"
            />

            <main>
                <Hero
                    title="Welcome to Naresh Store"
                    subtitle="Empowering your digital journey with innovative solutions and premium services designed for the modern world."
                    primaryCTA={{ text: "Get Started", href: "#features" }}
                    secondaryCTA={{ text: "Learn More", href: "#about" }}
                />

                <section id="features" className="features-section">
                    <div className="container">
                        <h2 className="section-title text-center gradient-text mb-xl">
                            Why Choose Us
                        </h2>

                        <div className="features-grid">
                            <FeatureCard
                                icon="🚀"
                                title="Lightning Fast"
                                description="Experience blazing-fast performance with our optimized infrastructure designed for speed and efficiency."
                                delay={0}
                            />
                            <FeatureCard
                                icon="🎨"
                                title="Beautiful Design"
                                description="Stunning, modern interfaces that captivate users and deliver exceptional user experiences."
                                delay={0.1}
                            />
                            <FeatureCard
                                icon="🔒"
                                title="Secure & Reliable"
                                description="Enterprise-grade security and 99.9% uptime guarantee to keep your data safe and accessible."
                                delay={0.2}
                            />
                            <FeatureCard
                                icon="💡"
                                title="Innovation First"
                                description="Cutting-edge technology and creative solutions that keep you ahead of the competition."
                                delay={0.3}
                            />
                            <FeatureCard
                                icon="🌐"
                                title="Global Reach"
                                description="Serve customers worldwide with our scalable, cloud-based infrastructure."
                                delay={0.4}
                            />
                            <FeatureCard
                                icon="⚡"
                                title="24/7 Support"
                                description="Round-the-clock assistance from our dedicated team of experts whenever you need help."
                                delay={0.5}
                            />
                        </div>
                    </div>
                </section>

                <section className="cta-section">
                    <div className="container text-center">
                        <h2 className="gradient-text mb-md">Ready to Get Started?</h2>
                        <p className="mb-lg" style={{ color: 'var(--color-text-secondary)', fontSize: '1.2rem' }}>
                            Join thousands of satisfied customers and transform your digital presence today.
                        </p>
                        <a href="https://app.naresh.store" className="btn btn-primary" style={{ fontSize: '1.1rem' }}>
                            Launch App →
                        </a>
                    </div>
                </section>
            </main>

            <style jsx>{`
        .features-section {
          padding: var(--spacing-3xl) 0;
          position: relative;
        }
        
        .section-title {
          font-size: clamp(2rem, 4vw, 3rem);
        }
        
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: var(--spacing-lg);
          margin-top: var(--spacing-2xl);
        }
        
        .cta-section {
          padding: var(--spacing-3xl) 0;
          background: linear-gradient(135deg, rgba(160, 80, 255, 0.1) 0%, rgba(255, 80, 160, 0.1) 100%);
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        @media (max-width: 768px) {
          .features-grid {
            grid-template-columns: 1fr;
            gap: var(--spacing-md);
          }
          
          .features-section {
            padding: var(--spacing-2xl) 0;
          }
        }
      `}</style>
        </>
    );
}
