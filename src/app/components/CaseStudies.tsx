import { CheckCircle2, ArrowRight } from 'lucide-react';

export function CaseStudies() {
  const caseStudies = [
    {
      company: 'TechStart Solutions',
      industry: 'SaaS',
      challenge: 'Processing 500+ transactions monthly with manual entry',
      result: 'Reduced accounting time by 75%, now processes in 2 hours vs 3 days',
      metrics: ['75% Time Saved', '500+ Transactions', '98.5% Accuracy'],
      testimonial: '"AI Accountant transformed our entire accounting workflow. Our team can now focus on strategic work instead of manual data entry."',
      author: 'Sarah Mitchell, CEO'
    },
    {
      company: 'GrowthCo Ventures',
      industry: 'E-commerce',
      challenge: 'Invoice matching across multiple vendors and platforms',
      result: 'Automated invoice reconciliation, cutting reconciliation time from days to minutes',
      metrics: ['99% Automation', '2000+ Invoices/Month', 'Zero Errors'],
      testimonial: '"The invoice matching alone has saved us countless hours every month. It\'s incredibly accurate."',
      author: 'James Rodriguez, Finance Director'
    },
    {
      company: 'CloudScale Inc',
      industry: 'Cloud Services',
      challenge: 'Managing complex multi-currency transactions',
      result: 'Seamless processing of 10,000+ transactions across 5 currencies',
      metrics: ['10,000+ Transactions', '5 Currencies', '24/7 Processing'],
      testimonial: '"We\'ve processed over 10,000 transactions with zero issues. The accuracy and speed are unmatched."',
      author: 'Emily Chen, Founder'
    }
  ];

  return (
    <section className="py-24 px-6 bg-background text-foreground border-t border-border relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-6 font-bold tracking-tight">
            Real Results from{' '}
            <span className="text-accent">
              Real Customers
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See how leading companies are transforming their accounting operations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-border hover:border-accent/50"
            >
              {/* Header gradient */}
              <div className="h-2 bg-accent w-full"></div>
              
              <div className="p-8">
                {/* Company info */}
                <div className="mb-6">
                  <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-2">{study.industry}</p>
                  <h3 className="text-2xl font-bold text-foreground">{study.company}</h3>
                </div>

                {/* Challenge */}
                <div className="mb-6">
                  <p className="text-sm font-semibold text-muted-foreground mb-2 uppercase tracking-wider">Challenge</p>
                  <p className="text-foreground leading-relaxed">{study.challenge}</p>
                </div>

                {/* Result */}
                <div className="mb-6">
                  <p className="text-sm font-semibold text-muted-foreground mb-2 uppercase tracking-wider">Result</p>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <p className="text-foreground font-medium leading-relaxed">{study.result}</p>
                  </div>
                </div>

                {/* Metrics */}
                <div className="mb-8 flex flex-wrap gap-2">
                  {study.metrics.map((metric, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-semibold uppercase tracking-wider rounded-full border border-border"
                    >
                      {metric}
                    </span>
                  ))}
                </div>

                {/* Testimonial */}
                <div className="border-t border-border pt-6 mt-auto">
                  <p className="text-muted-foreground italic mb-4 leading-relaxed">"{study.testimonial}"</p>
                  <p className="text-sm font-bold text-foreground">{study.author}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full hover:opacity-90 transition-all duration-300 font-bold group shadow-lg">
            Read More Case Studies
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
