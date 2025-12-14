import React, { ReactNode } from 'react';

interface FeatureCardProps {
    icon?: ReactNode;
    title: string;
    description: string;
    delay?: number;
}

export default function FeatureCard({ icon, title, description, delay = 0 }: FeatureCardProps) {
    return (
        <div
            className="feature-card glass animate-fadeInUp"
            style={{ animationDelay: `${delay}s` }}
        >
            {icon && <div className="feature-icon">{icon}</div>}
            <h3 className="feature-title">{title}</h3>
            <p className="feature-description">{description}</p>

            <style jsx>{`
        .feature-card {
          padding: var(--spacing-xl);
          border-radius: var(--radius-xl);
          transition: all var(--transition-base);
          opacity: 0;
          position: relative;
          overflow: hidden;
        }
        
        .feature-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: var(--gradient-primary);
          opacity: 0;
          transition: opacity var(--transition-base);
          z-index: -1;
        }
        
        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-glow);
        }
        
        .feature-card:hover::before {
          opacity: 0.1;
        }
        
        .feature-icon {
          font-size: 3rem;
          margin-bottom: var(--spacing-md);
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .feature-title {
          font-size: 1.5rem;
          margin-bottom: var(--spacing-sm);
          color: var(--color-text-primary);
        }
        
        .feature-description {
          color: var(--color-text-secondary);
          line-height: 1.6;
        }
        
        @media (max-width: 768px) {
          .feature-card {
            padding: var(--spacing-lg);
          }
          
          .feature-icon {
            font-size: 2.5rem;
          }
          
          .feature-title {
            font-size: 1.25rem;
          }
        }
      `}</style>
        </div>
    );
}
