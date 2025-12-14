import SEOHead from '@/components/SEOHead';
import Hero from '@/components/Hero';

export default function Pricing() {
    return (
        <>
            <SEOHead
                title="Pricing Plans"
                description="Choose the perfect plan for your needs. Flexible pricing options with transparent costs. Start free and upgrade as you grow."
                keywords="pricing, plans, subscription, naresh store pricing, affordable plans, enterprise pricing"
                url="https://pricing.naresh.store"
            />

            <main>
                <Hero
                    title="Simple, Transparent Pricing"
                    subtitle="Choose the plan that's right for you. No hidden fees, no surprises. Start free and scale as you grow."
                />

                <section className="pricing-section">
                    <div className="container">
                        <div className="pricing-grid">
                            {/* Free Plan */}
                            <div className="pricing-card glass animate-fadeInUp">
                                <div className="plan-header">
                                    <h3>Starter</h3>
                                    <div className="price">
                                        <span className="currency">₹</span>
                                        <span className="amount">0</span>
                                        <span className="period">/month</span>
                                    </div>
                                    <p className="plan-description">Perfect for trying out</p>
                                </div>

                                <ul className="features-list">
                                    <li>✓ Up to 3 projects</li>
                                    <li>✓ 5 GB storage</li>
                                    <li>✓ Basic analytics</li>
                                    <li>✓ Email support</li>
                                    <li>✓ Community access</li>
                                </ul>

                                <a href="#" className="btn btn-secondary">Get Started Free</a>
                            </div>

                            {/* Pro Plan */}
                            <div className="pricing-card glass featured animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
                                <div className="popular-badge">Most Popular</div>
                                <div className="plan-header">
                                    <h3>Professional</h3>
                                    <div className="price">
                                        <span className="currency">₹</span>
                                        <span className="amount">999</span>
                                        <span className="period">/month</span>
                                    </div>
                                    <p className="plan-description">For growing teams</p>
                                </div>

                                <ul className="features-list">
                                    <li>✓ Unlimited projects</li>
                                    <li>✓ 100 GB storage</li>
                                    <li>✓ Advanced analytics</li>
                                    <li>✓ Priority support</li>
                                    <li>✓ Team collaboration</li>
                                    <li>✓ Custom integrations</li>
                                    <li>✓ API access</li>
                                </ul>

                                <a href="#" className="btn btn-primary">Start 14-Day Trial</a>
                            </div>

                            {/* Enterprise Plan */}
                            <div className="pricing-card glass animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                                <div className="plan-header">
                                    <h3>Enterprise</h3>
                                    <div className="price">
                                        <span className="amount-custom">Custom</span>
                                    </div>
                                    <p className="plan-description">For large organizations</p>
                                </div>

                                <ul className="features-list">
                                    <li>✓ Everything in Pro</li>
                                    <li>✓ Unlimited storage</li>
                                    <li>✓ Advanced security</li>
                                    <li>✓ Dedicated support</li>
                                    <li>✓ Custom contracts</li>
                                    <li>✓ SLA guarantee</li>
                                    <li>✓ Onboarding assistance</li>
                                    <li>✓ Custom development</li>
                                </ul>

                                <a href="#" className="btn btn-secondary">Contact Sales</a>
                            </div>
                        </div>

                        <div className="comparison-section">
                            <h2 className="text-center gradient-text mb-xl">Compare Features</h2>

                            <div className="comparison-table glass">
                                <div className="table-header">
                                    <div className="feature-name">Feature</div>
                                    <div>Starter</div>
                                    <div>Professional</div>
                                    <div>Enterprise</div>
                                </div>

                                <div className="table-row">
                                    <div className="feature-name">Projects</div>
                                    <div>3</div>
                                    <div>Unlimited</div>
                                    <div>Unlimited</div>
                                </div>

                                <div className="table-row">
                                    <div className="feature-name">Storage</div>
                                    <div>5 GB</div>
                                    <div>100 GB</div>
                                    <div>Unlimited</div>
                                </div>

                                <div className="table-row">
                                    <div className="feature-name">Team Members</div>
                                    <div>1</div>
                                    <div>10</div>
                                    <div>Unlimited</div>
                                </div>

                                <div className="table-row">
                                    <div className="feature-name">Analytics</div>
                                    <div>Basic</div>
                                    <div>Advanced</div>
                                    <div>Custom</div>
                                </div>

                                <div className="table-row">
                                    <div className="feature-name">Support</div>
                                    <div>Email</div>
                                    <div>Priority</div>
                                    <div>Dedicated</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <style jsx>{`
        .pricing-section {
          padding: var(--spacing-3xl) 0;
        }
        
        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-3xl);
        }
        
        .pricing-card {
          padding: var(--spacing-xl);
          border-radius: var(--radius-xl);
          display: flex;
          flex-direction: column;
          transition: all var(--transition-base);
          position: relative;
          opacity: 0;
        }
        
        .pricing-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-glow);
        }
        
        .pricing-card.featured {
          border: 2px solid var(--color-primary);
          background: rgba(160, 80, 255, 0.05);
        }
        
        .popular-badge {
          position: absolute;
          top: -12px;
          right: 20px;
          background: var(--gradient-primary);
          color: white;
          padding: var(--spacing-xs) var(--spacing-md);
          border-radius: var(--radius-full);
          font-size: 0.85rem;
          font-weight: 600;
        }
        
        .plan-header {
          text-align: center;
          margin-bottom: var(--spacing-lg);
        }
        
        .plan-header h3 {
          font-size: 1.5rem;
          margin-bottom: var(--spacing-sm);
          color: var(--color-text-primary);
        }
        
        .price {
          display: flex;
          align-items: baseline;
          justify-content: center;
          margin: var(--spacing-md) 0;
        }
        
        .currency {
          font-size: 1.5rem;
          color: var(--color-text-secondary);
        }
        
        .amount {
          font-size: 3.5rem;
          font-weight: 800;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin: 0 0.25rem;
        }
        
        .amount-custom {
          font-size: 2.5rem;
          font-weight: 800;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .period {
          font-size: 1rem;
          color: var(--color-text-secondary);
        }
        
        .plan-description {
          color: var(--color-text-secondary);
        }
        
        .features-list {
          list-style: none;
          padding: 0;
          margin: var(--spacing-lg) 0;
          flex-grow: 1;
        }
        
        .features-list li {
          padding: var(--spacing-xs) 0;
          color: var(--color-text-secondary);
        }
        
        .pricing-card .btn {
          width: 100%;
          justify-content: center;
        }
        
        .comparison-section {
          margin-top: var(--spacing-3xl);
        }
        
        .comparison-table {
          padding: var(--spacing-xl);
          border-radius: var(--radius-xl);
          overflow-x: auto;
        }
        
        .table-header,
        .table-row {
          display: grid;
          grid-template-columns: 2fr repeat(3, 1fr);
          gap: var(--spacing-md);
          padding: var(--spacing-md);
          align-items: center;
        }
        
        .table-header {
          font-weight: 700;
          border-bottom: 2px solid rgba(255, 255, 255, 0.1);
          color: var(--color-text-primary);
        }
        
        .table-row {
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          color: var(--color-text-secondary);
        }
        
        .table-row:last-child {
          border-bottom: none;
        }
        
        .feature-name {
          font-weight: 500;
          color: var(--color-text-primary);
        }
        
        .table-header > div,
        .table-row > div {
          text-align: left;
        }
        
        .table-header > div:not(.feature-name),
        .table-row > div:not(.feature-name) {
          text-align: center;
        }
        
        @media (max-width: 768px) {
          .pricing-grid {
            grid-template-columns: 1fr;
          }
          
          .table-header,
          .table-row {
            grid-template-columns: 1fr;
            gap: var(--spacing-xs);
          }
          
          .table-header > div:not(.feature-name),
          .table-row > div:not(.feature-name) {
            text-align: left;
            padding-left: var(--spacing-md);
          }
          
          .table-header > div:not(:first-child)::before,
          .table-row > div:not(:first-child)::before {
            content: attr(data-label);
            font-weight: 600;
            margin-right: var(--spacing-xs);
          }
        }
      `}</style>
        </>
    );
}
