import React from 'react';
import { Check } from 'lucide-react';
import './Pricing.css';

const Pricing = () => {
  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <div className="section-header">
          <div className="badge badge-primary">Transparent Pricing</div>
          <h2 className="section-title">Plans for Teams of All Sizes</h2>
          <p className="section-subtitle">Start ensuring fairness today with a plan that scales with your organization.</p>
        </div>

        <div className="pricing-grid">
          {/* Free Plan */}
          <div className="pricing-card glass">
            <h3 className="plan-name">Free</h3>
            <div className="plan-price">
              <span className="currency">$</span>0<span className="period">/mo</span>
            </div>
            <p className="plan-desc">Perfect for individuals evaluating the platform.</p>
            <ul className="plan-features">
              <li><Check size={18} className="text-primary" /> 100 API analyses per month</li>
              <li><Check size={18} className="text-primary" /> Basic bias detection</li>
              <li><Check size={18} className="text-primary" /> Standard web dashboard</li>
              <li className="text-muted"><Check size={18} className="text-muted" /> Fair rewrite suggestions (Limited)</li>
            </ul>
            <button className="btn btn-outline w-full">Start Free</button>
          </div>

          {/* Pro Plan */}
          <div className="pricing-card popular glass">
            <div className="popular-badge">Most Popular</div>
            <h3 className="plan-name">Pro</h3>
            <div className="plan-price">
              <span className="currency">$</span>49<span className="period">/mo</span>
            </div>
            <p className="plan-desc">For growing teams that need reliable fairness checks.</p>
            <ul className="plan-features">
              <li><Check size={18} className="text-primary" /> 10,000 API analyses per month</li>
              <li><Check size={18} className="text-primary" /> Advanced bias detection</li>
              <li><Check size={18} className="text-primary" /> Unlimited fair rewrites</li>
              <li><Check size={18} className="text-primary" /> Analytics dashboard</li>
              <li><Check size={18} className="text-primary" /> PDF Report exports</li>
            </ul>
            <button className="btn btn-primary w-full">Start Pro Trial</button>
          </div>

          {/* Enterprise Plan */}
          <div className="pricing-card glass">
            <h3 className="plan-name">Enterprise</h3>
            <div className="plan-price">
              <span className="currency">Custom</span>
            </div>
            <p className="plan-desc">For large organizations requiring custom models and compliance.</p>
            <ul className="plan-features">
              <li><Check size={18} className="text-primary" /> Unlimited volume</li>
              <li><Check size={18} className="text-primary" /> Fine-tuned AI models</li>
              <li><Check size={18} className="text-primary" /> SSO & Role-based access</li>
              <li><Check size={18} className="text-primary" /> Dedicated account manager</li>
              <li><Check size={18} className="text-primary" /> On-premise deployment options</li>
            </ul>
            <button className="btn btn-secondary w-full">Contact Sales</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
