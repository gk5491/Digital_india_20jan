import { X, AlertTriangle } from 'lucide-react';

const rules = [
  {
    title: 'No E-commerce',
    description: 'We do not build online stores or payment gateways in this package.',
  },
  {
    title: 'No Meetings',
    description: 'This is a zero-touch digital express service. Everything handled via email.',
  },
  {
    title: 'No Content Writing',
    description: 'You must provide your own logo, images, and text content.',
  },
  {
    title: 'No Major Revisions',
    description: 'One round of minor tweaks included. Major changes are chargeable.',
  },
];

const RulesSection = () => {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-secondary/30" />
      
      {/* Warning stripes decoration */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-[repeating-linear-gradient(90deg,hsl(var(--primary))_0px,hsl(var(--primary))_20px,hsl(var(--background))_20px,hsl(var(--background))_40px)]" />

      <div className="relative z-10 container max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 text-destructive mb-4">
            <AlertTriangle className="w-4 h-4" />
            <span className="text-sm font-medium">Important</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            The <span className="text-destructive">"Iron-Clad"</span> Rules
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            To keep this price low and delivery fast (7 Days), we have strict boundaries.
            <br />
            <span className="text-foreground font-medium">Please read carefully before purchasing.</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {rules.map((rule, index) => (
            <div
              key={rule.title}
              className="bg-card/50 backdrop-blur-sm border border-destructive/20 rounded-xl p-6 hover:border-destructive/40 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
                  <X className="w-5 h-5 text-destructive" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground mb-2">{rule.title}</h3>
                  <p className="text-sm text-muted-foreground">{rule.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-primary/5 border border-primary/20 rounded-xl text-center">
          <p className="text-muted-foreground">
            <span className="text-primary font-semibold">Why these rules?</span> We've optimized our process to deliver 
            professional websites at 1/3rd the market price. These boundaries let us maintain quality while keeping costs low.
          </p>
        </div>
      </div>
    </section>
  );
};

export default RulesSection;
