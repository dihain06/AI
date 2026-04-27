import { Menu, X, Zap } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-md z-50 border-b border-border shadow-sm px-6">
      <div className="max-w-7xl mx-auto py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
              <Zap className="w-5 h-5 text-accent-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">
              AI Accountant
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-12">
            <a href="#features" className="text-muted-foreground hover:text-accent transition font-medium">Features</a>
            <a href="#how-it-works" className="text-muted-foreground hover:text-accent transition font-medium">How It Works</a>
            <a href="#testimonials" className="text-muted-foreground hover:text-accent transition font-medium">Testimonials</a>
            <a href="#faq" className="text-muted-foreground hover:text-accent transition font-medium">FAQ</a>
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <button className="px-6 py-2 text-muted-foreground hover:text-foreground transition font-semibold">
              Log In
            </button>
            <button className="px-6 py-2 bg-accent text-accent-foreground rounded-full hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:scale-105 transition-all font-bold">
              Start Free Trial
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 hover:bg-secondary rounded-lg transition text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 flex flex-col gap-3 border-t border-border pt-4">
            <a href="#features" className="px-4 py-2 text-muted-foreground hover:text-accent hover:bg-secondary rounded-lg transition font-medium">
              Features
            </a>
            <a href="#how-it-works" className="px-4 py-2 text-muted-foreground hover:text-accent hover:bg-secondary rounded-lg transition font-medium">
              How It Works
            </a>
            <a href="#testimonials" className="px-4 py-2 text-muted-foreground hover:text-accent hover:bg-secondary rounded-lg transition font-medium">
              Testimonials
            </a>
            <a href="#faq" className="px-4 py-2 text-muted-foreground hover:text-accent hover:bg-secondary rounded-lg transition font-medium">
              FAQ
            </a>
            <div className="flex flex-col gap-3 pt-2 mt-2 border-t border-border/50">
              <button className="px-6 py-3 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition w-full font-semibold">
                Log In
              </button>
              <button className="px-6 py-3 bg-accent text-accent-foreground rounded-full hover:opacity-90 transition w-full font-bold shadow-sm">
                Start Free Trial
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}