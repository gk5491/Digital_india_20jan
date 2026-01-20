import CountdownTimer from './CountdownTimer';
import SlotCounter from './SlotCounter';
import AshokaChakra from './AshokaChakra';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20 px-4">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--navy-light))_0%,hsl(var(--navy))_70%)]" />
      
      {/* Indian Flag Animated Blur Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Saffron stripe - diagonal wave */}
        <div 
          className="absolute -top-10 -left-10 w-[130%] h-[38%] bg-saffron/45 blur-[45px] animate-flag-diagonal origin-top-left"
        />
        {/* White/Light stripe - center wave */}
        <div 
          className="absolute top-[26%] -left-5 w-[120%] h-[32%] bg-foreground/20 blur-[35px] animate-flag-wave-reverse origin-center"
        />
        {/* Green stripe - diagonal wave */}
        <div 
          className="absolute -bottom-10 -left-10 w-[130%] h-[38%] bg-indian-green/45 blur-[45px] animate-flag-wave origin-bottom-left"
        />
      </div>
      
      {/* Floating Ashoka Chakra decorations */}
      <div className="absolute top-20 left-10 opacity-10 float">
        <AshokaChakra size={80} />
      </div>
      <div className="absolute bottom-32 right-10 opacity-10 float-delayed">
        <AshokaChakra size={60} />
      </div>
      
      {/* Tricolor gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-saffron via-foreground to-indian-green" />
      
      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indian-green/10 rounded-full blur-3xl" />

      <div className="relative z-10 container max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 border border-primary/30 mb-8 animate-fade-in-up">
          <span className="text-2xl">🇮🇳</span>
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Republic Day 2026 Special</span>
        </div>

        {/* Main headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-black mb-6 leading-tight animate-fade-in-up animation-delay-200">
          This Republic Day,{' '}
          <span className="gradient-text">Let's Put Your Business</span>
          <br />
          <span className="gradient-text">on the Map.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-fade-in-up animation-delay-400">
          Join <span className="text-primary font-semibold">"Mission Digital Bharat"</span> — We are building professional websites for{' '}
          <span className="text-foreground font-semibold">26 Indian Startups</span> for a flat fee.
        </p>

        {/* Countdown Timer */}
        <div className="mb-8 animate-fade-in-up animation-delay-600">
          <p className="text-sm text-muted-foreground mb-4 uppercase tracking-wider">Offer Ends In</p>
          <CountdownTimer />
        </div>

        {/* Slot Counter */}
        <div className="mb-10 animate-fade-in-up animation-delay-800">
          <SlotCounter totalSlots={26} takenSlots={17} />
        </div>

        {/* CTA Button */}
        <div className="animate-scale-in animation-delay-800">
          <a
            href="#purchase"
            className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-display font-bold text-lg rounded-lg glow-button hover:scale-105 transition-transform duration-300"
          >
            <span>Claim Your Slot — ₹15,000</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <p className="mt-4 text-sm text-muted-foreground">
            <span className="line-through text-muted-foreground/60">₹45,000</span>{' '}
            <span className="text-accent font-semibold">Save ₹30,000</span>
          </p>
        </div>

        {/* Trust badges */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground animate-fade-in-up animation-delay-800">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>7-Day Delivery</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Secure Payment</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Zero Meetings</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
