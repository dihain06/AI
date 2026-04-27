import { Shield, Lock, Award, CheckCircle } from 'lucide-react';

export function TrustBadges() {
  const badges = [
    {
      icon: Shield,
      title: 'SOC 2 Type II Certified',
      description: 'Independently audited security and reliability standards',
    },
    {
      icon: Lock,
      title: 'Bank-Level Encryption',
      description: '256-bit AES encryption for all data at rest and in transit',
    },
    {
      icon: Award,
      title: 'ISO 27001 Certified',
      description: 'International information security management standards',
    },
    {
      icon: CheckCircle,
      title: 'GDPR Compliant',
      description: 'Full compliance with global data protection regulations',
    }
  ];

  const certifications = [
    { name: 'ISO 27001', year: 2024 },
    { name: 'SOC 2 Type II', year: 2024 },
    { name: 'GDPR', year: '2024' },
    { name: 'CCPA', year: '2024' }
  ];

  return (
    <section className="py-24 px-6 bg-background text-foreground relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-6 font-bold tracking-tight">
            Your Data is{' '}
            <span className="text-accent">
              Safe and Secure
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Enterprise-grade security standards to protect your sensitive financial data
          </p>
        </div>

        {/* Main badges grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-3xl p-8 border border-border hover:border-accent/50 hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-border`}>
                <badge.icon className="w-8 h-8 text-accent" />
              </div>
              
              <h3 className="text-2xl font-bold text-foreground mb-3">{badge.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{badge.description}</p>
            </div>
          ))}
        </div>

        {/* Certifications showcase */}
        <div className="bg-secondary/30 rounded-3xl p-12 border border-border">
          <h3 className="text-2xl font-bold text-center mb-12 tracking-tight uppercase">Certified & Compliant</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {certifications.map((cert, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 mx-auto rounded-full bg-card border-2 border-accent/30 flex items-center justify-center mb-4 group hover:border-accent hover:scale-110 transition-all duration-300 shadow-md">
                  <Shield className="w-8 h-8 text-accent" />
                </div>
                <h4 className="font-bold text-foreground mb-1 text-lg">{cert.name}</h4>
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">{cert.year}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-10">
            <h4 className="font-bold text-foreground mb-6 uppercase tracking-wider text-center md:text-left">Our Security Commitment</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border">
                <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-foreground mb-1">Regular Audits</p>
                  <p className="text-sm text-muted-foreground">Third-party security audits quarterly</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border">
                <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-foreground mb-1">24/7 Monitoring</p>
                  <p className="text-sm text-muted-foreground">Continuous threat monitoring and response</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border">
                <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-foreground mb-1">Data Backup</p>
                  <p className="text-sm text-muted-foreground">Redundant systems with daily backups</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust metrics */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div className="bg-card p-8 rounded-3xl border border-border">
            <div className="text-5xl font-bold text-accent mb-3">99.99%</div>
            <p className="text-foreground font-semibold uppercase tracking-wider text-sm">Uptime Guarantee</p>
          </div>
          <div className="bg-card p-8 rounded-3xl border border-border">
            <div className="text-5xl font-bold text-accent mb-3">0</div>
            <p className="text-foreground font-semibold uppercase tracking-wider text-sm">Data Breaches to Date</p>
          </div>
          <div className="bg-card p-8 rounded-3xl border border-border">
            <div className="text-5xl font-bold text-accent mb-3">2024</div>
            <p className="text-foreground font-semibold uppercase tracking-wider text-sm">Audited & Verified</p>
          </div>
        </div>
      </div>
    </section>
  );
}
