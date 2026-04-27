import { Star, CheckCircle2 } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      quote: 'AI Accountant has completely transformed how we handle our books. What used to take our team 3 days now takes 2 hours. The accuracy is incredible.',
      author: 'Sarah Mitchell',
      role: 'CEO, TechStart Solutions',
      rating: 5,
      avatar: '👩‍💼',
      company: 'TechStart Solutions',
      result: '75% time saved'
    },
    {
      quote: 'The invoice matching feature alone has saved us countless hours. It\'s like having an expert accountant working 24/7 without the overhead costs.',
      author: 'James Rodriguez',
      role: 'Finance Director, GrowthCo',
      rating: 5,
      avatar: '👨‍💼',
      company: 'GrowthCo Ventures',
      result: '99% automation'
    },
    {
      quote: 'We\'ve processed over 10,000 transactions with AI Accountant. The time savings and accuracy have been game-changing for our business and our team morale.',
      author: 'Emily Chen',
      role: 'Founder, CloudScale',
      rating: 5,
      avatar: '👩‍🔬',
      company: 'CloudScale Inc',
      result: 'Zero errors'
    }
  ];

  return (
    <section id="testimonials" className="py-24 px-6 bg-background text-foreground border-y border-border relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-6 font-bold tracking-tight">
            Real Results,{' '}
            <span className="text-accent">
              Real Success
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">What our customers are saying about AI Accountant</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-3xl p-8 border border-border hover:border-accent/50 hover:shadow-xl transition-all duration-300"
            >
              {/* Top accent */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-accent rounded-full"></div>

              {/* Star rating */}
              <div className="flex gap-1 mb-6 pt-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-card-foreground mb-6 leading-relaxed text-lg">
                "{testimonial.quote}"
              </p>

              {/* Result badge */}
              <div className="mb-6 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-sm font-semibold uppercase tracking-wider text-accent">{testimonial.result}</span>
              </div>

              {/* Author info */}
              <div className="border-t border-border pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust section */}
        <div className="bg-card rounded-3xl p-12 text-foreground relative overflow-hidden border border-border">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10"></div>
          
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">Your Financial Confidence, Backed by Our Guarantee</h3>
            <p className="text-lg mb-10 text-muted-foreground max-w-2xl">
              We stand behind our AI with a 100% accuracy guarantee. If we make a mistake, we fix it free of charge. Your data is secure with bank-level encryption.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary border border-border flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1 text-foreground">ISO 27001 Certified</h4>
                  <p className="text-sm text-muted-foreground">Enterprise-grade security standards</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary border border-border flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1 text-foreground">SOC 2 Type II</h4>
                  <p className="text-sm text-muted-foreground">Security and reliability audited</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary border border-border flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1 text-foreground">Bank-Level Security</h4>
                  <p className="text-sm text-muted-foreground">256-bit AES encryption</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}