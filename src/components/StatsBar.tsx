"use client"

import { motion } from "framer-motion"
import { Users, Battery, ShieldCheck, Truck } from "lucide-react"

const stats = [
  { label: "Customers Served", value: "500+", icon: Users },
  { label: "Battery Models", value: "10+", icon: Battery },
  { label: "Warranty", value: "3–5 Years", icon: ShieldCheck },
  { label: "Delivery", value: "Pan-India", icon: Truck },
]

export function StatsBar() {
  return (
    <div className="bg-surface border-y border-border py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center text-center space-y-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-green/10 flex items-center justify-center text-brand-green">
                <stat.icon size={24} />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-text-primary">{stat.value}</h3>
                <p className="text-sm text-text-muted font-medium">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
