import SEOHead from '@/components/SEOHead';
import Hero from '@/components/Hero';
import FeatureCard from '@/components/FeatureCard';

export default function App() {
    return (
        <>
            <SEOHead
                title="App - Your Digital Workspace"
                description="Transform your workflow with our powerful app. Access premium features, collaborate seamlessly, and achieve more with Naresh Store App."
                keywords="naresh store app, digital workspace, productivity app, collaboration tool, project management"
                url="https://app.naresh.store"
            />

            <main>
                <Hero
                    title="Your Digital Workspace"
                    subtitle="Powerful tools and seamless collaboration in one beautiful platform. Designed for teams who demand excellence."
                    primaryCTA={{ text: "Start Free Trial", href: "#signup" }}
                    secondaryCTA={{ text: "View Demo", href: "#demo" }}
                />

                <section id="features" className="app-features">
                    <div className="container">
                        <h2 className="section-title text-center gradient-text mb-xl">
                            Everything You Need
                        </h2>

                        <div className="features-grid">
                            <FeatureCard
                                icon="📊"
                                title="Real-time Analytics"
                                description="Get instant insights with powerful analytics and reporting tools that help you make data-driven decisions."
                                delay={0}
                            />
                            <FeatureCard
                                icon="👥"
                                title="Team Collaboration"
                                description="Work together seamlessly with real-time collaboration, chat, and file sharing capabilities."
                                delay={0.1}
                            />
                            <FeatureCard
                                icon="🔄"
                                title="Automated Workflows"
                                description="Save time with intelligent automation that handles repetitive tasks and streamlines your processes."
                                delay={0.2}
                            />
                            <FeatureCard
                                icon="📱"
                                title="Mobile Ready"
                                description="Access your workspace anywhere with our responsive design and native mobile applications."
                                delay={0.3}
                            />
                            <FeatureCard
                                icon="🔗"
                                title="100+ Integrations"
                                description="Connect with your favorite tools and services through our extensive integration library."
                                delay={0.4}
                            />
                            <FeatureCard
                                icon="🎯"
                                title="Custom Dashboards"
                                description="Create personalized views and dashboards tailored to your specific needs and preferences."
                                delay={0.5}
                            />
                        </div>
                    </div>
                </section>

                <section className="demo-section">
                    <div className="container">
                        <div className="demo-content glass">
                            <div className="demo-text">
                                <h2 className="gradient-text mb-md">Experience the Difference</h2>
                                <p className="mb-lg" style={{ color: 'var(--color-text-secondary)', lineHeight: '1.8' }}>
                                    See how our app transforms the way teams work. From project management to real-time collaboration,
                                    everything you need is just a click away.
                                </p>
                                <a href="https://pricing.naresh.store" className="btn btn-primary">
                                    View Pricing →
                                </a>
                            </div>
                            <div className="demo-visual">
                                <div className="demo-placeholder glass-light">
                                    <span style={{ fontSize: '4rem' }}>📱</span>
                                    <p style={{ marginTop: 'var(--spacing-md)', color: 'var(--color-text-secondary)' }}>
                                        Interactive Demo
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <style jsx>{`
        .app-features {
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
        
        .demo-section {
          padding: var(--spacing-3xl) 0;
        }
        
        .demo-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-2xl);
          padding: var(--spacing-2xl);
          border-radius: var(--radius-xl);
          align-items: center;
        }
        
        .demo-text h2 {
          font-size: clamp(1.8rem, 3vw, 2.5rem);
        }
        
        .demo-visual {
          display: flex;
          justify-content: center;
        }
        
        .demo-placeholder {
          width: 100%;
          aspect-ratio: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-lg);
          transition: transform var(--transition-base);
        }
        
        .demo-placeholder:hover {
          transform: scale(1.05);
        }
        
        @media (max-width: 768px) {
          .features-grid {
            grid-template-columns: 1fr;
          }
          
          .demo-content {
            grid-template-columns: 1fr;
            padding: var(--spacing-lg);
          }
        }
      `}</style>
        </>
    );
}
