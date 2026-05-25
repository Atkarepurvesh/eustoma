import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import logoPath from "@assets/194604_1779702186365.png";
import { Button } from "@/components/ui/button";
import { useHealthCheck, getHealthCheckQueryKey } from "@workspace/api-client-react";
import { ShieldCheck, FileText, PackageSearch, Building2, Phone, ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "@/context/cart";
import CartDrawer from "@/components/cart-drawer";
import { motion, AnimatePresence } from "framer-motion";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();

  const { data: health } = useHealthCheck({
    query: {
      queryKey: getHealthCheckQueryKey(),
      refetchInterval: 60000,
    }
  });

  const isHealthy = health?.status === "ok";

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Certifications", href: "/certifications" },
    { label: "Catalogue", href: "/catalogue" },
  ];

  return (
    <div className="flex flex-col min-h-screen w-full bg-white">
      {/* Top Banner */}
      <div className="bg-[#0f2d6e] text-white py-2 px-4 text-xs flex justify-between items-center z-50 relative">
        <div className="flex items-center max-w-7xl mx-auto w-full gap-4">
          <span className="hidden md:inline-block font-medium tracking-wide text-blue-200">
            Trusted Worldwide &bull; WHO-GMP Certified &bull; Premium Healthcare
          </span>
          <div className="flex items-center gap-4 ml-auto">
            <a href="mailto:enquiry@eustomalab.com" className="hover:text-blue-200 transition-colors">
              enquiry@eustomalab.com
            </a>
            <span className="hidden sm:inline-block text-white/30">|</span>
            <a href="tel:+919795216788" className="hover:text-blue-200 transition-colors flex items-center gap-1">
              <Phone className="w-3 h-3" /> +91 9795216788
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-100 bg-white/95 backdrop-blur-xl shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-[72px] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/10 rounded-full blur-lg group-hover:bg-primary/20 transition-all" />
              <img src={logoPath} alt="Eustoma Pharma Logo" className="h-11 w-auto object-contain relative" />
            </div>
            <div className="flex flex-col">
              <span className="text-[18px] font-bold tracking-tight text-[#0f2d6e] leading-none">EUSTOMA</span>
              <span className="text-[10px] font-semibold text-[#15803d] tracking-[0.2em] uppercase mt-0.5">PHARMA</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
                  location === link.href
                    ? "text-[#0f2d6e] bg-blue-50"
                    : "text-slate-600 hover:text-[#0f2d6e] hover:bg-slate-50"
                }`}
              >
                {link.label}
                {location === link.href && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-[#0f2d6e] rounded-full"
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* Cart Button */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 hover:border-primary/40 hover:bg-primary/5 transition-all group"
              aria-label="Open inquiry cart"
            >
              <ShoppingCart className="w-5 h-5 text-slate-600 group-hover:text-primary transition-colors" />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    key="badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#15803d] text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg"
                  >
                    {totalItems > 9 ? "9+" : totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <Link href="/contact" className="hidden sm:block">
              <Button className="bg-[#0f2d6e] hover:bg-[#1a3d8f] text-white font-semibold px-5 h-10 shadow-md shadow-blue-900/20 rounded-xl">
                Send Inquiry
              </Button>
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-slate-100 bg-white overflow-hidden"
            >
              <div className="px-4 py-3 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                      location === link.href ? "bg-blue-50 text-[#0f2d6e]" : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full mt-2 bg-[#0f2d6e] text-white">Send Inquiry</Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#050f24] text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3 shrink-0 mb-6">
              <img src={logoPath} alt="Eustoma Pharma Logo" className="h-10 w-auto object-contain brightness-0 invert opacity-90" />
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight text-white leading-none">EUSTOMA</span>
                <span className="text-[10px] font-semibold text-[#15803d] tracking-[0.2em] uppercase mt-0.5">PHARMA</span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              A premium international pharmaceutical company based in Bhopal, India, exporting high-quality medicines worldwide.
            </p>
            <div className="flex items-center gap-2 mt-4 text-xs text-slate-500">
              <div className={`w-2 h-2 rounded-full ${isHealthy ? 'bg-green-500' : 'bg-red-500'}`} />
              System Status: {isHealthy ? 'Online' : 'Offline'}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white mb-6 text-base uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-2 group">
                    <div className="w-1.5 h-1.5 bg-[#15803d] rounded-full group-hover:scale-125 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/admin" className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-2 group">
                  <div className="w-1.5 h-1.5 bg-[#15803d] rounded-full group-hover:scale-125 transition-transform" />
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-6 text-base uppercase tracking-wider">Our Products</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              {["Injections & IV Infusions", "Tablets & Capsules", "Softgels & Syrups", "Dry Powders", "External Use & Drops"].map(p => (
                <li key={p} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-500/60 rounded-full" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-6 text-base uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <Building2 className="w-4 h-4 text-[#15803d] shrink-0 mt-0.5" />
                <span className="leading-relaxed">F 51 & 52 Vardhman City Plaza, Dawa Bazar, Hamidia Road, Bhopal (M.P) - 462001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#15803d] shrink-0" />
                <div>
                  <div>+91 9795216788</div>
                  <div>+91 9935328730</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FileText className="w-4 h-4 text-[#15803d] shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a href="mailto:eustomalab@gmail.com" className="hover:text-white transition-colors">eustomalab@gmail.com</a>
                  <a href="mailto:enquiry@eustomalab.com" className="hover:text-white transition-colors">enquiry@eustomalab.com</a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">&copy; {new Date().getFullYear()} Eustoma Laboratories Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-slate-500 flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[#15803d]" /> WHO-GMP Certified</span>
            <span className="text-slate-500 flex items-center gap-2"><PackageSearch className="w-4 h-4 text-blue-400" /> 192 Products</span>
          </div>
        </div>
      </footer>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
