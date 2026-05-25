import React from "react";
import { ShieldCheck, Award, FileCheck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Certifications() {
  return (
    <div className="w-full bg-gray-50 pb-24 min-h-screen">
      <div className="bg-primary py-16 border-b border-primary/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <ShieldCheck className="w-16 h-16 text-accent mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Quality & Certifications</h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
            Uncompromising commitment to global pharmacopeial standards and regulatory compliance.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 mt-16">
        
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl border border-gray-100 mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Award className="w-48 h-48" />
          </div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-accent" />
              WHO-GMP Certified
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Eustoma Pharma’s manufacturing facilities strictly adhere to the World Health Organization's Good Manufacturing Practices (WHO-GMP). This ensures that every product is consistently produced and controlled according to quality standards appropriate to their intended use.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "Stringent Raw Material Testing",
                "Controlled Environment Manufacturing",
                "Advanced HVAC & Water Systems",
                "In-process Quality Controls",
                "Comprehensive Stability Studies",
                "Automated Packaging Lines"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                  <span className="font-medium text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 text-center">
            <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
              <FileCheck className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">ISO 9001:2015</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Certified for Quality Management Systems, demonstrating our ability to consistently provide products and services that meet customer and regulatory requirements.
            </p>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 text-center">
            <div className="w-20 h-20 bg-accent/5 rounded-full flex items-center justify-center mx-auto mb-6 text-accent">
              <Award className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Export Compliance</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Dossiers and COPP available. Our regulatory affairs team ensures seamless compliance with health ministry requirements across 30+ countries.
            </p>
          </div>
        </div>

        <div className="text-center bg-gray-100 rounded-2xl p-10 border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Require Dossiers or Specific Documents?</h2>
          <p className="text-gray-600 mb-8 max-w-lg mx-auto">
            We provide full regulatory support including COA, COPP, FSC, and CTD dossiers for product registration in your country.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white shadow-lg">
              Contact Regulatory Team
            </Button>
          </Link>
        </div>

      </div>
    </div>
  );
}
