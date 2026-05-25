import React, { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useListProducts, getListProductsQueryKey, useListCategories, getListCategoriesQueryKey } from "@workspace/api-client-react";
import { Search, Filter, MessageSquare, Phone, Package, Stethoscope, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function Products() {
  const [location, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const initialCategory = searchParams.get("category") || "";
  const initialSearch = searchParams.get("search") || "";

  const [category, setCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm), 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Update URL on filter change
  useEffect(() => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (debouncedSearch) params.set("search", debouncedSearch);
    
    const newSearch = params.toString();
    const newUrl = newSearch ? `/products?${newSearch}` : "/products";
    if (window.location.search !== `?${newSearch}`) {
      window.history.replaceState(null, "", newUrl);
    }
  }, [category, debouncedSearch]);

  const { data: categories } = useListCategories({
    query: { queryKey: getListCategoriesQueryKey() }
  });

  const { data: productData, isLoading } = useListProducts({
    category: category || undefined,
    search: debouncedSearch || undefined,
    limit: 50
  }, {
    query: { 
      queryKey: getListProductsQueryKey({ category: category || undefined, search: debouncedSearch || undefined, limit: 50 }),
      keepPreviousData: true
    }
  });

  return (
    <div className="w-full bg-gray-50 min-h-screen pb-24">
      {/* PAGE HEADER */}
      <div className="bg-white py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Product Catalog</h1>
              <p className="text-gray-500">Explore our premium range of export-quality pharmaceuticals.</p>
            </div>
            
            <div className="w-full md:w-auto flex items-center relative">
              <Search className="w-5 h-5 absolute left-3 text-gray-400" />
              <Input 
                type="search"
                placeholder="Search by product name or composition..."
                className="pl-10 w-full md:w-[350px] bg-gray-50 border-gray-200 focus-visible:ring-primary"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8 flex flex-col md:flex-row gap-8">
        
        {/* SIDEBAR FILTERS */}
        <aside className="w-full md:w-64 shrink-0">
          <div className="bg-white rounded-xl border border-gray-200 p-5 sticky top-24 shadow-sm">
            <div className="flex items-center gap-2 font-bold text-gray-900 mb-4 pb-4 border-b border-gray-100">
              <Filter className="w-4 h-4" />
              Therapeutic Categories
            </div>
            
            <div className="space-y-1">
              <button
                onClick={() => setCategory("")}
                className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${
                  category === "" ? "bg-primary text-white font-medium" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                All Products
              </button>
              {categories?.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setCategory(cat.slug)}
                  className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors flex items-center justify-between group ${
                    category === cat.slug ? "bg-primary text-white font-medium" : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <span className="truncate pr-2">{cat.name}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    category === cat.slug ? "bg-white/20 text-white" : "bg-gray-100 text-gray-400 group-hover:bg-gray-200"
                  }`}>
                    {cat.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* PRODUCT GRID */}
        <div className="flex-grow">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="bg-white border border-gray-100 rounded-xl h-[400px] animate-pulse">
                  <div className="h-[200px] bg-gray-100 rounded-t-xl w-full"></div>
                  <div className="p-5 space-y-4">
                    <div className="h-4 bg-gray-100 rounded w-1/4"></div>
                    <div className="h-5 bg-gray-100 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-100 rounded w-full"></div>
                    <div className="h-10 bg-gray-100 rounded w-full mt-4"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : productData?.products.length === 0 ? (
            <div className="bg-white border border-gray-200 border-dashed rounded-xl p-16 text-center">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-500 mb-6">Try adjusting your search or category filter.</p>
              <Button onClick={() => { setCategory(""); setSearchTerm(""); }} variant="outline">
                Clear Filters
              </Button>
            </div>
          ) : (
            <>
              <div className="mb-6 text-sm text-gray-500 font-medium">
                Showing {productData?.products.length} of {productData?.total} products
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {productData?.products.map((product) => (
                  <div key={product.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl hover:border-primary/30 transition-all group flex flex-col h-full">
                    {/* Image Area */}
                    <div className="aspect-square bg-gray-50/50 p-6 flex items-center justify-center relative overflow-hidden border-b border-gray-100">
                      {product.imageUrl ? (
                        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
                          <Stethoscope className="w-16 h-16 mb-2 opacity-30 group-hover:scale-110 transition-transform duration-500" />
                          <span className="text-[10px] font-medium uppercase tracking-wider text-gray-400">No Image Available</span>
                        </div>
                      )}
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[10px] font-bold px-2 py-1 rounded text-primary border border-gray-200 shadow-sm">
                        {product.packType}
                      </div>
                    </div>
                    
                    {/* Content Area */}
                    <div className="p-5 flex-grow flex flex-col">
                      <div className="text-[10px] font-semibold text-accent mb-1.5 uppercase tracking-wider">{product.category}</div>
                      <h3 className="font-bold text-gray-900 mb-1.5 text-lg leading-tight">{product.name}</h3>
                      <p className="text-xs text-gray-500 mb-4 line-clamp-2 flex-grow leading-relaxed">{product.composition}</p>
                      
                      <div className="grid grid-cols-2 gap-2 mb-5">
                        <div className="bg-gray-50 rounded-md p-2 border border-gray-100">
                          <div className="text-[10px] text-gray-400 uppercase">Pack Size</div>
                          <div className="text-sm font-semibold text-gray-700">{product.pack}</div>
                        </div>
                        <div className="bg-primary/5 rounded-md p-2 border border-primary/10">
                          <div className="text-[10px] text-primary/70 uppercase">Export Price</div>
                          <div className="text-sm font-bold text-primary">${product.exportPriceUsd?.toFixed(2)}</div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 mt-auto">
                        <Button 
                          onClick={() => setLocation(`/contact?product=${product.id}`)}
                          className="w-full bg-white text-primary border border-primary/20 hover:bg-primary hover:text-white shadow-sm"
                        >
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Inquire
                        </Button>
                        <a 
                          href={`https://wa.me/919795216788?text=${encodeURIComponent(`Hello, I am interested in exporting ${product.name} (${product.composition}). Pack: ${product.pack}. Please provide more details.`)}`}
                          target="_blank" 
                          rel="noreferrer"
                        >
                          <Button className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-sm">
                            <Phone className="w-4 h-4 mr-2" />
                            WhatsApp
                          </Button>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
