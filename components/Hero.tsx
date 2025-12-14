import React, { ReactNode } from 'react';

interface HeroProps {
    title: string;
    subtitle: string;
    primaryCTA?: {
        text: string;
        href: string;
    };
    secondaryCTA?: {
        text: string;
        href: string;
    };
    children?: ReactNode;
}

export default function Hero({ title, subtitle, primaryCTA, secondaryCTA, children }: HeroProps) {
    return (
        <section className="hero">
            <div className="gradient-bg"></div>
            <div className="grid-bg"></div>

            <div className="container">
                <div className="hero-content">
                    <h1 className="hero-title animate-fadeInUp">
                        {title}
                    </h1>
                    <p className="hero-subtitle animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
                        {subtitle}
                    </p>

                    <div className="hero-cta animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                        {primaryCTA && (
                            <a href={primaryCTA.href} className="btn btn-primary">
                                {primaryCTA.text}
                            </a>
                        )}
                        {secondaryCTA && (
                            <a href={secondaryCTA.href} className="btn btn-secondary">
                                {secondaryCTA.text}
                            </a>
                        )}
                    </div>

                    {children}
                </div>
            </div>

            <style jsx>{`
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--spacing-2xl) 0;
          overflow: hidden;
        }
        
        .hero-content {
          text-align: center;
          max-width: 900px;
          margin: 0 auto;
          z-index: 1;
        }
        
        .hero-title {
          margin-bottom: var(--spacing-md);
          opacity: 0;
        }
        
        .hero-subtitle {
          font-size: clamp(1.1rem, 2.5vw, 1.4rem);
          color: var(--color-text-secondary);
          margin-bottom: var(--spacing-xl);
          line-height: 1.8;
          opacity: 0;
        }
        
        .hero-cta {
          display: flex;
          gap: var(--spacing-md);
          justify-content: center;
          flex-wrap: wrap;
          opacity: 0;
        }
        
        @media (max-width: 768px) {
          .hero {
            min-height: 80vh;
          }
          
          .hero-cta {
            flex-direction: column;
            align-items: center;
            gap: var(--spacing-sm);
          }
          
          .btn {
            width: 100%;
            max-width: 280px;
          }
        }
      `}</style>
        </section>
    );
}
