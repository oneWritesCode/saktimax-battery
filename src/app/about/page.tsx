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
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            About Saktimax Energy
          </h1>
          <p className="text-text-muted text-lg md:text-xl leading-relaxed">
            Empowering India with Smart Lithium Power — one charge at a time.
          </p>
        </div>

        {/* Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Our Story</h2>
            <div className="space-y-4 text-text-muted leading-relaxed">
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
            <div className="flex gap-4">
              <div className="p-4 bg-brand-green/10 rounded-2xl border border-brand-green/20">
                <p className="text-3xl font-bold text-brand-green mb-1">500+</p>
                <p className="text-xs font-bold uppercase tracking-widest text-text-muted">
                  Happy Clients
                </p>
              </div>
              <div className="p-4 bg-brand-green/10 rounded-2xl border border-brand-green/20">
                <p className="text-3xl font-bold text-brand-green mb-1">10+</p>
                <p className="text-xs font-bold uppercase tracking-widest text-text-muted">
                  Models
                </p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-surface rounded-[40px] border border-border overflow-hidden flex items-center justify-center p-12">
              <div className="relative">
                <Battery className="w-48 h-48 text-brand-green/10" />
                <Zap className="w-24 h-24 text-brand-green absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-green/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-green/10 rounded-full blur-3xl" />
          </div>
        </div>

        {/* Values */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val) => (
              <div
                key={val.title}
                className="p-8 bg-surface border border-border rounded-3xl space-y-4 hover:border-brand-green transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center text-brand-green">
                  <val.icon size={24} />
                </div>
                <h3 className="text-xl font-bold">{val.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission CTA */}
        <div className="p-12 md:p-20 bg-brand-green rounded-[40px] text-white text-center space-y-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-circuit opacity-10" />
          <h2 className="text-3xl md:text-5xl font-bold relative z-10">
            Join the Energy Revolution
          </h2>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto relative z-10">
            Whether you&apos;re a dealer looking to grow or a customer seeking
            reliability, we&apos;re here to power your journey.
          </p>
          <div className="relative z-10 flex flex-wrap justify-center gap-4">
            <a
              href="/contact"
              className="px-8 py-4 bg-white text-brand-green rounded-full font-bold hover:bg-white/90 transition-all"
            >
              Get in Touch
            </a>
            <a
              href="/products"
              className="px-8 py-4 bg-transparent border-2 border-white/30 text-white rounded-full font-bold hover:bg-white/10 transition-all"
            >
              View Products
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
