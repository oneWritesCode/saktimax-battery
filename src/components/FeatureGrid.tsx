"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Award, Gauge, CheckCircle, Store } from "lucide-react";

const features = [
  {
    title: "A+ Grade LiFePO4 Cells",
    description:
      "Highest grade cells, maximum life and consistent performance.",
    icon: Award,
  },
  {
    title: "Inbuilt Smart BMS",
    description:
      "Auto protection against overcharge, over-discharge, and short circuit.",
    icon: Shield,
  },
  {
    title: "3–5 Year Warranty",
    description: "Proper written warranty for complete peace of mind.",
    icon: CheckCircle,
  },
  {
    title: "Fast Charging",
    description: "Optimized chemistry to get you back on the road faster.",
    icon: Zap,
  },
  {
    title: "Tested Before Dispatch",
    description:
      "Every battery is rigorously tested at full load before shipping.",
    icon: Gauge,
  },
  {
    title: "Dealer Network",
    description: "Growing support network across Uttar Pradesh and beyond.",
    icon: Store,
  },
];

export function FeatureGrid() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-3 md:space-y-4">
          <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold tracking-tight">
            Why Choose Saktimax?
          </h2>
          <p className="text-text-muted text-base md:text-lg">
            We don&apos;t just assemble batteries; we build reliable energy
            solutions with the highest quality standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-5 md:p-8 rounded-2xl md:rounded-3xl bg-surface border border-border hover:border-brand-green/50 transition-all group"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-background border border-border flex items-center justify-center text-brand-green mb-4 md:mb-6 group-hover:scale-110 transition-transform">
                <feature.icon size={22} className="md:hidden" />
                <feature.icon size={28} className="hidden md:block" />
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">{feature.title}</h3>
              <p className="text-sm md:text-base text-text-muted leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
