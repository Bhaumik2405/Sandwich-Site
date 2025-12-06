import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";

export function Footer() {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter submission
  };

  return (
    <footer className="bg-gradient-to-b from-[#2D2D2D] to-[#1A1A1A] text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-4">
              <h3 className="text-2xl text-[#7CB342] mb-2">Damdaar Sandwich</h3>
              <p className="text-[#A8A8A8] text-sm">
                Freshly crafted, perfectly stacked sandwiches made with love and premium ingredients.
              </p>
            </div>
            
            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                className="w-10 h-10 rounded-full bg-[#3D3D3D] hover:bg-[#7CB342] flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                className="w-10 h-10 rounded-full bg-[#3D3D3D] hover:bg-[#7CB342] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                className="w-10 h-10 rounded-full bg-[#3D3D3D] hover:bg-[#7CB342] flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                className="w-10 h-10 rounded-full bg-[#3D3D3D] hover:bg-[#7CB342] flex items-center justify-center transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#menu" className="text-[#A8A8A8] hover:text-[#7CB342] transition-colors">
                  Our Menu
                </a>
              </li>
              <li>
                <a href="#" className="text-[#A8A8A8] hover:text-[#7CB342] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-[#A8A8A8] hover:text-[#7CB342] transition-colors">
                  Catering Services
                </a>
              </li>
              <li>
                <a href="#" className="text-[#A8A8A8] hover:text-[#7CB342] transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-[#A8A8A8] hover:text-[#7CB342] transition-colors">
                  Franchise
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Support */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg mb-4">Support</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-[#A8A8A8] hover:text-[#7CB342] transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-[#A8A8A8] hover:text-[#7CB342] transition-colors">
                  Track Order
                </a>
              </li>
              <li>
                <a href="#" className="text-[#A8A8A8] hover:text-[#7CB342] transition-colors">
                  Returns & Refunds
                </a>
              </li>
              <li>
                <a href="#" className="text-[#A8A8A8] hover:text-[#7CB342] transition-colors">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="text-[#A8A8A8] hover:text-[#7CB342] transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-lg mb-4">Newsletter</h4>
            <p className="text-[#A8A8A8] text-sm mb-4">
              Subscribe to get special offers and updates delivered to your inbox.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <Input
                type="email"
                placeholder="Your email address"
                required
                className="bg-[#3D3D3D] border-[#3D3D3D] text-white placeholder:text-[#6B6B6B] rounded-xl focus:border-[#7CB342]"
              />
              <Button
                type="submit"
                className="w-full bg-[#7CB342] hover:bg-[#689F38] text-white rounded-xl"
              >
                <Send className="w-4 h-4 mr-2" />
                Subscribe
              </Button>
            </form>
          </motion.div>
        </div>

        <Separator className="bg-[#3D3D3D] my-8" />

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid md:grid-cols-3 gap-6 mb-8"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#7CB342]/10 flex items-center justify-center">
              <Phone className="w-5 h-5 text-[#7CB342]" />
            </div>
            <div>
              <div className="text-sm text-[#A8A8A8]">Call Us</div>
              <div className="text-white">+91 7038883111</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#7CB342]/10 flex items-center justify-center">
              <Mail className="w-5 h-5 text-[#7CB342]" />
            </div>
            <div>
              <div className="text-sm text-[#A8A8A8]">Email Us</div>
              <div className="text-white">info@damdaarsandwich.com</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#7CB342]/10 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-[#7CB342]" />
            </div>
            <div>
              <div className="text-sm text-[#A8A8A8]">Visit Us</div>
              <div className="text-white">near Shridevi Hospital, Bhanu Sagar Talkies, Bhanunagar,Kalyan West, Kalyan, Maharashtra 421301</div>
            </div>
          </div>
        </motion.div>

        <Separator className="bg-[#3D3D3D] my-8" />

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="text-[#A8A8A8] text-sm">
            © 2024 Damdaar Sandwich. All rights reserved.
          </div>
          
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-[#A8A8A8] hover:text-[#7CB342] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-[#A8A8A8] hover:text-[#7CB342] transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-[#A8A8A8] hover:text-[#7CB342] transition-colors">
              Cookie Policy
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating WhatsApp Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
        className="fixed bottom-8 right-8 z-50"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 rounded-full bg-[#25D366] text-white shadow-2xl flex items-center justify-center hover:shadow-[0_0_30px_rgba(37,211,102,0.5)] transition-shadow"
        >
          <Phone className="w-6 h-6" />
        </motion.button>
      </motion.div>
    </footer>
  );
}
