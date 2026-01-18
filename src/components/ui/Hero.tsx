import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen bg-hero-gradient flex items-center overflow-hidden pt-20">
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
      }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-left animate-fade-in">
            <span className="inline-block px-5 py-2 border border-primary/30 text-primary text-xs font-medium tracking-[0.2em] uppercase mb-8">
              Autumn/Winter Collection
            </span>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-foreground leading-[1.1] mb-8">
              Timeless British
              <br />
              <span className="italic">Heritage</span>
            </h1>
            
            <p className="text-base md:text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed">
              Crafted for those who appreciate enduring quality. Our collections blend traditional countryside elegance with contemporary refinement—designed to accompany life's finest moments.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="hero" size="xl" className="group">
                <span className="tracking-[0.15em] uppercase text-sm">Explore Collection</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="hero-outline" size="xl">
                <span className="tracking-[0.15em] uppercase text-sm">Our Story</span>
              </Button>
            </div>

            {/* Heritage markers */}
            <div className="flex justify-center lg:justify-start gap-12 mt-14 pt-10 border-t border-border/50">
              <div>
                <p className="font-display text-3xl text-foreground">1892</p>
                <p className="text-xs text-muted-foreground tracking-[0.15em] uppercase mt-1">Est.</p>
              </div>
              <div>
                <p className="font-display text-3xl text-foreground">British</p>
                <p className="text-xs text-muted-foreground tracking-[0.15em] uppercase mt-1">Heritage</p>
              </div>
              <div>
                <p className="font-display text-3xl text-foreground">Artisan</p>
                <p className="text-xs text-muted-foreground tracking-[0.15em] uppercase mt-1">Crafted</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-float hidden lg:block">
            <div className="relative aspect-[3/4] max-w-md mx-auto">
              <div className="absolute inset-0 border border-border/50 transform translate-x-4 translate-y-4" />
              <div className="absolute inset-0 bg-card overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&h=800&fit=crop"
                  alt="Heritage fashion"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Corner accent */}
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground px-6 py-4">
                <p className="text-xs tracking-[0.2em] uppercase">New Season</p>
                <p className="font-display text-xl mt-1">Now Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in">
        <span className="text-xs text-muted-foreground tracking-[0.2em] uppercase">Discover</span>
        <div className="w-px h-12 bg-border" />
      </div>
    </section>
  );
};