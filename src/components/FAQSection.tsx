import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "What exactly is included in the ₹15,000 package?",
    answer: "You get a complete 6-page professional website (Home, About, Services, Gallery, Contact, Terms), 1 year of premium hosting, 1 business email ID (info@yourbrand.com), mobile responsive design, WhatsApp chat button integration, and Google Map integration. That's everything you need to establish a professional online presence."
  },
  {
    question: "Why is it so cheap? Is there a catch?",
    answer: "No catch! We've optimized our workflow using pre-designed templates and a zero-meeting process. By eliminating sales calls and using standardized designs, we pass the savings directly to you. The only 'catch' is that we have strict boundaries - no e-commerce, no custom features, and you must provide your own content."
  },
  {
    question: "What if I don't have a domain name?",
    answer: "No problem! If you don't have a domain, we'll help you purchase one. Domain costs are separate and will be billed at actuals (typically ₹500-1500/year depending on the extension you choose like .com, .in, etc.)."
  },
  {
    question: "How does the 7-day delivery work?",
    answer: "Once you complete payment and submit the intake form with all your content (logo, text, images), our team begins work immediately. We deliver the first draft within 5 days, and after one round of minor tweaks, your site goes live by Day 7. This timeline requires you to provide all materials promptly."
  },
  {
    question: "Can I get a refund if I'm not satisfied?",
    answer: "Due to the heavily discounted nature of this offer, we do not offer refunds once work has begun. However, if your requirements don't match what we offer (e.g., you need e-commerce), we'll issue a full refund before starting any work. We recommend reading the 'Iron-Clad Rules' section carefully before purchasing."
  },
  {
    question: "What if I need more pages or features later?",
    answer: "This package is designed as a launchpad. After your site is live, you can always upgrade with additional pages, features, or even e-commerce functionality at our standard rates. Many clients use this as a starting point and expand later."
  },
  {
    question: "Do I need to provide all content myself?",
    answer: "Yes. You must provide: your logo (high resolution), brand colors, all text content (About Us, Services descriptions, contact info), and any images you want on the site. We do not provide content writing or stock images in this package."
  },
  {
    question: "What happens after the 1-year hosting expires?",
    answer: "Before your hosting expires, we'll send you a renewal reminder. You can renew at our standard hosting rates (approximately ₹3,000-5,000/year) or transfer your website to any hosting provider of your choice. You own your website completely."
  },
  {
    question: "Is this offer really limited to 26 businesses?",
    answer: "Yes, absolutely. We're limiting this to 26 slots to celebrate Republic Day 2026 and to ensure we can maintain quality with our small team. Once 26 payments are received or January 26th passes (whichever comes first), this offer closes permanently."
  },
  {
    question: "How do I contact you if I have more questions?",
    answer: "For this express offer, all communication happens via email at info@cybaemtech.com. We typically respond within 24 hours. Remember, this is a zero-meeting service, so we handle everything digitally to keep costs low for you."
  }
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-24 px-4 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />

      <div className="relative z-10 container max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <HelpCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Got Questions?</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know before claiming your slot
          </p>
        </div>

        <div className="card-glass rounded-2xl p-6 md:p-8">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border/50 rounded-xl px-6 data-[state=open]:border-primary/30 transition-colors"
              >
                <AccordionTrigger className="text-left font-display font-medium text-foreground hover:text-primary py-5 [&[data-state=open]]:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Still have questions */}
        <div className="mt-10 text-center">
          <p className="text-muted-foreground mb-4">
            Still have questions? We're here to help!
          </p>
          <a
            href="mailto:info@cybaemtech.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-secondary/80 hover:bg-secondary text-foreground font-medium rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Email Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
