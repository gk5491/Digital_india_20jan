import { useState } from 'react';
import { Check, Shield, Zap, Clock, Mail, Phone, User, X } from 'lucide-react';
import { Link } from 'react-router-dom';

declare global {
  interface Window {
    Razorpay: any;
  }
}

const PurchaseSection = () => {
  const [agreed, setAgreed] = useState(false);
  const [dpdpAgreed, setDpdpAgreed] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [showTermsModal, setShowTermsModal] = useState(false);

  const isFormValid = name.trim() !== '' && email.trim() !== '' && phone.trim().length >= 10;
  const canProceed = agreed && dpdpAgreed && isFormValid;

  const handlePayment = async () => {
    // Detailed validation feedback
    if (name.trim() === '') {
      alert('Please enter your Full Name.');
      return;
    }
    if (email.trim() === '') {
      alert('Please enter your Email Address.');
      return;
    }
    if (phone.trim().length < 10) {
      alert('Please enter a valid 10-digit Phone Number.');
      return;
    }
    if (!agreed) {
      alert('Please accept the Terms and Conditions to proceed.');
      return;
    }
    if (!dpdpAgreed) {
      alert('Please consent to the DPDP Act 2023 to proceed.');
      return;
    }

    try {
      console.log('🚀 Starting payment process...');
      console.log('Form data:', { name, email, phone });
      
      // Base path for API calls
      const apiBase = import.meta.env.BASE_URL || '/';
      
      // 1. Fetch Razorpay config
      console.log('📡 Fetching payment config from API');
      const configRes = await fetch(`${apiBase}api/payment/config.php`);
      console.log('Config response status:', configRes.status);
      
      if (!configRes.ok) {
        throw new Error(`Failed to fetch config: ${configRes.statusText}`);
      }
      const config = await configRes.json();
      console.log('✅ Config fetched:', { enabled: config.enabled, hasKey: !!config.key });

      if (!config.enabled || !config.key) {
        alert('Payment system is temporarily unavailable. Please try again later.');
        return;
      }

      // 2. Create order on backend
      console.log('📡 Creating order via API');
      const orderRes = await fetch(`${apiBase}api/payment/create-razorpay-order.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      console.log('Order response status:', orderRes.status);
      
      if (!orderRes.ok) {
        const errorData = await orderRes.json().catch(() => ({}));
        console.error('❌ Order creation failed:', errorData);
        throw new Error(errorData.message || `Order creation failed: ${orderRes.statusText}`);
      }

      const orderData = await orderRes.json();
      console.log('✅ Order created:', { id: orderData.id, amount: orderData.amount, currency: orderData.currency });

      console.log('🔧 Setting up Razorpay options...');
      
      const options = {
        key: config.key,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Cybaem Tech",
        description: "Mission Digital Bharat - Website Package",
        image: "https://cybaem.com/logo.png",
        order_id: orderData.id,
        handler: async function (response: any) {
          try {
            // 3. Verify payment on backend
            const verifyRes = await fetch(`${apiBase}api/payment/verify-razorpay.php`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                customerDetails: {
                  name: name,
                  email: email,
                  contact: phone
                }
              }),
            });

            const result = await verifyRes.json();
            if (result.success) {
              console.log("Payment verified successfully");
              window.location.href = "https://forms.gle/9MsiTkTt5fisLrAMA";
            } else {
              alert("Payment verification failed. Please contact support.");
            }
          } catch (verifyError) {
            console.error("Verification error:", verifyError);
            alert("An error occurred during verification. Please contact support.");
          }
        },
        prefill: {
          name: name,
          email: email,
          contact: phone,
        },
        notes: {
          campaign: "Mission Digital Bharat - Republic Day 2026",
        },
        theme: {
          color: "#FF9933",
        },
        modal: {
          ondismiss: function () {
            console.log("Payment cancelled by user");
          }
        }
      };

      console.log('🎯 Creating Razorpay instance...');
      const rzp = new window.Razorpay(options);
      
      rzp.on('payment.failed', function (response: any) {
        console.error("❌ Payment failed:", response.error);
        alert(`Payment failed: ${response.error.description}`);
      });
      
      console.log('🚪 Opening Razorpay payment gateway...');
      rzp.open();
      console.log('✅ Razorpay gateway opened');
    } catch (error) {
      console.error("Payment initiation failed:", error);
      alert("Failed to initiate payment. Please check your internet connection and try again.");
    }
  };

  return (
    <section id="purchase" className="py-24 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-background to-background" />

      {/* Glowing orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />

      <div className="relative z-10 container max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Final Step
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            Ready to Go <span className="gradient-text">Digital</span>?
          </h2>
          <p className="text-lg text-muted-foreground">
            Secure your slot now. Limited to 26 businesses only.
          </p>
        </div>

        {/* Main purchase card */}
        <div className="card-glass rounded-2xl p-8 md:p-10 tricolor-border">
          {/* Price */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-4 mb-2">
              <span className="text-2xl text-muted-foreground line-through">₹45,000</span>
              <span className="px-3 py-1 bg-accent/20 text-accent text-sm font-medium rounded-full">67% OFF</span>
            </div>
            <div className="text-5xl md:text-6xl font-display font-black text-primary mb-1">
              ₹15,000
            </div>
            <p className="text-muted-foreground">+ 18% GST (₹2,700) = ₹17,700 Total</p>
          </div>

          {/* Contact Information */}
          <div className="mb-8">
            <h3 className="text-lg font-display font-semibold text-foreground mb-4">Your Contact Details</h3>
            <div className="space-y-4">
              {/* Name field */}
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                />
              </div>

              {/* Email field */}
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                />
              </div>

              {/* Phone field */}
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="tel"
                  placeholder="Phone Number (10 digits)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className="w-full pl-12 pr-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                />
              </div>
            </div>
          </div>

          {/* Benefits */}
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            <div className="flex items-center gap-3 p-4 bg-secondary/50 rounded-lg">
              <Zap className="w-5 h-5 text-primary" />
              <span className="text-sm">Instant Start</span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-secondary/50 rounded-lg">
              <Clock className="w-5 h-5 text-primary" />
              <span className="text-sm">7-Day Delivery</span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-secondary/50 rounded-lg">
              <Shield className="w-5 h-5 text-primary" />
              <span className="text-sm">Secure Payment</span>
            </div>
          </div>

          {/* Agreement checkboxes */}
          <div className="mb-8 space-y-4">
            {/* Terms & Conditions checkbox */}
            <label className="flex items-start gap-4 cursor-pointer group">
              <div className="relative flex-shrink-0 mt-1">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="sr-only"
                />
                <div className={`w-6 h-6 rounded border-2 transition-all ${agreed
                  ? 'bg-primary border-primary'
                  : 'border-muted-foreground/50 group-hover:border-primary'
                  }`}>
                  {agreed && <Check className="w-4 h-4 text-primary-foreground absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />}
                </div>
              </div>
              <span className="text-sm leading-relaxed relative z-20">
                I understand that this is a <span className="text-foreground font-medium">static informational website</span> and does not include e-commerce, custom software features, or unlimited revisions. I agree to the{' '}
                <span 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log('Terms clicked');
                    setShowTermsModal(true);
                  }}
                  className="text-primary hover:underline font-medium inline-block cursor-pointer relative z-30"
                >
                  terms and conditions
                </span>.
              </span>
            </label>

            {/* DPDP Act 2023 checkbox */}
            <label className="flex items-start gap-4 cursor-pointer group">
              <div className="relative flex-shrink-0 mt-1">
                <input
                  type="checkbox"
                  checked={dpdpAgreed}
                  onChange={(e) => setDpdpAgreed(e.target.checked)}
                  className="sr-only"
                />
                <div className={`w-6 h-6 rounded border-2 transition-all ${dpdpAgreed
                  ? 'bg-primary border-primary'
                  : 'border-muted-foreground/50 group-hover:border-primary'
                  }`}>
                  {dpdpAgreed && <Check className="w-4 h-4 text-primary-foreground absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />}
                </div>
              </div>
              <span className="text-sm text-muted-foreground leading-relaxed">
                I consent to the collection and processing of my personal data in accordance with India's{' '}
                <a
                  href="https://www.meity.gov.in/writereaddata/files/Digital%20Personal%20Data%20Protection%20Act%202023.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-medium"
                >
                  Digital Personal Data Protection (DPDP) Act, 2023
                </a>{' '}
                and the Privacy Policy.
              </span>
            </label>
          </div>

          {/* CTA Button */}
          <button
            onClick={handlePayment}
            disabled={!canProceed}
            className={`w-full py-5 font-display font-bold text-xl rounded-xl transition-all duration-300 ${
              canProceed
                ? 'bg-primary text-primary-foreground glow-button hover:scale-[1.02] cursor-pointer'
                : 'bg-muted text-muted-foreground cursor-not-allowed opacity-50'
            }`}
          >
            <span className="flex items-center justify-center gap-3">
  <span>PAY ₹17,700 & START NOW</span>
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </button>

          {/* Payment methods */}
          <div className="mt-6 text-center">
            <p className="text-xs text-muted-foreground mb-3">Secure Payment via</p>
            <div className="flex items-center justify-center gap-4 text-muted-foreground/60">
              <span className="text-sm font-medium">Razorpay</span>
              <span>•</span>
              <span className="text-sm font-medium">UPI</span>
              <span>•</span>
              <span className="text-sm font-medium">Cards</span>
              <span>•</span>
              <span className="text-sm font-medium">Net Banking</span>
            </div>
          </div>
        </div>

        {/* Post-payment info */}
        <div className="mt-8 p-6 bg-accent/5 border border-accent/20 rounded-xl">
          <h4 className="font-display font-semibold text-foreground mb-3 flex items-center gap-2">
            <Check className="w-5 h-5 text-accent" />
            What happens after payment?
          </h4>
          <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
            <li>You'll receive an instant payment confirmation email</li>
            <li>Auto-redirect to our Project Intake Form (Google Form)</li>
            <li>Submit your content, logo, and preferences</li>
            <li>We build your website within 7 days</li>
            <li>Receive your "Go Live" credentials via email</li>
          </ol>
        </div>
      </div>

      {/* Terms Modal */}
      {showTermsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm" onClick={() => setShowTermsModal(false)}>
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-background border border-primary/20 rounded-2xl shadow-2xl" onClick={(e) => e.stopPropagation()}>
            {/* Close button */}
            <button 
              onClick={() => setShowTermsModal(false)}
              className="sticky top-4 right-4 float-right z-10 p-2 rounded-lg bg-secondary/80 hover:bg-secondary text-foreground transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8 md:p-12">
              {/* Header */}
              <div className="text-center mb-8">
                <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase mb-4">
                  Legal Agreement
                </span>
                <h2 className="text-3xl md:text-4xl font-display font-black mb-4 tracking-tight">
                  Terms and <span className="gradient-text">Conditions</span>
                </h2>
                <p className="text-muted-foreground">
                  Please read these terms carefully before proceeding
                </p>
              </div>

              {/* Quick Summary */}
              <div className="p-6 rounded-xl bg-secondary/30 border border-primary/10 mb-8">
                <h3 className="text-lg font-display font-bold mb-3 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  Quick Summary
                </h3>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1">
                    <p className="text-muted-foreground"><strong className="text-foreground">Service:</strong> 6-Page Static Website</p>
                    <p className="text-muted-foreground"><strong className="text-foreground">Price:</strong> ₹15,000 + GST (₹17,700 Total)</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-muted-foreground"><strong className="text-foreground">Delivery:</strong> 7 working days</p>
                    <p className="text-muted-foreground"><strong className="text-foreground">Support:</strong> Email-only</p>
                  </div>
                </div>
              </div>

              {/* Terms Content */}
              <div className="space-y-8 text-sm">
                <section>
                  <h3 className="text-xl font-display font-bold text-foreground mb-3">1. Introduction</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    These Terms and Conditions govern your participation in the "Mission Digital Bharat" initiative by Cybaem Tech. By proceeding with the payment, you acknowledge that you have read, understood, and agree to be bound by these Terms.
                  </p>
                </section>

                <section>
                  <h3 className="text-xl font-display font-bold text-foreground mb-3">2. Service Inclusions</h3>
                  <ul className="grid sm:grid-cols-2 gap-2 ml-4">
                    {[
                      "Up to 6 HTML/CSS Pages",
                      "Responsive Design",
                      "1 Year Premium Hosting",
                      "SSL Certificate",
                      "Basic SEO Optimization",
                      "Google Map & WhatsApp Integration"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-muted-foreground">
                        <Check className="w-4 h-4 text-primary shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className="text-xl font-display font-bold text-foreground mb-3">3. Exclusions</h3>
                  <ul className="space-y-1 ml-4">
                    {[
                      "E-commerce functionality",
                      "Admin dashboards",
                      "Dynamic user accounts",
                      "Custom software development",
                      "Content writing services",
                      "Logo design"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-muted-foreground">
                        <Zap className="w-4 h-4 text-accent shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className="text-xl font-display font-bold text-foreground mb-3">4. Refund Policy</h3>
                  <div className="grid sm:grid-cols-3 gap-3">
                    <div className="p-3 rounded-lg bg-secondary/50 border border-border">
                      <p className="text-xs font-bold text-primary mb-1">100% Refund</p>
                      <p className="text-xs text-muted-foreground">Within 24 hours before form submission</p>
                    </div>
                    <div className="p-3 rounded-lg bg-secondary/50 border border-border">
                      <p className="text-xs font-bold text-accent mb-1">50% Refund</p>
                      <p className="text-xs text-muted-foreground">After form, before work starts</p>
                    </div>
                    <div className="p-3 rounded-lg bg-secondary/50 border border-border">
                      <p className="text-xs font-bold text-muted-foreground mb-1">No Refund</p>
                      <p className="text-xs text-muted-foreground">Once development begins</p>
                    </div>
                  </div>
                </section>

                <section>
                  <h3 className="text-xl font-display font-bold text-foreground mb-3">5. Data Protection</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    In compliance with India's Digital Personal Data Protection (DPDP) Act, 2023, we collect only necessary data for service delivery. Payment information is handled securely by Razorpay.
                  </p>
                </section>
              </div>

              {/* Footer */}
              <div className="mt-8 pt-6 border-t border-border text-center">
                <p className="text-sm text-muted-foreground mb-4">
                  For inquiries: <a href="mailto:info@cybaemtech.com" className="text-primary hover:underline">info@cybaemtech.com</a>
                </p>
                <button 
                  onClick={() => setShowTermsModal(false)}
                  className="px-6 py-3 bg-primary text-primary-foreground font-display font-bold rounded-lg hover:scale-105 transition-transform"
                >
                  I Understand
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PurchaseSection;
