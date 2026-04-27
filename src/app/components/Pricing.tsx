import { Check, ArrowRight } from 'lucide-react';

export function Pricing() {
  const plans = [
    {
      name: 'Starter',
      price: '$99',
      period: 'per month',
      description: 'Perfect for freelancers and small teams',
      features: [
        'Up to 100 transactions/month',
        'Basic AI categorization',
        'Email support',
        '1 user account',
        'Basic reporting',
        'Monthly reconciliation'
      ],
      cta: 'Start Free Trial',
      highlighted: false
    },
    {
      name: 'Professional',
      price: '$299',
      period: 'per month',
      description: 'Best for growing businesses',
      features: [
        'Up to 1,000 transactions/month',
        'Advanced AI categorization',
        'Priority email & chat support',
        'Up to 5 user accounts',
        'Advanced analytics & reports',
        'Weekly reconciliation',
        'Multi-currency support',
        'Custom reconciliation rules'
      ],
      cta: 'Start Free Trial',
      highlighted: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'pricing',
      description: 'For large organizations',
      features: [
        'Unlimited transactions',
        'Advanced AI & ML models',
        '24/7 dedicated support',
        'Unlimited user accounts',
        'Custom reporting & dashboards',
        'Real-time reconciliation',
        'Multi-currency & compliance',
        'API access',
        'Custom integrations',
        'SLA guarantee'
      ],
      cta: 'Contact Sales',
      highlighted: false
    }
  ];

  return (
    <section className="py-24 px-6 bg-secondary/30 text-foreground border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-6 font-bold tracking-tight">
            Simple, Transparent{' '}
            <span className="text-accent">
              Pricing
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect plan for your business. All plans include a 14-day free trial.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-3xl transition-all duration-300 border ${
                plan.highlighted
                  ? 'md:scale-105 bg-primary text-primary-foreground border-accent shadow-[0_0_30px_rgba(212,175,55,0.15)] z-10'
                  : 'bg-card border-border hover:border-accent/50 hover:shadow-xl'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-accent text-accent-foreground px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="p-10">
                <h3 className={`text-2xl font-bold mb-2`}>
                  {plan.name}
                </h3>
                <p className={`mb-8 ${plan.highlighted ? 'opacity-80' : 'text-muted-foreground'}`}>
                  {plan.description}
                </p>

                <div className="mb-8">
                  <div className={`text-5xl font-bold mb-2 ${plan.highlighted ? 'text-primary-foreground' : 'text-foreground'}`}>
                    {plan.price}
                  </div>
                  <p className={`text-sm ${plan.highlighted ? 'opacity-80' : 'text-muted-foreground'} uppercase tracking-wider font-semibold`}>
                    {plan.period}
                  </p>
                </div>

                <button
                  className={`w-full py-4 rounded-full font-bold mb-8 transition-all duration-300 flex items-center justify-center gap-2 group shadow-md ${
                    plan.highlighted
                      ? 'bg-accent text-accent-foreground hover:opacity-90 hover:shadow-lg'
                      : 'bg-primary text-primary-foreground hover:opacity-90'
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <div className={`space-y-4 border-t ${plan.highlighted ? 'border-primary-foreground/20' : 'border-border'} pt-8`}>
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        plan.highlighted ? 'text-accent' : 'text-accent'
                      }`} />
                      <span className={`text-sm ${plan.highlighted ? 'opacity-90' : 'text-muted-foreground'}`}>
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
        <div className="bg-card rounded-3xl p-12 border border-border mt-20 relative overflow-hidden">
          <div className="absolute -top-32 -right-32 w-64 h-64 bg-accent/5 rounded-full blur-3xl -z-10"></div>
          <h3 className="text-2xl font-bold text-center mb-10 tracking-tight uppercase">Billing Questions?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h4 className="font-bold text-foreground mb-3 text-lg flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-accent"></div> Can I cancel anytime?</h4>
              <p className="text-muted-foreground leading-relaxed pl-4">Yes! Cancel your subscription at any time with no penalties. Your data remains accessible for 30 days.</p>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-3 text-lg flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-accent"></div> Do you offer annual discounts?</h4>
              <p className="text-muted-foreground leading-relaxed pl-4">Absolutely. Pay annually and save 20% on any plan. Perfect for long-term commitments.</p>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-3 text-lg flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-accent"></div> Is there a free trial?</h4>
              <p className="text-muted-foreground leading-relaxed pl-4">Yes, all plans come with a 14-day free trial. No credit card required to get started.</p>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-3 text-lg flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-accent"></div> Can I upgrade later?</h4>
              <p className="text-muted-foreground leading-relaxed pl-4">Of course! Upgrade or downgrade your plan anytime. We'll prorate the changes to your billing.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
