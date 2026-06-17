import { Metadata } from "next";
import { Battery, Zap, Shield, Heart, Lightbulb, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Saktimax Energy - Lithium Battery Manufacturer",
  description:
    "Learn about Saktimax Energy, a leading lithium battery assembly and solution center based in Amroha, UP. We empower India with smart lithium power.",
};

const values = [
  {
    title: "Quality",
    description:
      "Every battery is built with A+ Grade LiFePO4 cells for maximum longevity.",
    icon: Shield,
  },
  {
    title: "Transparency",
    description:
      "Proper written warranty and clear communication with our customers.",
    icon: Heart,
  },
  {
    title: "Reliability",
    description:
      "Tested before dispatch to ensure 100% performance on arrival.",
    icon: Zap,
  },
  {
    title: "Innovation",
    description:
      "Constantly improving our BMS and assembly techniques for better efficiency.",
    icon: Lightbulb,
  },
];

export default function AboutPage() {
  return (
    <div className="pt-32 pb-16 md:pb-24">
      <div className="container mx-auto px-4 md:px-6">
        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20 space-y-4 md:space-y-6">
          <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold tracking-tight">
            About Saktimax Energy
          </h1>
          <p className="text-text-muted text-base md:text-lg lg:text-xl leading-relaxed">
            Empowering India with Smart Lithium Power — one charge at a time.
          </p>
        </div>

        {/* Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center mb-24 md:mb-32">
          <div className="space-y-5 md:space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold">Our Story</h2>
            <div className="space-y-3 md:space-y-4 text-text-muted leading-relaxed">
              <p>
                We are a lithium battery assembly and solution center based in
                Amroha, Uttar Pradesh. We build high-quality LiFePO4 batteries
                for India&apos;s growing EV and clean energy market.
              </p>
              <p>
                Every battery is assembled with A+ Grade cells and tested before
                dispatch. Our mission is to provide reliable, efficient, and
                affordable energy storage solutions that help businesses and
                individuals transition to a cleaner future.
              </p>
            </div>
            <div className="flex gap-3 md:gap-4">
              <div className="p-3 md:p-4 bg-brand-green/10 rounded-xl md:rounded-2xl border border-brand-green/20">
                <p className="text-2xl md:text-3xl font-bold text-brand-green mb-1">500+</p>
                <p className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-text-muted">
                  Happy Clients
                </p>
              </div>
              <div className="p-3 md:p-4 bg-brand-green/10 rounded-xl md:rounded-2xl border border-brand-green/20">
                <p className="text-2xl md:text-3xl font-bold text-brand-green mb-1">10+</p>
                <p className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-text-muted">
                  Models
                </p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-surface rounded-[32px] md:rounded-[40px] border border-border overflow-hidden flex items-center justify-center p-8 md:p-12">
              <div className="relative">
                <Battery className="w-36 md:w-48 h-36 md:h-48 text-brand-green/10" />
                <Zap className="w-16 md:w-24 h-16 md:h-24 text-brand-green absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 md:-top-6 -right-4 md:-right-6 w-24 md:w-32 h-24 md:h-32 bg-brand-green/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-4 md:-bottom-6 -left-4 md:-left-6 w-24 md:w-32 h-24 md:h-32 bg-brand-green/10 rounded-full blur-3xl" />
          </div>
        </div>

        {/* Values */}
        <div className="mb-24 md:mb-32">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl font-bold">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {values.map((val) => (
              <div
                key={val.title}
                className="p-5 md:p-8 bg-surface border border-border rounded-2xl md:rounded-3xl space-y-3 md:space-y-4 hover:border-brand-green transition-colors"
              >
                <div className="w-10 md:w-12 h-10 md:h-12 rounded-xl bg-brand-green/10 flex items-center justify-center text-brand-green">
                  <val.icon size={20} className="md:hidden" />
                  <val.icon size={24} className="hidden md:block" />
                </div>
                <h3 className="text-lg md:text-xl font-bold">{val.title}</h3>
                <p className="text-xs md:text-sm text-text-muted leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission CTA */}
        <div className="p-8 md:p-12 lg:p-20 bg-brand-green rounded-[32px] md:rounded-[40px] text-white text-center space-y-6 md:space-y-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-circuit opacity-10" />
          <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold relative z-10">
            Join the Energy Revolution
          </h2>
          <p className="text-white/80 text-base md:text-lg lg:text-xl max-w-2xl mx-auto relative z-10">
            Whether you&apos;re a dealer looking to grow or a customer seeking
            reliability, we&apos;re here to power your journey.
          </p>
          <div className="relative z-10 flex flex-col sm:flex-row justify-center gap-3 md:gap-4">
            <a
              href="/contact"
              className="px-6 md:px-8 py-3 md:py-4 bg-white text-brand-green rounded-xl md:rounded-full font-bold hover:bg-white/90 transition-all"
            >
              Get in Touch
            </a>
            <a
              href="/products"
              className="px-6 md:px-8 py-3 md:py-4 bg-transparent border-2 border-white/30 text-white rounded-xl md:rounded-full font-bold hover:bg-white/10 transition-all"
            >
              View Products
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
