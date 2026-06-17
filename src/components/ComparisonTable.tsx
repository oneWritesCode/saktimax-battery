"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const comparisons = [
  {
    feature: "Backup Time",
    cheap: "Kam (Low)",
    saktimax: "Powerful & Stable",
  },
  {
    feature: "Battery Life",
    cheap: "6–12 Months",
    saktimax: "Long Life Performance",
  },
  {
    feature: "Warranty",
    cheap: "Limited / Confusing",
    saktimax: "Proper Written Warranty",
  },
  {
    feature: "Service Support",
    cheap: "Slow / None",
    saktimax: "Fast Service Support",
  },
  {
    feature: "Safety",
    cheap: "Risky",
    saktimax: "Safe & Tested",
  },
  {
    feature: "Long Term Cost",
    cheap: "Replace repeatedly",
    saktimax: "One-time smart investment",
  },
];

export function ComparisonTable() {
  return (
    <section className="py-24 bg-surface">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Sasti Battery vs <span className="text-brand-green">Saktimax</span>
          </h2>
          <p className="text-text-muted text-lg">
            Don&apos;t compromise on safety and performance. See why Saktimax is
            the smarter choice.
          </p>
        </div>

        <div className="max-w-4xl mx-auto overflow-hidden rounded-3xl border border-border bg-background shadow-2xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface border-b border-border">
                <th className="p-6 font-bold">Feature</th>
                <th className="p-6 font-bold text-red-500">Cheap Battery</th>
                <th className="p-6 font-bold text-brand-green">
                  Saktimax Battery
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map((item, idx) => (
                <motion.tr
                  key={item.feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="border-b border-border last:border-0 hover:bg-surface/50 transition-colors"
                >
                  <td className="p-6 font-medium text-text-primary">
                    {item.feature}
                  </td>
                  <td className="p-6 text-text-muted flex items-center gap-2">
                    <X size={16} className="text-red-500 shrink-0" />
                    {item.cheap}
                  </td>
                  <td className="p-6 text-text-primary font-bold">
                    <div className="flex items-center gap-2">
                      <Check size={18} className="text-brand-green shrink-0" />
                      {item.saktimax}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
