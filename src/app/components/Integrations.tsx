import { Globe } from 'lucide-react';

export function Integrations() {
  const integrations = [
    { name: 'QuickBooks Online', logo: '📊', category: 'Accounting' },
    { name: 'Xero', logo: '💼', category: 'Accounting' },
    { name: 'Stripe', logo: '💳', category: 'Payments' },
    { name: 'Square', logo: '🟦', category: 'Payments' },
    { name: 'PayPal', logo: '🅿️', category: 'Payments' },
    { name: 'Wave', logo: '〰️', category: 'Accounting' },
    { name: 'Shopify', logo: '🛍️', category: 'E-commerce' },
    { name: 'Google Drive', logo: '☁️', category: 'Cloud Storage' },
    { name: 'Slack', logo: '💬', category: 'Communication' },
    { name: 'Zapier', logo: '⚡', category: 'Automation' },
    { name: 'Microsoft 365', logo: '📱', category: 'Productivity' },
    { name: 'NetSuite', logo: '🌐', category: 'ERP' }
  ];

  const categories = [
    { name: 'Accounting', count: 3 },
    { name: 'Payments', count: 3 },
    { name: 'E-commerce', count: 1 },
    { name: 'Automation', count: 2 },
    { name: 'Other', count: 3 }
  ];

  return (
    <section className="py-24 px-6 bg-background text-foreground border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-6 font-bold tracking-tight">
            Connect With Your{' '}
            <span className="text-accent">
              Favorite Tools
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Seamlessly integrate with the platforms you already use. New integrations added every month.
          </p>
        </div>

        {/* Integration Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-20">
          {integrations.map((integration, index) => (
            <div
              key={index}
              className="group relative bg-card border border-border rounded-2xl p-6 hover:border-accent/50 hover:shadow-lg transition-all duration-300 text-center cursor-pointer"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform block">{integration.logo}</div>
              <h4 className="font-bold text-foreground mb-1 text-sm">{integration.name}</h4>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">{integration.category}</p>
            </div>
          ))}
        </div>

        {/* Categories Overview */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-20 p-10 bg-secondary/50 rounded-3xl border border-border">
          {categories.map((cat, index) => (
            <div key={index} className="text-center bg-card rounded-2xl p-6 border border-border shadow-sm">
              <div className="text-4xl font-bold text-accent mb-2">{cat.count}+</div>
              <p className="text-foreground font-bold uppercase tracking-wider text-sm">{cat.name}</p>
            </div>
          ))}
        </div>

        {/* Custom Integration CTA */}
        <div className="bg-card rounded-3xl p-16 border border-border text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -z-10"></div>
          <Globe className="w-16 h-16 mx-auto mb-6 text-accent opacity-90" />
          <h3 className="text-3xl font-bold mb-4 text-foreground tracking-tight">Don't See Your Tool?</h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            We support 12,000+ financial institutions and are constantly adding new integrations. Request your tool today.
          </p>
          <button className="px-10 py-4 bg-primary text-primary-foreground rounded-full hover:opacity-90 transition font-bold shadow-lg">
            Request Integration
          </button>
        </div>
      </div>
    </section>
  );
}
