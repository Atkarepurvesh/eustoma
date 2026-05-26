import React, { useState, useEffect } from "react";
import { useLocation } from "wouter";

import {
  useListProducts,
  getListProductsQueryKey,
  useListCategories,
  getListCategoriesQueryKey,
} from "@workspace/api-client-react";

import {
  Search,
  Filter,
  MessageSquare,
  Phone,
  Package,
  ShoppingCart,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useCart } from "@/context/cart";

import { motion, AnimatePresence } from "framer-motion";

const CATEGORY_COLORS: Record<string, string> = {
  Injection: "bg-purple-50 text-purple-700 border-purple-100",
  "IV Infusion": "bg-blue-50 text-blue-700 border-blue-100",
  "Tablet/Capsule": "bg-orange-50 text-orange-700 border-orange-100",
  Softgel: "bg-yellow-50 text-yellow-700 border-yellow-100",
  Syrup: "bg-pink-50 text-pink-700 border-pink-100",
  "Dry Powder": "bg-amber-50 text-amber-700 border-amber-100",
  "External Use": "bg-teal-50 text-teal-700 border-teal-100",
  "Eye Drops": "bg-cyan-50 text-cyan-700 border-cyan-100",
  Drops: "bg-indigo-50 text-indigo-700 border-indigo-100",
  Respules: "bg-green-50 text-green-700 border-green-100",
};

const CATEGORY_BG: Record<string, string> = {
  Injection: "from-purple-500/10 to-purple-500/5",
  "IV Infusion": "from-blue-500/10 to-blue-500/5",
  "Tablet/Capsule": "from-orange-500/10 to-orange-500/5",
  Softgel: "from-yellow-500/10 to-yellow-500/5",
  Syrup: "from-pink-500/10 to-pink-500/5",
  "Dry Powder": "from-amber-500/10 to-amber-500/5",
  "External Use": "from-teal-500/10 to-teal-500/5",
  "Eye Drops": "from-cyan-500/10 to-cyan-500/5",
  Drops: "from-indigo-500/10 to-indigo-500/5",
  Respules: "from-green-500/10 to-green-500/5",
};

