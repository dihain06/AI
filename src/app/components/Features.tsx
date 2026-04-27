import { FileCheck, Zap, Shield, Zap as ZapIcon, BarChart3, Lock } from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: FileCheck,
      title: 'Accounting Done For You in Minutes, Not Hours.',
      description: 'AI Accountant reads every transaction in plain English and categorizes, reconciles, and processes your books automatically. What takes teams days now takes minutes.',
    },
    {
      icon: Zap,
      title: 'Every Bill, Matched and Mapped Automatically.',
      description: 'Upload your invoices and receipts. AI Accountant matches them to transactions, extracts key data, and files everything for you. No manual work, no errors.',
    },
    {
      icon: Shield,
      title: 'Works With the Tools You Already Use.',
      description: 'Seamlessly integrates with your existing accounting software, bank feeds, and financial tools. No disruption to your workflow. Supports 12,000+ integrations.',
    }
  ];

  const benefits = [
    { icon: BarChart3, text: 'Real-time financial insights' },
    { icon: ZapIcon, text: '98.5% automation accuracy' },
    { icon: Lock, text: 'Bank-level security' }
  ];

  return (
    <section id="features" className="py-24 px-6 bg-background relative overflow-hidden text-foreground border-t border-border">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-accent/5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            Simplify Accounting{' '}
            <span className="text-accent">
              Amplify Growth
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Three core features that transform how you manage your finances
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="group relative">
              <div className={`absolute inset-0 bg-secondary rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-300 -z-10`}></div>
              
              <div className={`bg-card rounded-3xl p-8 h-full hover:shadow-xl transition-all duration-300 border border-border hover:border-accent/50 flex flex-col`}>
                <div className={`w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-border`}>
                  <feature.icon className="w-7 h-7 text-accent" />
                </div>
                
                <h3 className="text-xl font-bold text-card-foreground mb-4 transition">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed flex-grow">
                  {feature.description}
                </p>

                {/* Hover indicator */}
                <div className="mt-8 flex items-center gap-2 text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-sm font-semibold uppercase tracking-wider">Learn more</span>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits section */}
        <div className="bg-secondary/50 rounded-3xl p-12 border border-border backdrop-blur-sm">
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground uppercase tracking-wider">Why Choose AI Accountant?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-background transition-colors border border-transparent hover:border-border">
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center flex-shrink-0 shadow-md">
                  <benefit.icon className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{benefit.text}</p>
                  <p className="text-sm text-muted-foreground mt-1">Trusted by thousands</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}