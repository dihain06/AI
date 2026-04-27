import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Is there a free trial available?',
      answer: 'Yes! We offer a 14-day free trial with full access to all features. No credit card required to start.'
    },
    {
      question: 'Can I integrate my own bank?',
      answer: 'Absolutely. AI Accountant supports integration with over 12,000 financial institutions worldwide through secure bank-level connections.'
    },
    {
      question: 'What is your cancellation policy?',
      answer: 'You can cancel anytime with no penalties. Your data remains accessible for 30 days after cancellation, and you can export it at any time.'
    },
    {
      question: 'How does billing work?',
      answer: 'We offer flexible monthly and annual billing options. Annual plans include a 20% discount. You can upgrade, downgrade, or cancel at any time.'
    },
    {
      question: 'Can other team members access my account?',
      answer: 'Yes! All plans include multi-user access with customizable permission levels. Add your team, accountant, or bookkeeper with role-based access controls.'
    },
    {
      question: 'What makes AI Accountant different?',
      answer: 'Unlike traditional accounting software, AI Accountant uses advanced AI to read and understand transactions in plain English, automatically categorizing and reconciling everything. It\'s like having an expert accountant working 24/7.'
    }
  ];

  return (
    <section id="faq" className="py-24 px-6 bg-secondary/30 text-foreground border-t border-border">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 font-bold tracking-tight">
            Frequently Asked{' '}
            <span className="text-accent">
              Questions
            </span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-card rounded-2xl border border-border overflow-hidden hover:border-accent/30 transition-colors">
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-lg pr-4 text-foreground">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-accent flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-20 text-center bg-card border border-border rounded-3xl p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -z-10"></div>
          <h3 className="text-3xl mb-4 font-bold text-foreground tracking-tight">Ready to Transform Your Accounting?</h3>
          <p className="text-lg mb-8 text-muted-foreground max-w-2xl mx-auto">
            Join thousands of businesses already saving time and money with AI Accountant.
          </p>
          <button className="px-8 py-4 bg-primary text-primary-foreground rounded-full hover:opacity-90 transition font-bold shadow-lg">
            Start Your Free Trial
          </button>
        </div>
      </div>
    </section>
  );
}