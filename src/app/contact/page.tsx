import { Metadata } from "next";
import { Phone, Mail, MapPin, Camera, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Saktimax Energy - Get a Quote",
  description:
    "Contact Saktimax Energy for premium LiFePO4 batteries. Reach us via phone, email, or visit our facility in Amroha, UP. Dealership inquiries welcome.",
};

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Contact Us
          </h1>
          <p className="text-text-muted text-lg">
            Have questions or looking for a dealership? Reach out to us today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info */}
          <div className="space-y-12">
            <div className="space-y-8">
              <h2 className="text-3xl font-bold">Get in Touch</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <a
                  href="tel:+917900246254"
                  className="group p-6 bg-surface border border-border rounded-3xl space-y-4 hover:border-brand-green transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center text-brand-green group-hover:scale-110 transition-transform">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-text-muted uppercase tracking-widest mb-1">
                      Call Us
                    </p>
                    <p className="font-bold">+91 7900246254</p>
                  </div>
                </a>
                <a
                  href="https://wa.me/917900246254"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-6 bg-surface border border-border rounded-3xl space-y-4 hover:border-brand-green transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center text-brand-green group-hover:scale-110 transition-transform">
                    <MessageCircle size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-text-muted uppercase tracking-widest mb-1">
                      WhatsApp
                    </p>
                    <p className="font-bold">Chat Now</p>
                  </div>
                </a>
                <a
                  href="mailto:Saktimax.energy@gmail.com"
                  className="group p-6 bg-surface border border-border rounded-3xl space-y-4 hover:border-brand-green transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center text-brand-green group-hover:scale-110 transition-transform">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-text-muted uppercase tracking-widest mb-1">
                      Email Us
                    </p>
                    <p className="font-bold text-sm">
                      Saktimax.energy@gmail.com
                    </p>
                  </div>
                </a>
                <a
                  href="https://instagram.com/Saktimax.energy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-6 bg-surface border border-border rounded-3xl space-y-4 hover:border-brand-green transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center text-brand-green group-hover:scale-110 transition-transform">
                    <Camera size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-text-muted uppercase tracking-widest mb-1">
                      Instagram
                    </p>
                    <p className="font-bold">@Saktimax.energy</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold">Our Location</h3>
              <div className="flex items-start gap-4 p-6 bg-surface border border-border rounded-3xl">
                <div className="w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center text-brand-green shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="font-bold mb-1">Manufacturing Unit</p>
                  <p className="text-text-muted leading-relaxed">
                    Amroha, Uttar Pradesh, India
                  </p>
                  <p className="text-sm text-text-muted mt-2">
                    Open: Mon-Sat, 10 AM - 7 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div id="dealer" className="scroll-mt-32">
            <h2 className="text-3xl font-bold mb-8">Send an Inquiry</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
