import { Check } from 'lucide-react';
import { useState } from 'react';

const Pricing = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);

  const plans = [
    {
      name: 'Free',
      price: 'Ksh 0',
      description: 'Get started with basic detection.',
      features: [
        '5 scans per day',
        'Organic vs non-organic verdict',
        'Scan history'
      ],
      isPopular: false,
      buttonText: 'Get Started free',
      buttonStyle: 'bg-white border-2 border-[#061b0e] text-[#061b0e] hover:bg-[#d0e9d4]',
    },
    {
      name: 'Personal',
      price: 'Ksh 299',
      period: '/month',
      description: 'Unlimited scans for health-conscious shoppers.',
      features: [
        'Unlimited photo scans',
        'Organic vs non-organic verdict',
        'Scan history'
      ],
      isPopular: true,
      buttonText: 'Subscribe Now',
      buttonStyle: 'bg-[#061b0e] text-white hover:bg-[#0a2614]',
    },
    {
      name: 'Premium',
      price: 'Ksh 2,500',
      usd: '$19.99',
      period: '/month',
      description: 'For vendors, restaurants and market stalls.',
      features: [
        'Everything in Personal',
        'Scan history',
        'Unlimited scan history',
        'Export reports (PDF)',
      ],
      isPopular: false,
      buttonText: 'Subscribe Now',
      buttonStyle: 'bg-[#0f2b1c] text-white hover:bg-[#0f2b1c]/90',
    },
  ];

  return (
    <div style={{ background: 'var(--background)' }} className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--primary)' }}>
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl" style={{ color: 'var(--text-muted)' }}>
            Choose the perfect plan for your health journey
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-3xl overflow-hidden transition-all duration-300 ${
                plan.isPopular ? 'md:scale-105 shadow-2xl' : 'shadow-lg hover:shadow-xl'
              }`}
              style={{
                background: 'var(--surface)',
                border: plan.isPopular ? '3px solid #0f2b1c' : '2px solid var(--border)',
              }}
            >
              {/* Popular Badge */}
              {plan.isPopular && (
                <div className="absolute top-0 left-0 right-0 bg-[#0f2b1c] text-white py-2 text-center font-semibold">
                  Most Popular
                </div>
              )}

              <div className={`p-8 ${plan.isPopular ? 'pt-16' : ''}`}>
                {/* Plan Name */}
                <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--primary)' }}>
                  {plan.name}
                </h2>
                <p style={{ color: 'var(--text-muted)' }} className="text-sm mb-6">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-6">
                  <span className="text-4xl font-bold" style={{ color: 'var(--accent)' }}>
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span style={{ color: 'var(--text-muted)' }} className="text-sm ml-2">
                      {plan.period}
                    </span>
                  )}
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => setSelectedPlan(plan.name)}
                  className={`w-full py-3 px-4 rounded-xl font-semibold mb-8 transition-all duration-200 ${plan.buttonStyle}`}
                >
                  {plan.buttonText}
                </button>

                {/* Divider */}
                <div style={{ background: 'var(--surface-soft)' }} className="h-px mb-6"></div>

                {/* Features List */}
                <div className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <Check
                        size={20}
                        className="flex-shrink-0 mt-0.5"
                        style={{ color: 'var(--primary)' }}
                      />
                      <span style={{ color: 'var(--text)' }} className="text-sm">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-16 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-8" style={{ color: 'var(--primary)' }}>
            Frequently Asked Questions
          </h3>
          <div className="space-y-4">
            {[
              {
                question: 'Can I change my plan anytime?',
                answer:
                  'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.',
              },
              {
                question: 'Is there a free trial?',
                answer:
                  'Our Starter plan is completely free with no trial period needed. Start using it right away!',
              },
              {
                question: 'What payment methods do you accept?',
                answer:
                  'We accept all major credit cards, debit cards, and digital payment methods.',
              },
              {
                question: 'Is there a cancel anytime policy?',
                answer:
                  'Yes, you can cancel your subscription anytime. No hidden fees or long-term commitments.',
              },
            ].map((faq, index) => (
              <div
                key={index}
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                }}
                className="rounded-2xl p-6"
              >
                <h4 className="font-semibold mb-2" style={{ color: 'var(--primary)' }}>
                  {faq.question}
                </h4>
                <p style={{ color: 'var(--text-muted)' }} className="text-sm">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
