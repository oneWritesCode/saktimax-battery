"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Battery, Zap, ArrowRight } from "lucide-react"
import { TopoBackground } from "./TopoBackground"

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Topographic Contour Background */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none"><TopoBackground /></div>
      {/* Background Blobs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-brand-green/20 rounded-full blur-[100px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-green/10 rounded-full blur-[120px] animate-pulse pointer-events-none" />
      

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8 text-center lg:text-left"
          >
            <div className="space-y-4">
              <motion.h1 
                variants={itemVariants}
                className="text-4xl xs:text-5xl md:text-7xl font-bold tracking-tight leading-tight"
              >
                Ek Charge. <br />
                <span className="text-brand-green">Pura Bharosa.</span>
              </motion.h1>
              <motion.p 
                variants={itemVariants}
                className="text-base md:text-xl text-text-muted max-w-lg mx-auto lg:mx-0 leading-relaxed"
              >
                Premium LiFePO4 Lithium Batteries for EV, E-Rickshaw, Inverter & Solar — Made in India with A+ Grade Cells.
              </motion.p>
            </div>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col xs:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <Link
                href="/products"
                className="w-full xs:w-auto px-8 py-4 bg-brand-green text-white rounded-full font-bold flex items-center justify-center gap-2 hover:bg-brand-green/90 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-brand-green/20"
              >
                Explore Products <ArrowRight size={20} />
              </Link>
              <a
                href="https://wa.me/917900246254"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full xs:w-auto px-8 py-4 bg-transparent border-2 border-brand-green text-brand-green rounded-full font-bold flex items-center justify-center gap-2 hover:bg-brand-green hover:text-white transition-all hover:scale-105 active:scale-95"
              >
                WhatsApp Us
              </a>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col xs:flex-row items-center justify-center lg:justify-start gap-4 xs:gap-6 pt-4"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-gradient-to-br from-brand-green/30 to-brand-green/10 flex items-center justify-center overflow-hidden" />
                ))}
              </div>
              <p className="text-sm text-text-muted">
                <span className="text-text-primary font-bold">500+</span> Customers Served across India
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative flex justify-center lg:justify-end mt-8 lg:mt-0"
          >
            {/* Battery Illustration */}
            <div className="relative w-full max-w-[260px] xs:max-w-[300px] md:max-w-[340px] aspect-[2/3] bg-surface border-4 border-border rounded-[32px] md:rounded-[40px] p-4 md:p-6 shadow-2xl overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-green/50" />
              
              {/* Battery Content */}
              <div className="h-full flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <Battery className="w-10 h-10 md:w-12 md:h-12 text-brand-green" />
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-widest text-text-muted">Status</p>
                    <p className="text-sm font-bold text-brand-green">Optimized</p>
                  </div>
                </div>

                <div className="space-y-4 md:space-y-6">
                  <div className="space-y-1">
                    <h3 className="text-3xl md:text-4xl font-bold">100%</h3>
                    <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2, delay: 1 }}
                        className="h-full bg-brand-green shadow-[0_0_10px_#22C55E]" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 md:gap-3">
                    {["60V", "48V", "72V", "12V"].map((v, idx) => (
                      <motion.div
                        key={v}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2 + (idx * 0.1) }}
                        className="px-2 md:px-3 py-2 bg-background border border-border rounded-xl text-center text-xs md:text-sm font-bold"
                      >
                        {v}
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-center">
                  <Zap className="w-12 h-12 md:w-16 md:h-16 text-brand-green fill-brand-green animate-pulse" />
                </div>
              </div>

              {/* Decorative Glow */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-green/20 blur-3xl rounded-full" />
            </div>

            {/* Floating Badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-2 xs:-top-6 xs:-right-6 bg-background border border-border p-3 xs:p-4 rounded-xl xs:rounded-2xl shadow-xl flex items-center gap-2 xs:gap-3 z-20"
            >
              <div className="w-8 h-8 xs:w-10 xs:h-10 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">
                <Zap size={18} className="xs:hidden" />
                <Zap size={20} className="hidden xs:block" />
              </div>
              <div>
                <p className="text-[8px] xs:text-[10px] uppercase text-text-muted font-bold">Efficiency</p>
                <p className="text-xs xs:text-sm font-bold">Fast Charging</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-6 -left-2 xs:bottom-10 xs:-left-6 bg-background border border-border p-3 xs:p-4 rounded-xl xs:rounded-2xl shadow-xl flex items-center gap-2 xs:gap-3 z-20"
            >
              <div className="w-8 h-8 xs:w-10 xs:h-10 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">
                <Battery size={18} className="xs:hidden" />
                <Battery size={20} className="hidden xs:block" />
              </div>
              <div>
                <p className="text-[8px] xs:text-[10px] uppercase text-text-muted font-bold">Warranty</p>
                <p className="text-xs xs:text-sm font-bold">Up to 5 Years</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
