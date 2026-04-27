import { TrendingUp, Users, Zap, Award } from 'lucide-react';

export function Statistics() {
  const stats = [
    {
      icon: TrendingUp,
      value: '$500M+',
      label: 'In Transactions Processed',
      description: 'Trusted with hundreds of millions in daily financial operations'
    },
    {
      icon: Users,
      value: '10K+',
      label: 'Happy Customers',
      description: 'Businesses of all sizes rely on AI Accountant'
    },
    {
      icon: Zap,
      value: '98.5%',
      label: 'Automation Accuracy',
      description: 'Industry-leading accuracy with AI-powered processing'
    },
    {
      icon: Award,
      value: '24/7',
      label: 'Always Working',
      description: 'Your accounting never sleeps, processing continuously'
    }
  ];

  return (
    <section className="py-24 px-6 bg-background relative overflow-hidden text-foreground">
      {/* Gradient background effect */}
      <div className="absolute inset-0 bg-accent/5 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-6 font-bold tracking-tight">
            Trusted by Thousands of{' '}
            <span className="text-accent">
              Businesses Worldwide
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join a growing community of companies that have transformed their accounting operations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-3xl p-8 border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-xl"
            >
              {/* Hover gradient background */}
              <div className="absolute inset-0 bg-secondary opacity-0 group-hover:opacity-100 rounded-3xl transition-all duration-300 -z-10"></div>
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-border">
                  <stat.icon className="w-7 h-7 text-accent" />
                </div>
                
                <div className="text-4xl font-bold text-foreground mb-3">
                  {stat.value}
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-2">{stat.label}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
