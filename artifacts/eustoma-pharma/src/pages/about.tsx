import React from "react";
import { Building2, Globe, HeartPulse, Target, Users2, ShieldCheck, Beaker } from "lucide-react";

export default function About() {
  return (
    <div className="w-full bg-white pb-24">
      {/* PAGE HEADER */}
      <div className="bg-gray-50 py-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About Us</h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Trusted Worldwide, Premium Healthcare Excellence. We are dedicated to making quality healthcare accessible across borders.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-primary">Company Story</h2>
            <p className="text-gray-600 leading-relaxed">
              Based in the heart of India, Bhopal (M.P.), EUSTOMA PHARMA has emerged as a premier global pharmaceutical export powerhouse. Our journey began with a singular focus: to bridge the gap between world-class pharmaceutical manufacturing and global healthcare markets.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Today, we serve distributors, hospitals, and healthcare networks in over 30 countries across the USA, UAE, UK, Germany, Africa, Europe, and Asia. We specialize in exporting high-quality therapeutic formulations that comply with stringent international regulatory standards.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="border-l-2 border-accent pl-4">
                <div className="text-2xl font-bold text-gray-900 mb-1">2010</div>
                <div className="text-sm text-gray-500">Established in Bhopal</div>
              </div>
              <div className="border-l-2 border-primary pl-4">
                <div className="text-2xl font-bold text-gray-900 mb-1">Global</div>
                <div className="text-sm text-gray-500">Export Network</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2000&auto=format&fit=crop" 
                alt="Modern pharmaceutical laboratory" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-xl border border-gray-100 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">WHO-GMP</div>
                  <div className="text-xs text-gray-500">Certified Facilities</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MISSION & VISION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="bg-primary/5 border border-primary/10 rounded-2xl p-10">
            <Target className="w-10 h-10 text-primary mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To deliver clinical excellence through premium pharmaceutical products, ensuring that healthcare providers worldwide have access to safe, effective, and affordable medicines. We strive to maintain absolute transparency and integrity in our global supply chain.
            </p>
          </div>
          <div className="bg-accent/5 border border-accent/10 rounded-2xl p-10">
            <HeartPulse className="w-10 h-10 text-accent mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To be the most trusted and preferred international pharmaceutical export partner, recognized for uncompromising quality, regulatory compliance, and a commitment to improving global healthcare outcomes.
            </p>
          </div>
        </div>

        {/* CORE VALUES */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Commitment</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">The foundational pillars that drive our daily operations and global partnerships.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <ShieldCheck />, title: "Quality Assurance", desc: "Rigorous multi-stage testing and strict adherence to pharmacopeial standards (USP, BP, IP)." },
            { icon: <Beaker />, title: "Manufacturing Excellence", desc: "State-of-the-art facilities utilizing advanced technology to ensure maximum stability and efficacy." },
            { icon: <Globe />, title: "Global Compliance", desc: "Navigating complex international regulatory frameworks to ensure seamless export logistics." },
            { icon: <Users2 />, title: "Partner Focus", desc: "Building long-term B2B relationships based on reliability, competitive pricing, and trust." },
            { icon: <Building2 />, title: "Robust Infrastructure", desc: "A robust warehousing and supply chain network ensuring timely global deliveries." },
            { icon: <HeartPulse />, title: "Patient Centricity", desc: "Ultimately, every product we export is designed to improve and save patient lives." },
          ].map((item, i) => (
            <div key={i} className="border border-gray-100 p-8 rounded-xl hover:shadow-lg transition-shadow bg-white">
              <div className="w-12 h-12 bg-gray-50 text-primary rounded-lg flex items-center justify-center mb-6">
                {React.cloneElement(item.icon, { className: "w-6 h-6" })}
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
