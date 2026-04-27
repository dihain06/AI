import { ArrowRight, Zap, Users, Shield } from 'lucide-react';

export function CTASection() {
  return (
    <section className="py-24 px-6 relative overflow-hidden bg-primary text-primary-foreground">
      {/* Animated background */}
      <div className="absolute inset-0 bg-primary"></div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%27 height=%2760%27 viewBox=%270 0 60 60%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cg fill=%27none%27 fill-rule=%27evenodd%27%3E%3Cg fill=%27%23ffffff%27 fill-opacity=%270.03%27%3E%3Cpath d=%27M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%27/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Ready to Transform Your Accounting?
          </h2>
          <p className="text-xl max-w-2xl mx-auto mb-8 opacity-80">
            Join thousands of businesses saving time, reducing errors, and getting back to what matters most.
          </p>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-primary-foreground/5 backdrop-blur-lg rounded-2xl p-6 border border-primary-foreground/10">
            <div className="w-12 h-12 bg-primary-foreground/10 rounded-xl flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-bold mb-2">Get Started in Minutes</h3>
            <p className="text-sm opacity-70">No credit card required. 14-day free trial with full access.</p>
          </div>

          <div className="bg-primary-foreground/5 backdrop-blur-lg rounded-2xl p-6 border border-primary-foreground/10">
            <div className="w-12 h-12 bg-primary-foreground/10 rounded-xl flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-bold mb-2">Expert Support</h3>
            <p className="text-sm opacity-70">Our team is here to help you succeed every step of the way.</p>
          </div>

          <div className="bg-primary-foreground/5 backdrop-blur-lg rounded-2xl p-6 border border-primary-foreground/10">
            <div className="w-12 h-12 bg-primary-foreground/10 rounded-xl flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-bold mb-2">Enterprise Security</h3>
            <p className="text-sm opacity-70">Your data is protected with bank-level encryption and compliance.</p>
          </div>
        </div>

        {/* Main CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="px-8 py-4 bg-accent text-accent-foreground rounded-full hover:opacity-90 transition-all duration-300 font-bold text-lg flex items-center gap-2 group shadow-xl">
            Start Your Free Trial
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-8 py-4 bg-transparent border border-primary-foreground/30 text-primary-foreground rounded-full hover:bg-primary-foreground/10 transition-all duration-300 font-bold text-lg flex items-center gap-2 group">
            Schedule a Demo
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Trust info */}
        <div className="mt-16 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider opacity-60">Trusted by industry leaders</p>
          <div className="flex flex-wrap justify-center gap-6 opacity-80 text-sm">
            <span className="font-semibold flex items-center gap-1"><span className="text-accent">✓</span> 10,000+ Happy Customers</span>
            <span className="font-semibold flex items-center gap-1"><span className="text-accent">✓</span> 98.5% Accuracy</span>
            <span className="font-semibold flex items-center gap-1"><span className="text-accent">✓</span> 24/7 Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}
