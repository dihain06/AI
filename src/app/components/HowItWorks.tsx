import { Upload, Brain, CheckCircle, TrendingUp } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      icon: Upload,
      title: 'Connect to Your Accounting Tool',
      description: 'Seamlessly integrate with QuickBooks, Xero, or your existing accounting platform. Connect your bank feeds and you\'re ready to go.',
    },
    {
      icon: Brain,
      title: 'Upload Invoices & Statements at Once',
      description: 'Bulk upload all your invoices, receipts, and bank statements. AI Accountant processes hundreds of documents in seconds.',
    },
    {
      icon: CheckCircle,
      title: 'Understand transaction data',
      description: 'Our AI reads each transaction in plain English, understanding context, vendor names, and business purpose automatically.',
    },
    {
      icon: TrendingUp,
      title: 'Transactions are auto-mapped',
      description: 'Every transaction is automatically categorized, matched to invoices, and reconciled. Your books are always up-to-date and audit-ready.',
    }
  ];

  return (
    <section id="how-it-works" className="py-24 px-6 bg-secondary/30 text-foreground border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl mb-4 font-bold tracking-tight">
            How{' '}
            <span className="text-accent">
              AI Accountant
            </span>
            {' '}Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">A seamless workflow designed to save you time and eliminate errors.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-6 group">
              <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition border border-border">
                <step.icon className="w-8 h-8 text-accent" />
              </div>
              <div>
                <div className="text-sm font-semibold text-accent uppercase tracking-wider mb-2">Step {index + 1}</div>
                <h3 className="text-2xl mb-3 font-semibold text-foreground">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-card rounded-3xl shadow-xl p-12 border border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl mb-3 font-bold text-foreground">
                98.5<span className="text-accent">%</span>
              </div>
              <p className="text-muted-foreground uppercase tracking-wider text-sm font-semibold">Automation Accuracy</p>
            </div>
            <div>
              <div className="text-5xl mb-3 font-bold text-foreground">
                10<span className="text-accent">x</span>
              </div>
              <p className="text-muted-foreground uppercase tracking-wider text-sm font-semibold">Faster Processing</p>
            </div>
            <div>
              <div className="text-5xl mb-3 font-bold text-foreground">
                24<span className="text-accent">/7</span>
              </div>
              <p className="text-muted-foreground uppercase tracking-wider text-sm font-semibold">Always Working</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}