import { ArrowLeft, Check, Shield, Zap, Clock, Mail, Phone, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';

const TermsAndConditions = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary-foreground">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-primary/10">
        <div className="container max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group">
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span className="font-medium">Back to Home</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground">Republic Day Special</span>
          </div>
        </div>
      </header>

      {/* Hero Header */}
      <section className="relative pt-20 pb-12 border-b border-primary/5">
        <div className="container max-w-4xl mx-auto px-4 text-center">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase mb-4">
            Legal Agreement
          </span>
          <h1 className="text-4xl md:text-6xl font-display font-black mb-6 tracking-tight">
            Terms and <span className="gradient-text">Conditions</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Please read these terms carefully before proceeding with the Mission Digital Bharat campaign.
          </p>
        </div>
      </section>

      {/* Content */}
      <main className="container max-w-4xl mx-auto px-4 py-16 relative">
        <div className="grid gap-16">
          {/* Quick Summary Card */}
          <div className="p-8 rounded-2xl bg-secondary/30 border border-primary/10 backdrop-blur-sm shadow-xl">
            <h2 className="text-xl font-display font-bold mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Quick Summary
            </h2>
            <div className="grid sm:grid-cols-2 gap-6 text-sm">
              <div className="space-y-2">
                <p className="text-muted-foreground"><strong className="text-foreground">Service:</strong> 6-Page Static Website</p>
                <p className="text-muted-foreground"><strong className="text-foreground">Price:</strong> ₹15,000 + GST (₹17,700 Total)</p>
              </div>
              <div className="space-y-2">
                <p className="text-muted-foreground"><strong className="text-foreground">Delivery:</strong> 7 working days post-form submission</p>
                <p className="text-muted-foreground"><strong className="text-foreground">Support:</strong> Email-only (Zero-Touch model)</p>
              </div>
            </div>
          </div>

          <div className="space-y-12">
            <section className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-foreground flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold border border-primary/20">01</span>
                Introduction
              </h2>
              <p className="text-muted-foreground leading-relaxed pl-11">
                These Terms and Conditions ("Terms") govern your participation in the "Mission Digital Bharat" initiative 
                by Cybaem Tech. By proceeding with the payment, you acknowledge that you have read, understood, and agree 
                to be bound by these Terms.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-foreground flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold border border-primary/20">02</span>
                Definition of Service
              </h2>
              <div className="pl-11 space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  The "Mission Digital Bharat" package includes a Static Informational Website with the following specifications:
                </p>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {[
                    "Up to 6 HTML/CSS Pages",
                    "Responsive Design (Mobile/Desktop)",
                    "1 Year Premium Shared Hosting",
                    "SSL Certificate Integration",
                    "Basic SEO Optimization",
                    "Google Map & WhatsApp Integration"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-foreground flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold border border-primary/20">03</span>
                Exclusions
              </h2>
              <div className="pl-11 space-y-4">
                <p className="text-muted-foreground leading-relaxed italic font-medium">
                  The package explicitly excludes the following functionalities:
                </p>
                <ul className="space-y-2">
                  {[
                    "Admin Dashboards (WordPress, Shopify, etc.)",
                    "E-commerce functionality (Carts, checkouts, listings)",
                    "Dynamic User Accounts (Logins, profiles, databases)",
                    "Custom Software Development or complex APIs",
                    "Content Writing (Client must provide all text content)",
                    "Logo design or branding services"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Zap className="w-4 h-4 text-accent shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-foreground flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold border border-primary/20">04</span>
                Zero-Touch Model
              </h2>
              <div className="pl-11 p-6 rounded-xl bg-accent/5 border border-accent/10">
                <p className="text-muted-foreground leading-relaxed">
                  To ensure 7-day delivery at this price, we operate on a strict <span className="text-foreground font-bold italic">Zero-Touch model</span>. No sales calls, discovery meetings, or phone consultations are provided. All communication happens via the Project Intake Form and email.
                </p>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-foreground flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold border border-primary/20">05</span>
                Refund Policy
              </h2>
              <div className="pl-11 grid sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                  <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">100% Refund</p>
                  <p className="text-sm text-muted-foreground">Within 24 hours of payment AND before form submission.</p>
                </div>
                <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                  <p className="text-xs font-bold uppercase tracking-widest text-accent mb-2">50% Refund</p>
                  <p className="text-sm text-muted-foreground">Before work begins but after form submission.</p>
                </div>
                <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">No Refund</p>
                  <p className="text-sm text-muted-foreground">Once website development has started or site is live.</p>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-foreground flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold border border-primary/20">06</span>
                Intellectual Property
              </h2>
              <p className="text-muted-foreground leading-relaxed pl-11">
                Upon full payment and project delivery, you own the final website. You must ensure you have legal rights to all content (logos, text, images) you provide. We retain the right to showcase the work in our portfolio.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-foreground flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold border border-primary/20">07</span>
                Data Protection
              </h2>
              <p className="text-muted-foreground leading-relaxed pl-11">
                In compliance with India's <span className="text-foreground font-medium">Digital Personal Data Protection (DPDP) Act, 2023</span>, we collect only necessary data for service delivery. Payment information is handled securely by Razorpay and never stored on our servers.
              </p>
            </section>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-24 text-center space-y-8">
          <div className="p-1 rounded-2xl bg-gradient-to-r from-orange-500 via-white to-green-500">
            <div className="bg-background rounded-[15px] p-8 md:p-12">
              <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">Ready to Launch?</h3>
              <p className="text-muted-foreground mb-8">Secure your slot now. Only 26 spots available for Republic Day 2026.</p>
              <Link 
                to="/#purchase" 
                className="inline-flex items-center gap-3 px-10 py-4 bg-primary text-primary-foreground font-display font-bold text-lg rounded-xl hover:scale-105 transition-all glow-button"
              >
                <span>CLAIM YOUR SLOT NOW</span>
                <ArrowLeft className="w-5 h-5 rotate-180" />
              </Link>
            </div>
          </div>
          
          <div className="flex flex-col items-center gap-4 text-muted-foreground">
            <p className="text-sm">For legal inquiries: <a href="mailto:info@cybaemtech.com" className="text-primary hover:underline">info@cybaemtech.com</a></p>
            <div className="flex items-center gap-4 opacity-50">
              <span className="text-xs font-medium">CYBAEM TECH</span>
              <span className="w-1 h-1 rounded-full bg-muted-foreground" />
              <span className="text-xs font-medium">MISSION DIGITAL BHARAT</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-primary/10 py-12 bg-secondary/20">
        <div className="container max-w-4xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-muted-foreground">
          <p>© 2026 Cybaem Tech. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <Link to="/terms" className="text-foreground font-medium">Terms</Link>
            <a href="https://cybaem.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Company</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TermsAndConditions;
