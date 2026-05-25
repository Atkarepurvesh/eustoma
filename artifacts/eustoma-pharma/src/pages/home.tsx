import React from "react";
import { Link } from "wouter";
import { useGetStats, getGetStatsQueryKey, useListCategories, getListCategoriesQueryKey, useListProducts, getListProductsQueryKey } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Globe, ShieldCheck, ArrowRight, Activity, Award, CheckCircle2, Package, Stethoscope, BriefcaseMedical, ShoppingCart, Phone, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart";

const CATEGORY_ICONS: Record<string, string> = {
  "Injection": "💉",
  "IV Infusion": "🧪",
  "Tablet/Capsule": "💊",
  "Softgel": "🟡",
  "Syrup": "🍶",
  "Dry Powder": "🧂",
  "External Use": "🩺",
  "Eye Drops": "👁",
  "Drops": "💧",
  "Respules": "🌬",
};

export default function Home() {
  const { data: stats } = useGetStats({ query: { queryKey: getGetStatsQueryKey() } });
  const { data: categories } = useListCategories({ query: { queryKey: getListCategoriesQueryKey() } });
  const { data: featuredProducts } = useListProducts({ limit: 8 }, { query: { queryKey: getListProductsQueryKey({ limit: 8 }) } });
  const { addItem, isInCart } = useCart();

  return (
    <div className="w-full">

      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section className="relative w-full overflow-hidden min-h-[620px] flex items-center bg-[#050f24]">
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        {/* Gradient orbs */}
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -translate-y-1/2" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#15803d]/15 rounded-full blur-[100px] translate-y-1/2" />

        <div className="max-w-7xl mx-auto px-4 w-full relative z-10 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/8 border border-white/15 mb-6 text-xs font-semibold text-blue-200 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 bg-[#15803d] rounded-full animate-pulse" />
                Global Pharmaceutical Export
              </div>

              <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] mb-6 text-white">
                Premium<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-[#15803d]">Healthcare</span>
                <br />Excellence.
              </h1>

              <p className="text-slate-300 text-lg mb-8 max-w-lg leading-relaxed">
                Eustoma Pharma — a trusted international pharmaceutical exporter from Bhopal, India. Delivering clinical-grade medicines to healthcare networks across 45+ countries.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/products">
                  <Button size="lg" className="bg-white text-[#0f2d6e] hover:bg-blue-50 font-bold h-12 px-8 rounded-xl shadow-2xl shadow-white/10">
                    Explore Catalog <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 h-12 px-8 rounded-xl backdrop-blur-sm bg-white/5">
                    Partner With Us
                  </Button>
                </Link>
              </div>

              <div className="flex items-center gap-6 mt-10 pt-8 border-t border-white/10">
                {[
                  { val: stats?.totalProducts || "192+", lbl: "Products" },
                  { val: stats?.exportCountries || "45+", lbl: "Countries" },
                  { val: stats?.totalCategories || "10", lbl: "Categories" },
                ].map((s) => (
                  <div key={s.lbl}>
                    <div className="text-2xl font-bold text-white">{s.val}</div>
                    <div className="text-xs text-slate-400 font-medium">{s.lbl}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="hidden lg:grid grid-cols-2 gap-3"
            >
              {[
                { icon: ShieldCheck, label: "WHO-GMP Certified", desc: "International quality standards", color: "text-blue-400" },
                { icon: Globe, label: "Global Export", desc: "45+ countries reached", color: "text-green-400" },
                { icon: Activity, label: "Clinical Grade", desc: "USP, BP, IP standards", color: "text-purple-400" },
                { icon: Award, label: "Trusted Since", desc: "Years of excellence", color: "text-yellow-400" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="bg-white/6 backdrop-blur-sm border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-all"
                >
                  <item.icon className={`w-7 h-7 ${item.color} mb-3`} />
                  <div className="font-semibold text-white text-sm mb-1">{item.label}</div>
                  <div className="text-xs text-slate-400 leading-relaxed">{item.desc}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── CATEGORIES ──────────────────────────────────────── */}
      <section className="py-24 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 text-[#0f2d6e] text-xs font-bold uppercase tracking-widest mb-3">
              <span className="w-6 h-px bg-[#0f2d6e]" />
              Our Range
              <span className="w-6 h-px bg-[#0f2d6e]" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Therapeutic Categories</h2>
            <p className="text-slate-500 max-w-xl mx-auto text-sm leading-relaxed">Comprehensive range of high-quality formulations manufactured following strict WHO-GMP guidelines.</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories?.map((cat, i) => (
              <Link key={cat.slug} href={`/products?category=${cat.slug}`}>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="bg-white border border-slate-100 rounded-2xl p-5 hover:border-[#0f2d6e]/30 hover:shadow-lg hover:shadow-blue-900/5 transition-all group cursor-pointer text-center flex flex-col items-center gap-3 hover:-translate-y-1 duration-300"
                >
                  <div className="text-2xl">{CATEGORY_ICONS[cat.name] || "💊"}</div>
                  <div>
                    <h3 className="font-bold text-slate-800 group-hover:text-[#0f2d6e] transition-colors text-sm leading-tight">{cat.name}</h3>
                    <span className="text-xs text-slate-400 mt-1 block">{cat.count} Products</span>
                  </div>
                  <div className="w-full h-0.5 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.min((cat.count / 50) * 100, 100)}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 + 0.3, duration: 0.6 }}
                      className="h-full bg-[#0f2d6e] rounded-full"
                    />
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED PRODUCTS ───────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="inline-flex items-center gap-2 text-[#15803d] text-xs font-bold uppercase tracking-widest mb-3">
                <span className="w-6 h-px bg-[#15803d]" />
                Top Sellers
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Featured Export Range</h2>
              <p className="text-slate-500 max-w-lg text-sm">Our most demanded formulations, ensuring clinical efficacy and stability across global supply chains.</p>
            </motion.div>
            <Link href="/catalogue">
              <Button className="bg-[#0f2d6e] hover:bg-[#1a3d8f] text-white rounded-xl shadow-lg shadow-blue-900/20 px-6">
                Download Catalogue
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts?.products.map((product, i) => {
              const inCart = isInCart(product.id);
              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  viewport={{ once: true }}
                  className={`bg-white border rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col h-full ${
                    inCart ? "border-[#0f2d6e]/30 shadow-md shadow-blue-900/5" : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="h-[140px] bg-gradient-to-br from-slate-50 to-blue-50/40 flex items-center justify-center relative overflow-hidden">
                    {product.imageUrl ? (
                      <img src={product.imageUrl} alt={product.name} className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500 mix-blend-multiply" />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-slate-300 gap-2">
                        <Stethoscope className="w-10 h-10 opacity-30" />
                      </div>
                    )}
                    <div className="absolute top-2.5 left-2.5 bg-white/90 backdrop-blur text-[9px] font-bold px-2 py-0.5 rounded-full text-[#0f2d6e] border border-blue-100/80 shadow-sm">
                      {product.packType}
                    </div>
                    {inCart && (
                      <div className="absolute top-2.5 right-2.5 w-6 h-6 bg-[#0f2d6e] rounded-full flex items-center justify-center shadow-lg">
                        <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                      </div>
                    )}
                  </div>
                  <div className="p-4 flex-grow flex flex-col">
                    <div className="text-[9px] font-bold text-[#15803d] mb-1 uppercase tracking-wider">{product.category}</div>
                    <h3 className="font-bold text-slate-900 text-sm mb-1 leading-tight line-clamp-1">{product.name}</h3>
                    <p className="text-[11px] text-slate-500 line-clamp-2 flex-grow leading-relaxed mb-3">{product.composition}</p>
                    <div className="flex items-center justify-between border-t border-slate-100 pt-3 mt-auto">
                      <div>
                        <div className="text-[9px] text-slate-400 uppercase tracking-wide">Export Price</div>
                        <div className="font-bold text-[#0f2d6e] text-base">${product.exportPriceUsd?.toFixed(2)}</div>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => isInCart(product.id) ? null : addItem({
                          id: product.id,
                          name: product.name,
                          composition: product.composition,
                          category: product.category,
                          pack: product.pack,
                          packType: product.packType,
                          exportPriceUsd: product.exportPriceUsd ?? null,
                          imageUrl: product.imageUrl ?? null,
                        })}
                        className={`h-8 rounded-xl text-xs shadow-sm ${
                          inCart
                            ? "bg-[#0f2d6e] text-white"
                            : "bg-[#0f2d6e]/8 text-[#0f2d6e] border border-[#0f2d6e]/20 hover:bg-[#0f2d6e] hover:text-white"
                        }`}
                      >
                        {inCart ? <CheckCircle2 className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link href="/products">
              <Button variant="outline" className="rounded-xl border-slate-200 text-slate-600 hover:text-[#0f2d6e] hover:border-[#0f2d6e]/30 px-8">
                View All 192 Products <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ───────────────────────────────────── */}
      <section className="py-24 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="inline-flex items-center gap-2 text-[#0f2d6e] text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-6 h-px bg-[#0f2d6e]" />
                Why Eustoma
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-5">Built on Trust.<br />Delivered with Precision.</h2>
              <p className="text-slate-500 mb-8 leading-relaxed text-sm">
                We bridge the gap between quality manufacturing and global healthcare needs. With stringent quality controls and a robust supply chain, we deliver excellence across continents.
              </p>
              <div className="space-y-5">
                {[
                  { title: "WHO-GMP Certified", desc: "Manufacturing facilities complying with strict international quality standards.", icon: ShieldCheck, color: "bg-blue-50 text-[#0f2d6e]" },
                  { title: "Global Supply Chain", desc: "Exporting to USA, UAE, UK, Germany, Africa, Europe, and Asia.", icon: Globe, color: "bg-green-50 text-[#15803d]" },
                  { title: "Clinical Efficacy", desc: "Rigorous testing protocols ensuring maximum potency and stability.", icon: Activity, color: "bg-purple-50 text-purple-600" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="flex gap-4 group"
                  >
                    <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center shrink-0 shadow-sm`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{item.title}</h4>
                      <p className="text-sm text-slate-500 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-[#0f2d6e] to-[#1a3d8f] rounded-3xl p-8 md:p-10 text-white relative overflow-hidden shadow-2xl shadow-blue-900/30">
                <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "24px 24px" }} />
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-400/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                    <Award className="w-7 h-7 text-yellow-300" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Committed to Quality</h3>
                  <p className="text-blue-200 mb-8 leading-relaxed text-sm">
                    Our quality assurance team ensures that every batch meets pharmacopeial standards (USP, BP, IP) before dispatch. We believe in building long-term partnerships based on trust, transparency, and clinical excellence.
                  </p>
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {[
                      { val: "192+", lbl: "Products" },
                      { val: "45+", lbl: "Countries" },
                      { val: "10", lbl: "Categories" },
                      { val: "100%", lbl: "WHO-GMP" },
                    ].map(s => (
                      <div key={s.lbl} className="bg-white/8 rounded-xl p-3 border border-white/10">
                        <div className="text-xl font-bold text-white">{s.val}</div>
                        <div className="text-xs text-blue-300 mt-0.5">{s.lbl}</div>
                      </div>
                    ))}
                  </div>
                  <Link href="/certifications">
                    <Button className="bg-white text-[#0f2d6e] hover:bg-blue-50 rounded-xl font-bold shadow-xl">
                      View Certifications <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── CTA STRIP ───────────────────────────────────────── */}
      <section className="py-16 bg-[#15803d] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">Ready to Partner With Us?</h3>
            <p className="text-green-100 text-sm">Get in touch for pricing, MOQ, and export documentation.</p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <a href="https://wa.me/919795216788?text=Hello, I am interested in partnering with Eustoma Pharma for export." target="_blank" rel="noreferrer">
              <Button className="bg-white text-[#15803d] hover:bg-green-50 font-bold rounded-xl px-6 h-11 shadow-xl">
                <Phone className="w-4 h-4 mr-2" /> WhatsApp Us
              </Button>
            </a>
            <Link href="/contact">
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-xl px-6 h-11 bg-white/5">
                Send Inquiry <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
