"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Battery, Bike, Zap, Home, Sun, Settings2, ArrowRight } from "lucide-react"

const categories = [
  {
    id: "ev-scooty",
    name: "EV Scooty",
    description: "High-performance batteries for electric scooters.",
    icon: Bike,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    id: "e-rickshaw",
    name: "E-Rickshaw",
    description: "Heavy-duty power for commercial e-rickshaws.",
    icon: Zap,
    color: "text-yellow-500",
    bg: "bg-yellow-500/10",
  },
  {
    id: "inverter",
    name: "Home Inverter",
    description: "Reliable backup for your home and office.",
    icon: Home,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    id: "solar",
    name: "Solar",
    description: "Efficient energy storage for solar systems.",
    icon: Sun,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
  {
    id: "custom",
    name: "Custom Pack",
    description: "Tailor-made solutions for specific needs.",
    icon: Settings2,
    color: "text-brand-green",
    bg: "bg-brand-green/10",
  },
]

export function CategoryGrid() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Our Battery Range</h2>
            <p className="text-text-muted text-lg max-w-2xl">
              From personal mobility to commercial transport and home energy, we have the right lithium solution for you.
            </p>
          </div>
          <Link 
            href="/products" 
            className="flex items-center gap-2 text-brand-green font-bold hover:gap-3 transition-all"
          >
            View All Products <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Link
                href={`/products?category=${cat.id}`}
                className="group block h-full p-8 rounded-3xl bg-surface border border-border hover:border-brand-green hover:translate-y-[-8px] transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl ${cat.bg} ${cat.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <cat.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{cat.name}</h3>
                <p className="text-sm text-text-muted leading-relaxed mb-6">{cat.description}</p>
                <div className="flex items-center gap-2 text-xs font-bold text-brand-green uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore <ArrowRight size={14} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
