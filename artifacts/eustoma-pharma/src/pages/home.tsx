import React from "react";
import { Link } from "wouter";
import { useGetStats, getGetStatsQueryKey, useListCategories, getListCategoriesQueryKey, useListProducts, getListProductsQueryKey } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Globe, ShieldCheck, ArrowRight, Activity, Award, CheckCircle2, TrendingUp, Building2, Stethoscope, BriefcaseMedical } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { data: stats } = useGetStats({
    query: { queryKey: getGetStatsQueryKey() }
  });

  const { data: categories } = useListCategories({
    query: { queryKey: getListCategoriesQueryKey() }
  });

  const { data: featuredProducts } = useListProducts({ limit: 8 }, {
    query: { queryKey: getListProductsQueryKey({ limit: 8 }) }
  });

  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="relative w-full bg-primary overflow-hidden min-h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/50 mix-blend-multiply" />
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] repeat" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 w-full relative z-10 py-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 text-sm font-medium">
              <Globe className="w-4 h-4 text-accent" />
              <span>Global Pharmaceutical Export</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Premium Healthcare <br />
              <span className="text-accent">Excellence.</span>
            </h1>
            <p className="text-lg text-gray-100 mb-8 max-w-xl leading-relaxed">
              Eustoma Pharma is a premium international pharmaceutical company based in Bhopal, India, delivering high-quality, clinical-grade medicines to healthcare networks worldwide.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/products">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-semibold shadow-lg shadow-accent/20 h-12 px-8">
                  Explore Catalog <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/30 text-white h-12 px-8 backdrop-blur-sm">
                  Partner With Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-12 bg-white border-b border-gray-100 relative z-20 -mt-8 mx-4 md:mx-auto max-w-5xl rounded-xl shadow-xl shadow-gray-200/50">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-100">
          <div className="px-6">
            <h3 className="text-4xl font-bold text-primary mb-2">
              {stats?.totalProducts || "500+"}
            </h3>
            <p className="text-gray-500 font-medium">Premium Products</p>
          </div>
          <div className="px-6">
            <h3 className="text-4xl font-bold text-primary mb-2">
              {stats?.exportCountries || "30+"}
            </h3>
            <p className="text-gray-500 font-medium">Countries Reached</p>
          </div>
          <div className="px-6">
            <h3 className="text-4xl font-bold text-primary mb-2">
              {stats?.totalCategories || "10+"}
            </h3>
            <p className="text-gray-500 font-medium">Therapeutic Categories</p>
          </div>
        </div>
      </section>

      {/* CATEGORIES PREVIEW */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Therapeutic Categories</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Comprehensive range of high-quality formulations manufacturing following strict WHO-GMP guidelines.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories?.map((cat, i) => (
              <Link key={cat.slug} href={`/products?category=${cat.slug}`}>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-xl border border-gray-100 hover:border-accent hover:shadow-lg hover:shadow-accent/5 transition-all group cursor-pointer text-center flex flex-col items-center h-full justify-center"
                >
                  <div className="w-12 h-12 bg-primary/5 text-primary rounded-full flex items-center justify-center mb-4 group-hover:bg-accent/10 group-hover:text-accent transition-colors">
                    <BriefcaseMedical className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-primary transition-colors text-sm">{cat.name}</h3>
                  <span className="text-xs text-gray-400 mt-2">{cat.count} Products</span>
                </motion.div>
              </Link>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link href="/products">
              <Button variant="outline" className="border-gray-300 text-gray-600 hover:text-primary hover:border-primary">
                View All Categories
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Export Range</h2>
              <p className="text-gray-500 max-w-xl">Our most demanded formulations, ensuring clinical efficacy and stability across global supply chains.</p>
            </div>
            <Link href="/catalogue">
              <Button className="bg-primary hover:bg-primary/90 text-white">Download Catalogue</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts?.products.map((product) => (
              <div key={product.id} className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-xl transition-shadow group flex flex-col h-full">
                <div className="aspect-square bg-gray-50 p-6 flex items-center justify-center relative overflow-hidden">
                  {product.imageUrl ? (
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-contain mix-blend-multiply" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
                      <Stethoscope className="w-16 h-16 mb-2 opacity-50" />
                      <span className="text-xs font-medium uppercase tracking-wider">{product.category}</span>
                    </div>
                  )}
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-xs font-bold px-2 py-1 rounded text-primary border border-gray-100">
                    {product.packType}
                  </div>
                </div>
                <div className="p-5 flex-grow flex flex-col">
                  <div className="text-xs font-semibold text-accent mb-1">{product.category}</div>
                  <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">{product.name}</h3>
                  <p className="text-xs text-gray-500 mb-4 line-clamp-2 flex-grow">{product.composition}</p>
                  
                  <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-auto">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-gray-400 uppercase tracking-wide">Export Price</span>
                      <span className="font-bold text-primary">${product.exportPriceUsd?.toFixed(2)}</span>
                    </div>
                    <Link href={`/contact?product=${product.id}`}>
                      <Button size="sm" variant="outline" className="text-xs h-8 border-gray-200 hover:border-accent hover:text-accent">
                        Inquire
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Why Choose Eustoma Pharma?</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We bridge the gap between quality manufacturing and global healthcare needs. With stringent quality controls and a robust supply chain, we deliver excellence across continents.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "WHO-GMP Certified", desc: "Manufacturing facilities complying with strict international quality standards.", icon: <ShieldCheck className="w-6 h-6" /> },
                  { title: "Global Supply Chain", desc: "Exporting to USA, UAE, UK, Germany, Africa, Europe, and Asia.", icon: <Globe className="w-6 h-6" /> },
                  { title: "Clinical Efficacy", desc: "Rigorous testing protocols ensuring maximum potency and stability.", icon: <Activity className="w-6 h-6" /> },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 rounded-lg bg-white shadow-sm border border-gray-100 flex items-center justify-center text-primary shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">{item.title}</h4>
                      <p className="text-sm text-gray-500 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-primary rounded-2xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-10" />
              <div className="relative z-10">
                <Award className="w-16 h-16 text-accent mb-6" />
                <h3 className="text-2xl font-bold mb-4">Committed to Quality</h3>
                <p className="text-primary-foreground/80 mb-8 leading-relaxed">
                  Our quality assurance team ensures that every batch meets pharmacopeial standards (USP, BP, IP) before dispatch. We believe in building long-term partnerships based on trust, transparency, and clinical excellence.
                </p>
                <Link href="/certifications">
                  <Button className="bg-white text-primary hover:bg-gray-50 w-full md:w-auto">
                    View Certifications <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
