import React from "react";
import { Link, useLocation } from "wouter";
import logoPath from "@assets/194604_1779702186365.png";
import { Button } from "@/components/ui/button";
import { useHealthCheck, getHealthCheckQueryKey } from "@workspace/api-client-react";
import { Activity, ShieldCheck, FileText, PackageSearch, Building2, Phone } from "lucide-react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { data: health } = useHealthCheck({
    query: {
      queryKey: getHealthCheckQueryKey(),
      refetchInterval: 60000,
    }
  });

  const isHealthy = health?.status === "ok";

  const navLinks = [
    { label: "Home", href: "/", icon: <Activity className="w-4 h-4 mr-2" /> },
    { label: "About Us", href: "/about", icon: <Building2 className="w-4 h-4 mr-2" /> },
    { label: "Products", href: "/products", icon: <PackageSearch className="w-4 h-4 mr-2" /> },
    { label: "Certifications", href: "/certifications", icon: <ShieldCheck className="w-4 h-4 mr-2" /> },
    { label: "Catalogue", href: "/catalogue", icon: <FileText className="w-4 h-4 mr-2" /> },
  ];

  return (
    <div className="flex flex-col min-h-screen w-full bg-white">
      {/* Top Banner */}
      <div className="bg-primary text-primary-foreground py-2 px-4 text-xs md:text-sm flex justify-between items-center z-50 relative">
        <div className="flex items-center gap-4 max-w-7xl mx-auto w-full">
          <span className="hidden md:inline-block font-medium">
            Trusted Worldwide, Premium Healthcare Excellence
          </span>
          <div className="flex items-center gap-4 ml-auto">
            <a href="mailto:info@eustomalab.com" className="hover:text-accent transition-colors">
              info@eustomalab.com
            </a>
            <span className="hidden sm:inline-block">|</span>
            <a href="tel:+919795216788" className="hover:text-accent transition-colors flex items-center gap-1">
              <Phone className="w-3 h-3" /> +91 9795216788
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <img src={logoPath} alt="Eustoma Pharma Logo" className="h-12 w-auto object-contain" />
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-primary leading-tight">EUSTOMA</span>
              <span className="text-xs font-semibold text-accent tracking-widest uppercase">PHARMA</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold transition-colors hover:text-primary ${
                  location === link.href ? "text-primary border-b-2 border-primary py-1" : "text-gray-600 py-1"
                }`}
              >
                <span className="flex items-center">
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/contact">
              <Button className="bg-accent hover:bg-accent/90 text-white font-semibold px-6 shadow-md shadow-accent/20">
                Send Inquiry
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 text-gray-700 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3 shrink-0 mb-6">
              <img src={logoPath} alt="Eustoma Pharma Logo" className="h-10 w-auto grayscale contrast-200 mix-blend-multiply opacity-80" />
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight text-gray-900 leading-tight">EUSTOMA</span>
                <span className="text-[10px] font-semibold text-gray-500 tracking-widest uppercase">PHARMA</span>
              </div>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed">
              A premium international pharmaceutical company based in Bhopal, India, exporting high-quality medicines worldwide.
            </p>
            <div className="flex items-center gap-2 mt-4 text-xs text-gray-400">
              <div className={`w-2 h-2 rounded-full ${isHealthy ? 'bg-green-500' : 'bg-red-500'}`} />
              System Status: {isHealthy ? 'Online' : 'Offline'}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-6 text-lg">Quick Links</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-600 hover:text-primary transition-colors flex items-center gap-2">
                    <div className="w-1 h-1 bg-accent rounded-full" />
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/admin" className="text-sm text-gray-600 hover:text-primary transition-colors flex items-center gap-2">
                  <div className="w-1 h-1 bg-accent rounded-full" />
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-6 text-lg">Our Products</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>Injections & IV Infusions</li>
              <li>Tablets & Capsules</li>
              <li>Softgels & Syrups</li>
              <li>Dry Powders</li>
              <li>External Use & Drops</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-6 text-lg">Contact Us</h3>
            <ul className="space-y-4 text-sm text-gray-600">
              <li className="flex items-start gap-3">
                <Building2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>F 51 & 52 Vardhman City Plaza, Dawa Bazar, Hamidia Road, Bhopal (M.P) - 462001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+91 9795216788 <br /> +91 9935328730</span>
              </li>
              <li className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-primary shrink-0" />
                <div className="flex flex-col">
                  <a href="mailto:eustomalab@gmail.com" className="hover:text-primary transition-colors">eustomalab@gmail.com</a>
                  <a href="mailto:info@eustomalab.com" className="hover:text-primary transition-colors">info@eustomalab.com</a>
                </div>
              </li>
            </ul>
          </div>

        </div>
        <div className="max-w-7xl mx-auto px-4 border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Eustoma Pharma. All rights reserved.</p>
          <div className="flex gap-4 font-medium">
            <span className="text-gray-400">Trusted Worldwide</span>
            <span className="text-primary">&bull;</span>
            <span className="text-gray-400">WHO-GMP Certified</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
