"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Send, CheckCircle2 } from "lucide-react"

export function ContactForm() {
  const [status, setStatus] = React.useState<"idle" | "loading" | "success">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setStatus("success")
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="h-full flex flex-col items-center justify-center text-center space-y-4 p-8 bg-surface border border-border rounded-3xl"
      >
        <div className="w-16 h-16 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">
          <CheckCircle2 size={32} />
        </div>
        <h3 className="text-2xl font-bold">Inquiry Sent!</h3>
        <p className="text-text-muted">
          Thank you for reaching out. Our team will contact you shortly on the provided number.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="text-brand-green font-bold hover:underline pt-4"
        >
          Send another inquiry
        </button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-surface border border-border p-8 md:p-10 rounded-[32px]">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-bold text-text-muted ml-1">Full Name</label>
          <input
            id="name"
            required
            type="text"
            placeholder="John Doe"
            className="w-full px-6 py-4 bg-background border border-border rounded-2xl focus:outline-none focus:border-brand-green transition-colors"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm font-bold text-text-muted ml-1">Phone Number</label>
          <input
            id="phone"
            required
            type="tel"
            placeholder="+91 XXXXX XXXXX"
            className="w-full px-6 py-4 bg-background border border-border rounded-2xl focus:outline-none focus:border-brand-green transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="location" className="text-sm font-bold text-text-muted ml-1">City/State</label>
          <input
            id="location"
            required
            type="text"
            placeholder="Amroha, UP"
            className="w-full px-6 py-4 bg-background border border-border rounded-2xl focus:outline-none focus:border-brand-green transition-colors"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="type" className="text-sm font-bold text-text-muted ml-1">Inquiry Type</label>
          <select
            id="type"
            required
            className="w-full px-6 py-4 bg-background border border-border rounded-2xl focus:outline-none focus:border-brand-green transition-colors appearance-none"
          >
            <option value="purchase">Product Purchase</option>
            <option value="dealer">Dealer/Distributor</option>
            <option value="bulk">Bulk Order</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-bold text-text-muted ml-1">Message</label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us about your requirement..."
          className="w-full px-6 py-4 bg-background border border-border rounded-2xl focus:outline-none focus:border-brand-green transition-colors resize-none"
        ></textarea>
      </div>

      <button
        disabled={status === "loading"}
        type="submit"
        className="w-full py-5 bg-brand-green text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-brand-green/90 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-70 shadow-lg shadow-brand-green/20"
      >
        {status === "loading" ? (
          "Sending..."
        ) : (
          <>
            Send Enquiry <Send size={20} />
          </>
        )}
      </button>
    </form>
  )
}
