"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Battery, Zap, CheckCircle2, MessageCircle } from "lucide-react"
import { Product } from "@/lib/products"
import { cn } from "@/lib/utils"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const whatsappUrl = `https://wa.me/917900246254?text=Hi, I'm interested in ${product.name}`

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -10 }}
      className="bg-surface border border-border rounded-[28px] md:rounded-[32px] overflow-hidden flex flex-col h-full hover:border-brand-green/50 transition-all duration-300 group"
    >
      {/* Product Image */}
      <div className="relative h-40 md:h-48 bg-background flex items-center justify-center overflow-hidden">
        <Image 
          src="/battery-product.png" 
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        {product.badge && (
          <div className="absolute top-3 md:top-4 right-3 md:right-4 px-2.5 md:px-3 py-1 bg-brand-green text-white text-[9px] md:text-[10px] font-bold uppercase tracking-wider rounded-full">
            {product.badge}
          </div>
        )}
        
        <div className="absolute bottom-3 md:bottom-4 left-3 md:left-4 px-2.5 md:px-3 py-1 bg-background/80 backdrop-blur-md border border-border text-[9px] md:text-[10px] font-bold uppercase tracking-wider rounded-full">
          {product.category.replace('-', ' ')}
        </div>
      </div>

      <div className="p-5 md:p-6 flex flex-col flex-1 space-y-5 md:space-y-6">
        <div>
          <h3 className="text-lg md:text-xl font-bold mb-1 group-hover:text-brand-green transition-colors">{product.name}</h3>
          <div className="flex items-baseline gap-2">
            <span className="text-xl md:text-2xl font-black">{product.voltage}</span>
            <span className="text-text-muted">/</span>
            <span className="text-xl md:text-2xl font-black">{product.capacity}</span>
          </div>
        </div>

        {product.range && (
          <div className="flex items-center gap-2 text-xs md:text-sm font-medium text-text-muted bg-background/50 p-2.5 md:p-3 rounded-xl md:rounded-2xl border border-border">
            <Zap size={14} className="text-brand-green" />
            Range: <span className="text-text-primary font-bold">{product.range}</span>
          </div>
        )}

        <div className="flex-1">
          <p className="text-[10px] md:text-xs font-bold text-text-muted uppercase tracking-widest mb-2 md:mb-3">Key Features</p>
          <ul className="space-y-1.5 md:space-y-2">
            {product.features.slice(0, 4).map((feature, i) => (
              <li key={i} className="flex items-start gap-2 text-xs md:text-sm text-text-muted">
                <CheckCircle2 size={12} className="text-brand-green shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-3 md:pt-4 border-t border-border flex items-center justify-between">
          <div className="px-2.5 md:px-3 py-1 bg-brand-green/10 text-brand-green text-[10px] md:text-xs font-bold rounded-lg border border-brand-green/20">
            {product.warranty} Warranty
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-brand-green text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg shadow-brand-green/20"
          >
            <MessageCircle size={18} className="md:hidden" />
            <MessageCircle size={20} className="hidden md:block" />
          </a>
        </div>
      </div>
    </motion.div>
  )
}
