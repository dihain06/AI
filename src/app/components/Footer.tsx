import { Mail, Twitter, Linkedin, Github, Award, Shield, CheckCircle, Zap } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-background text-foreground py-24 px-6 relative overflow-hidden border-t border-border">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto">
        {/* Trust section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 pb-16 border-b border-border">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0 border border-border">
              <Award className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h4 className="text-foreground font-bold mb-1">Certified & Secure</h4>
              <p className="text-sm text-muted-foreground">ISO 27001 & SOC 2 Type II</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0 border border-border">
              <Shield className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h4 className="text-foreground font-bold mb-1">Bank-Level Security</h4>
              <p className="text-sm text-muted-foreground">256-bit AES Encryption</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0 border border-border">
              <CheckCircle className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h4 className="text-foreground font-bold mb-1">99.99% Uptime</h4>
              <p className="text-sm text-muted-foreground">Guaranteed Availability</p>
            </div>
          </div>
        </div>

        {/* Links section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6 group cursor-pointer">
              <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6 text-accent-foreground" />
              </div>
              <span className="text-2xl font-bold text-foreground">AI Accountant</span>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-8 max-w-sm">
              Automate your accounting with AI. Get your books done in minutes, not hours, with the power of artificial intelligence.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 bg-secondary border border-border hover:border-accent/50 text-foreground hover:text-accent rounded-xl flex items-center justify-center transition-all duration-300 shadow-sm">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 bg-secondary border border-border hover:border-accent/50 text-foreground hover:text-accent rounded-xl flex items-center justify-center transition-all duration-300 shadow-sm">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 bg-secondary border border-border hover:border-accent/50 text-foreground hover:text-accent rounded-xl flex items-center justify-center transition-all duration-300 shadow-sm">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-foreground font-bold mb-6 tracking-wider uppercase text-sm">Product</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors">Features</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors">Pricing</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors">Case Studies</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors">Integrations</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors">API</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-bold mb-6 tracking-wider uppercase text-sm">Company</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors">About Us</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors">Blog</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors">Careers</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors">Press</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-bold mb-6 tracking-wider uppercase text-sm">Resources</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors">Help Center</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors">Documentation</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors">Security</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors">Status</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors">Changelog</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-border pt-8 mt-16">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <p className="text-sm font-medium text-foreground">&copy; 2024 AI Accountant. All rights reserved.</p>
              <p className="text-xs text-muted-foreground mt-2">Trusted by thousands of businesses worldwide</p>
            </div>

            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-accent" />
              <a href="mailto:hello@aiaccountant.com" className="text-sm font-semibold hover:text-accent transition-colors">
                hello@aiaccountant.com
              </a>
            </div>

            <div className="flex gap-3">
              <span className="text-xs font-bold uppercase tracking-wider bg-secondary border border-border px-4 py-2 rounded-full">SOC 2 Type II</span>
              <span className="text-xs font-bold uppercase tracking-wider bg-secondary border border-border px-4 py-2 rounded-full">ISO 27001</span>
              <span className="text-xs font-bold uppercase tracking-wider bg-secondary border border-border px-4 py-2 rounded-full">GDPR</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}