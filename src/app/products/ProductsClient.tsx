"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { products, Product } from "@/lib/products"
import { ProductCard } from "@/components/ProductCard"
import { ProductSkeleton } from "@/components/ProductSkeleton"
import { cn } from "@/lib/utils"

const categories = [
  { id: "all", name: "All Products" },
  { id: "ev-scooty", name: "EV Scooty" },
  { id: "e-rickshaw", name: "E-Rickshaw" },
  { id: "inverter", name: "Inverter" },
  { id: "solar", name: "Solar" },
  { id: "custom", name: "Custom" },
]

export default function ProductsClient() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get("category") || "all"
  
  const [activeCategory, setActiveCategory] = React.useState(initialCategory)
  const [filteredProducts, setFilteredProducts] = React.useState<Product[]>([])
  const [isPending, setIsPending] = React.useState(false)

  React.useEffect(() => {
    setIsPending(true)
    const timer = setTimeout(() => {
      if (activeCategory === "all") {
        setFilteredProducts(products)
      } else {
        setFilteredProducts(products.filter((p) => p.category === activeCategory))
      }
      setIsPending(false)
    }, 300)
    return () => clearTimeout(timer)
  }, [activeCategory])

  return (
    <div className="pt-32 pb-16 md:pb-24 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-3 md:space-y-4 mb-12 md:mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl lg:text-6xl font-bold tracking-tight"
          >
            Our Battery Range
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-text-muted text-base md:text-lg max-w-2xl"
          >
            Explore our collection of high-quality LiFePO4 batteries designed for durability and performance.
          </motion.p>
        </div>

        {/* Filter Tabs */}
        <div className="flex overflow-x-auto pb-4 sm:pb-0 sm:flex-wrap sm:justify-center gap-2 md:gap-3 mb-10 md:mb-12 no-scrollbar scroll-smooth px-4 -mx-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "px-5 md:px-6 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-bold transition-all border whitespace-nowrap",
                activeCategory === cat.id
                  ? "bg-brand-green border-brand-green text-white shadow-lg shadow-brand-green/20"
                  : "bg-surface border-border text-text-muted hover:border-brand-green hover:text-brand-green"
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {isPending ? (
              Array.from({ length: 6 }).map((_, i) => (
                <ProductSkeleton key={`skeleton-${i}`} />
              ))
            ) : (
              filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="py-20 md:py-24 text-center">
            <p className="text-text-muted text-base md:text-lg italic">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  )
}