export default function Products() {
  const [, setLocation] = useLocation();

  const searchParams = new URLSearchParams(window.location.search);

  const rawCategory = searchParams.get("category") || "";
  const initialSearch = searchParams.get("search") || "";

  const CATEGORY_NAMES = [
    "Injection",
    "IV Infusion",
    "Tablet/Capsule",
    "Softgel",
    "Syrup",
    "Dry Powder",
    "External Use",
    "Eye Drops",
    "Drops",
    "Respules",
  ];

  const slugToName = (slug: string) =>
    CATEGORY_NAMES.find(
      (n) =>
        n.toLowerCase().replace(/\//g, "-").replace(/\s+/g, "-") === slug
    ) ?? slug;

  const initialCategory = CATEGORY_NAMES.includes(rawCategory)
    ? rawCategory
    : slugToName(rawCategory);

  const [category, setCategory] = useState(initialCategory);

  const [searchTerm, setSearchTerm] = useState(initialSearch);

  const [debouncedSearch, setDebouncedSearch] =
    useState(initialSearch);

  const { addItem, removeItem, isInCart, totalItems } =
    useCart();

  const [justAdded, setJustAdded] = useState<number | null>(
    null
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    const params = new URLSearchParams();

    if (category) {
      params.set("category", category);
    }

    if (debouncedSearch) {
      params.set("search", debouncedSearch);
    }

    const newSearch = params.toString();

    const newUrl = newSearch
      ? `/products?${newSearch}`
      : "/products";

    if (window.location.search !== `?${newSearch}`) {
      window.history.replaceState(null, "", newUrl);
    }
  }, [category, debouncedSearch]);

  const { data: categories } = useListCategories({
    query: {
      queryKey: getListCategoriesQueryKey(),
    },
  });

  const { data: productData, isLoading } = useListProducts(
    {
      category: category || undefined,
      search: debouncedSearch || undefined,
      limit: 200,
    },
    {
      query: {
        queryKey: getListProductsQueryKey({
          category: category || undefined,
          search: debouncedSearch || undefined,
          limit: 200,
        }),
      },
    }
  );

  const handleAddToCart = (product: any) => {
    if (isInCart(product.id)) {
      removeItem(product.id);
    } else {
      addItem({
        id: product.id,
        name: product.name,
        composition: product.composition,
        category: product.category,
        pack: product.pack,
        packType: product.packType,
        exportPriceUsd: product.exportPriceUsd ?? null,
        imageUrl: product.imageUrl ?? null,
      });

      setJustAdded(product.id);

      setTimeout(() => {
        setJustAdded(null);
      }, 1200);
    }
  };

  return (
    <div className="w-full bg-[#f8fafc] min-h-screen pb-24">

      {/* HEADER */}
      <div className="bg-gradient-to-br from-[#0f2d6e] via-[#1a3d8f] to-[#0f2d6e] py-14 relative overflow-hidden">

        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 relative z-10">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >

            <div className="flex items-center gap-2 text-blue-300 text-xs font-semibold uppercase tracking-widest mb-3">

              <span className="w-6 h-px bg-blue-400" />

              Export Catalog

            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Product Catalog
            </h1>

            <p className="text-blue-200 max-w-xl text-sm">
              Explore our premium range of WHO-GMP certified
              export-quality pharmaceuticals.
            </p>

          </motion.div>

        </div>
      </div>

      {/* SEARCH */}
      <div className="bg-white border-b border-slate-200 py-4 px-4 sticky top-[72px] z-30 shadow-sm">

        <div className="max-w-7xl mx-auto flex items-center gap-4">

          <div className="relative flex-grow">

            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />

            <Input
              type="search"
              placeholder="Search by product name or composition..."
              className="pl-10 bg-slate-50 border-slate-200 focus-visible:ring-[#0f2d6e] rounded-xl h-10 text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

          </div>

          {totalItems > 0 && (
            <div className="hidden sm:flex items-center gap-2 text-sm text-[#0f2d6e] font-semibold bg-blue-50 border border-blue-100 px-4 py-2 rounded-xl">

              <ShoppingCart className="w-4 h-4" />

              {totalItems} in cart

            </div>
          )}
        </div>
      </div>

      {/* PRODUCTS */}
      <div className="max-w-7xl mx-auto px-4 mt-8">

        {isLoading ? (
          <div className="text-center py-20">
            Loading products...
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

            {productData?.products?.map(
              (product: any, idx: number) => {

                const inCart = isInCart(product.id);

                const isJustAdded =
                  justAdded === product.id;

                const catColor =
                  CATEGORY_COLORS[product.category] ||
                  "bg-slate-50 text-slate-700 border-slate-100";

                const catBg =
                  CATEGORY_BG[product.category] ||
                  "from-slate-100/30 to-slate-100/10";

                return (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: (idx % 6) * 0.04,
                    }}
                    className={`bg-white border rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full ${
                      inCart
                        ? "border-[#0f2d6e]/30"
                        : "border-slate-200"
                    }`}
                  >

                    <div
                      className={`relative h-[160px] bg-gradient-to-br ${catBg} flex items-center justify-center overflow-hidden`}
                    >

                      {product.imageUrl ? (
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-full object-contain p-4"
                        />
                      ) : (
                        <Package className="w-10 h-10 text-slate-300" />
                      )}

                      <div
                        className={`absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full border ${catColor}`}
                      >
                        {product.category}
                      </div>

                    </div>

                    <div className="p-4 flex-grow flex flex-col">

                      <h3 className="font-bold text-slate-900 text-base leading-tight mb-1">
                        {product.name}
                      </h3>

                      <p className="text-xs text-slate-500 mb-4 line-clamp-2 flex-grow leading-relaxed">
                        {product.composition}
                      </p>

                      <div className="flex items-center justify-between mb-4 py-2.5 border-y border-slate-100">

                        <div>
                          <div className="text-[10px] text-slate-400 uppercase tracking-wider">
                            Pack Size
                          </div>

                          <div className="text-sm font-semibold text-slate-700">
                            {product.pack}
                          </div>
                        </div>

                        <div className="text-right">

                          <div className="text-[10px] text-slate-400 uppercase tracking-wider">
                            Export Price
                          </div>

                          <div className="text-lg font-bold text-[#0f2d6e]">
                            $
                            {Number(
                              product.exportPriceUsd || 0
                            ).toFixed(2)}
                          </div>

                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 mt-auto">

                        <Button
                          onClick={() =>
                            handleAddToCart(product)
                          }
                          className={`col-span-1 h-9 rounded-xl text-xs font-bold ${
                            inCart
                              ? "bg-[#0f2d6e] text-white"
                              : isJustAdded
                              ? "bg-[#15803d] text-white"
                              : "bg-[#0f2d6e]/5 text-[#0f2d6e]"
                          }`}
                        >

                          <AnimatePresence
                            mode="wait"
                            initial={false}
                          >

                            {isJustAdded ? (
                              <motion.span
                                key="added"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0 }}
                              >
                                <CheckCircle2 className="w-4 h-4" />
                              </motion.span>
                            ) : (
                              <motion.span
                                key="cart"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0 }}
                              >
                                <ShoppingCart className="w-4 h-4" />
                              </motion.span>
                            )}

                          </AnimatePresence>

                        </Button>

                        <Button
                          onClick={() =>
                            setLocation(
                              `/contact?product=${product.id}`
                            )
                          }
                          variant="outline"
                          className="col-span-1 h-9 rounded-xl"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                        </Button>

                        <a
                          href={`https://wa.me/919795216788?text=${encodeURIComponent(
                            `Hi, I want to export ${product.name}`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="col-span-1"
                        >

                          <Button className="w-full h-9 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white">

                            <Phone className="w-3.5 h-3.5" />

                          </Button>

                        </a>

                      </div>

                    </div>

                  </motion.div>
                );
              }
            )}

          </div>
        )}
      </div>
    </div>
  );
}