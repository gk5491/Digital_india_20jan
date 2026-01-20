import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

import tImoexoImg from '@/assets/portfolio/t-imoexo.png';
import asthaRuralImg from '@/assets/portfolio/astha-rural.png';
import pioneerImg from '@/assets/portfolio/pioneer-manufacturing.png';
import ooneImg from '@/assets/portfolio/oone-technologies.png';
import rasaiorImg from '@/assets/portfolio/rasaior.png';

const projects = [
  {
    name: 'T-Imoexo',
    category: 'Export & Trade',
    tagline: 'Designed for Global Reach.',
    url: 'https://www.t-imoexo.com',
    image: tImoexoImg,
  },
  {
    name: 'Astha Rural',
    category: 'Non-Profit Organization',
    tagline: 'Simplicity and Trust combined.',
    url: 'https://astharural.org',
    image: asthaRuralImg,
  },
  {
    name: 'Pioneer Manufacturing',
    category: 'Industrial',
    tagline: 'Showcasing infrastructure and scale.',
    url: 'https://pioneermanufacturing.co.in',
    image: pioneerImg,
  },
  {
    name: 'Oone Technologies',
    category: 'IT Services',
    tagline: 'Modern UI for the Tech Industry.',
    url: 'https://oonetechnologies.com',
    image: ooneImg,
  },
  {
    name: 'Rasaior',
    category: 'Premium Services',
    tagline: 'A focus on aesthetics and clarity.',
    url: 'https://rasaior.com',
    image: rasaiorImg,
  },
];

const LaptopMockup = ({ image, name }: { image: string; name: string }) => (
  <div className="relative mx-auto w-full max-w-[280px]">
    {/* Laptop Screen */}
    <div className="relative rounded-t-lg bg-gray-800 p-1.5 pb-0">
      <div className="aspect-video rounded-t overflow-hidden bg-muted">
        <img 
          src={image} 
          alt={`${name} website screenshot`}
          className="w-full h-full object-cover object-top"
        />
      </div>
    </div>
    {/* Laptop Base */}
    <div className="relative h-3 bg-gray-700 rounded-b-lg">
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-12 h-1.5 bg-gray-600 rounded-b" />
    </div>
    {/* Laptop Bottom Edge */}
    <div className="relative h-1 bg-gray-600 rounded-b-xl mx-4" />
  </div>
);

const PortfolioSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-indian-green/10 text-indian-green text-sm font-medium mb-4">
            Our Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Real Businesses. Real Results.
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We don't just use templates; we build brands. Check out some of the live projects 
            delivered by the Cybaem Tech team.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card 
              key={project.name}
              className="group bg-card/50 backdrop-blur-sm border-border/50 hover:border-saffron/50 transition-all duration-300 hover:shadow-lg hover:shadow-saffron/10 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                {/* Laptop Mockup */}
                <div className="mb-6 transform group-hover:scale-105 transition-transform duration-300">
                  <LaptopMockup image={project.image} name={project.name} />
                </div>

                {/* Project Info */}
                <div className="text-center">
                  <h3 className="text-lg font-bold text-foreground mb-1">
                    {project.name} <span className="text-muted-foreground font-normal">| {project.category}</span>
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {project.tagline}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-navy/30 hover:border-navy hover:bg-navy hover:text-white transition-all duration-300"
                    asChild
                  >
                    <a href={project.url} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Live Project
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-lg text-muted-foreground">
            <span className="text-saffron font-semibold">Your business could be next.</span>{' '}
            Join the list of digital success stories.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
