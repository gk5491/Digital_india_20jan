import { Check } from 'lucide-react';

const features = [
  {
    title: '6-Page Professional Website',
    description: 'Home, About, Services, Gallery, Contact, Terms',
    icon: '🌐',
  },
  {
    title: '1 Year Premium Hosting',
    description: 'Fast, secure hosting included free',
    icon: '☁️',
  },
  {
    title: '1 Business Email ID',
    description: 'info@yourbrand.com',
    icon: '📧',
  },
  {
    title: 'Mobile Responsive Design',
    description: 'Looks perfect on all devices',
    icon: '📱',
  },
  {
    title: 'WhatsApp Chat Button',
    description: 'Direct customer communication',
    icon: '💬',
  },
  {
    title: 'Google Map Integration',
    description: 'Help customers find you easily',
    icon: '📍',
  },
];

const PackageSection = () => {
  return (
    <section id="package" className="py-24 px-4 relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-navy-light/50 to-background" />

      <div className="relative z-10 container max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            What You Get
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            The <span className="gradient-text">"Digital Launchpad"</span> Kit
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to establish your professional online presence
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group card-glass rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl">{feature.icon}</div>
                <div>
                  <h3 className="font-display font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Price card */}
        <div className="max-w-lg mx-auto">
          <div className="card-glass rounded-2xl p-8 text-center tricolor-border pulse-glow">
            <div className="mb-6">
              <span className="text-muted-foreground line-through text-xl">₹45,000</span>
              <div className="flex items-center justify-center gap-2 mt-2">
                <span className="text-5xl md:text-6xl font-display font-black text-primary">₹15,000</span>
                <span className="text-muted-foreground">+ GST</span>
              </div>
              <div className="inline-block mt-3 px-4 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium">
                Save ₹30,000 (67% OFF)
              </div>
            </div>

            <ul className="space-y-3 mb-8 text-left">
              {['100% Upfront Payment', 'Zero Hidden Charges', '7-Day Guaranteed Delivery', 'No Meetings Required'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-muted-foreground">
                  <Check className="w-5 h-5 text-accent flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            
            <button
              onClick={() => {
                const element = document.getElementById('purchase');
                element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="block w-full py-4 bg-primary text-primary-foreground font-display font-bold text-lg rounded-lg glow-button hover:scale-[1.02] transition-transform duration-300"
            >
              Claim Your Slot Now →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PackageSection;
