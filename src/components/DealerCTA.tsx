"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle2, Phone, ArrowRight } from "lucide-react";

export function DealerCTA() {
  const benefits = [
    "High Quality Lithium Batteries",
    "E-Rickshaw | Solar | EV Scooty",
    "Best Profit Margin",
    "Full Support & Guidance",
  ];

  return (
    <section className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="relative overflow-hidden rounded-[40px] bg-brand-green p-8 md:p-16 text-white shadow-2xl">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-black/10 rounded-full blur-2xl" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                  Become a Saktimax Dealer
                </h2>
                <p className="text-white/80 text-lg md:text-xl max-w-lg">
                  Start your own EV Battery business with Saktimax Energy.
                  High-quality products, best profit margin, full support &
                  guidance.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <CheckCircle2 className="text-white shrink-0" size={20} />
                    <span className="font-medium">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  href="/contact#dealer"
                  className="px-8 py-4 bg-white text-brand-green rounded-full font-bold flex items-center gap-2 hover:bg-white/90 transition-all hover:scale-105 active:scale-95"
                >
                  Apply for Dealership <ArrowRight size={20} />
                </Link>
                <a
                  href="tel:+917900246254"
                  className="px-8 py-4 bg-transparent border-2 border-white/30 text-white rounded-full font-bold flex items-center gap-2 hover:bg-white/10 transition-all"
                >
                  <Phone size={20} /> +91 7900246254
                </a>
              </div>
            </div>

            <div className="hidden lg:flex justify-end">
              <motion.div
                initial={{ rotate: -10, scale: 0.9, opacity: 0 }}
                whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                className="w-full max-w-sm aspect-square bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 flex flex-col justify-center items-center text-center space-y-6"
              >
                <div className="w-20 h-20 rounded-2xl bg-white text-brand-green flex items-center justify-center shadow-xl">
                  <Store size={40} />
                </div>
                <h3 className="text-2xl font-bold">Pan-India Network</h3>
                <p className="text-white/70">
                  Join 20+ distributors who trust Saktimax for their lithium
                  battery needs.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Store } from "lucide-react";
