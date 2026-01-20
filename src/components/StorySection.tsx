import AshokaChakra from './AshokaChakra';

const StorySection = () => {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      {/* Decorative chakra */}
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 opacity-5">
        <AshokaChakra size={400} />
      </div>

      <div className="relative z-10 container max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            The Story
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            India is <span className="gradient-text">Rising</span>.
            <br />
            Your Business Should Too.
          </h2>
        </div>

        <div className="card-glass rounded-2xl p-8 md:p-12 tricolor-border">
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              We believe every Indian entrepreneur deserves a{' '}
              <span className="text-foreground font-medium">world-class digital identity</span>{' '}
              without the agency price tag.
            </p>
            <p>
              For <span className="text-primary font-semibold">Republic Day 2026</span>,{' '}
              <span className="text-foreground font-medium">Cybaem Tech</span> is removing the barrier to entry.
            </p>
            <p className="text-xl text-foreground font-display">
              "आत्मनिर्भर भारत की ओर एक कदम — Let's make your business Atmanirbhar online."
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-10 pt-10 border-t border-border">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-primary">26</div>
              <div className="text-sm text-muted-foreground">Startups Only</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-primary">7</div>
              <div className="text-sm text-muted-foreground">Day Delivery</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-primary">₹30K</div>
              <div className="text-sm text-muted-foreground">You Save</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
