import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingCart, Trash2, Plus, Minus, MessageSquare, Phone, Truck, Globe, ChevronDown, Package } from "lucide-react";
import { useCart } from "@/context/cart";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { COUNTRIES, SHIPPING_ZONES, WEIGHT_OPTIONS, getZoneByNumber, type WeightKey } from "@/data/shipping-rates";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const {
    items, removeItem, updateQty, totalItems, totalUsd, clearCart,
    selectedCountry, setSelectedCountry,
    selectedWeight, setSelectedWeight,
    shippingCost, grandTotal,
  } = useCart();
  const [, setLocation] = useLocation();
  const [countrySearch, setCountrySearch] = useState("");
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);

  const selectedCountryData = COUNTRIES.find(c => c.code === selectedCountry);
  const selectedZone = selectedCountryData ? getZoneByNumber(selectedCountryData.zone) : null;

  const filteredCountries = useMemo(() => {
    if (!countrySearch) return COUNTRIES;
    const q = countrySearch.toLowerCase();
    return COUNTRIES.filter(c => c.name.toLowerCase().includes(q));
  }, [countrySearch]);

  const handleInquireAll = () => {
    onClose();
    const productIds = items.map(i => i.id).join(",");
    const shippingInfo = selectedCountry ? `&country=${selectedCountry}&weight=${selectedWeight}` : "";
    setLocation(`/contact?products=${productIds}${shippingInfo}`);
  };

  const handleWhatsApp = () => {
    const productList = items.map(i => `• ${i.name} (${i.composition}) — Qty: ${i.quantity} — $${((i.exportPriceUsd ?? 0) * i.quantity).toFixed(2)}`).join("\n");
    const shippingLine = selectedCountryData
      ? `\n\nShipping to: ${selectedCountryData.flag} ${selectedCountryData.name} (${selectedWeight.replace("kg", "")} kg) — $${shippingCost.toFixed(2)}`
      : "";
    const message = `Hello, I am interested in the following products for export:\n\n${productList}${shippingLine}\n\nProducts Total: $${totalUsd.toFixed(2)}\nEstimated Grand Total (incl. shipping): $${grandTotal.toFixed(2)}\n\nPlease confirm availability and shipping details.`;
    window.open(`https://wa.me/919795216788?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-[420px] z-50 bg-white shadow-2xl flex flex-col"
          >
            {/* ── Header ── */}
            <div className="flex items-center justify-between px-5 py-4 bg-[#0f2d6e] text-white shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-bold text-base leading-tight">Inquiry Cart</h2>
                  <p className="text-[11px] text-blue-200">{totalItems} item{totalItems !== 1 ? "s" : ""} selected</p>
                </div>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* ── Scrollable body ── */}
            <div className="flex-grow overflow-y-auto">

              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-8 py-20">
                  <div className="w-20 h-20 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-4">
                    <ShoppingCart className="w-8 h-8 text-slate-300" />
                  </div>
                  <h3 className="font-bold text-slate-800 mb-2">Your cart is empty</h3>
                  <p className="text-sm text-slate-500 max-w-xs leading-relaxed">Browse our product catalog and add items you want to inquire about.</p>
                  <Button onClick={onClose} className="mt-6 bg-[#0f2d6e] text-white rounded-xl">
                    Browse Products
                  </Button>
                </div>
              ) : (
                <div className="px-4 py-4 space-y-2.5">
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 60 }}
                      className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex gap-3"
                    >
                      <div className="w-12 h-12 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 overflow-hidden">
                        {item.imageUrl ? (
                          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain p-1" />
                        ) : (
                          <Package className="w-5 h-5 text-slate-300" />
                        )}
                      </div>
                      <div className="flex-grow min-w-0">
                        <div className="text-[9px] font-bold text-[#15803d] uppercase tracking-wider mb-0.5">{item.category}</div>
                        <h4 className="font-bold text-slate-900 text-sm leading-tight truncate">{item.name}</h4>
                        <p className="text-[11px] text-slate-500 truncate mb-2">{item.composition}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-[#0f2d6e]">${((item.exportPriceUsd ?? 0) * item.quantity).toFixed(2)}</span>
                          <div className="flex items-center gap-1">
                            <button onClick={() => updateQty(item.id, item.quantity - 1)} className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:border-[#0f2d6e] hover:text-[#0f2d6e] transition-colors text-slate-500">
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-6 text-center text-sm font-bold text-slate-700">{item.quantity}</span>
                            <button onClick={() => updateQty(item.id, item.quantity + 1)} className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:border-[#0f2d6e] hover:text-[#0f2d6e] transition-colors text-slate-500">
                              <Plus className="w-3 h-3" />
                            </button>
                            <button onClick={() => removeItem(item.id)} className="w-6 h-6 rounded-full bg-white border border-red-100 flex items-center justify-center hover:bg-red-50 hover:border-red-300 text-red-400 transition-colors ml-0.5">
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  <button onClick={clearCart} className="w-full text-xs text-slate-400 hover:text-red-500 transition-colors py-1.5 flex items-center justify-center gap-1">
                    <Trash2 className="w-3 h-3" /> Clear all items
                  </button>
                </div>
              )}

              {/* ── Shipping Calculator ── */}
              {items.length > 0 && (
                <div className="mx-4 mb-4 bg-gradient-to-br from-[#0f2d6e]/5 to-[#15803d]/5 border border-[#0f2d6e]/10 rounded-2xl overflow-hidden">
                  <div className="px-4 py-3 bg-[#0f2d6e]/8 border-b border-[#0f2d6e]/10 flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#0f2d6e]" />
                    <span className="font-bold text-[#0f2d6e] text-sm">Shipping Calculator</span>
                    <span className="text-[10px] text-slate-500 ml-auto">via courier from India</span>
                  </div>

                  <div className="p-4 space-y-3">
                    {/* Country selector */}
                    <div>
                      <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1.5">
                        <Globe className="w-3 h-3 inline mr-1" />Destination Country
                      </label>
                      <div className="relative">
                        <button
                          onClick={() => setCountryDropdownOpen(!countryDropdownOpen)}
                          className="w-full flex items-center justify-between px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm hover:border-[#0f2d6e]/40 transition-colors"
                        >
                          <span className="flex items-center gap-2">
                            {selectedCountryData ? (
                              <>
                                <span className="text-base">{selectedCountryData.flag}</span>
                                <span className="font-semibold text-slate-800">{selectedCountryData.name}</span>
                                <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded-full">{selectedZone?.label}</span>
                              </>
                            ) : (
                              <span className="text-slate-400">Select destination country...</span>
                            )}
                          </span>
                          <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${countryDropdownOpen ? "rotate-180" : ""}`} />
                        </button>

                        <AnimatePresence>
                          {countryDropdownOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: -4, scaleY: 0.95 }}
                              animate={{ opacity: 1, y: 0, scaleY: 1 }}
                              exit={{ opacity: 0, y: -4, scaleY: 0.95 }}
                              style={{ transformOrigin: "top" }}
                              className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-xl z-20 overflow-hidden"
                            >
                              <div className="p-2 border-b border-slate-100">
                                <input
                                  type="text"
                                  placeholder="Search country..."
                                  value={countrySearch}
                                  onChange={e => setCountrySearch(e.target.value)}
                                  className="w-full px-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-[#0f2d6e]/40 focus:ring-1 focus:ring-[#0f2d6e]/20"
                                  autoFocus
                                />
                              </div>
                              <div className="max-h-[220px] overflow-y-auto">
                                {filteredCountries.length === 0 ? (
                                  <div className="px-3 py-4 text-center text-sm text-slate-400">No countries found</div>
                                ) : (
                                  filteredCountries.map(country => {
                                    const zone = getZoneByNumber(country.zone);
                                    return (
                                      <button
                                        key={country.code}
                                        onClick={() => {
                                          setSelectedCountry(country.code);
                                          setCountryDropdownOpen(false);
                                          setCountrySearch("");
                                        }}
                                        className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm hover:bg-slate-50 transition-colors ${
                                          selectedCountry === country.code ? "bg-[#0f2d6e]/5 text-[#0f2d6e]" : "text-slate-700"
                                        }`}
                                      >
                                        <span className="text-base w-5 shrink-0">{country.flag}</span>
                                        <span className="font-medium flex-grow text-left truncate">{country.name}</span>
                                        <span className="text-[9px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded-full shrink-0">{zone?.label}</span>
                                      </button>
                                    );
                                  })
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Weight selector */}
                    <div>
                      <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1.5">
                        <Package className="w-3 h-3 inline mr-1" />Shipment Weight
                      </label>
                      <div className="grid grid-cols-4 gap-1.5">
                        {WEIGHT_OPTIONS.map(w => (
                          <button
                            key={w.key}
                            onClick={() => setSelectedWeight(w.key as WeightKey)}
                            className={`py-2 rounded-lg text-xs font-bold border transition-all ${
                              selectedWeight === w.key
                                ? "bg-[#0f2d6e] text-white border-[#0f2d6e] shadow-md shadow-blue-900/20"
                                : "bg-white text-slate-600 border-slate-200 hover:border-[#0f2d6e]/40 hover:text-[#0f2d6e]"
                            }`}
                          >
                            {w.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Rate display */}
                    {selectedCountry && (
                      <motion.div
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white border border-[#15803d]/20 rounded-xl p-3 flex items-center justify-between"
                      >
                        <div>
                          <div className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Freight Charges</div>
                          <div className="text-[11px] text-slate-600 mt-0.5">
                            {selectedCountryData?.flag} {selectedCountryData?.name} · {selectedWeight.replace("kg", "")} kg · {selectedZone?.label}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-[#15803d]">${shippingCost.toFixed(2)}</div>
                          <div className="text-[10px] text-slate-400">USD</div>
                        </div>
                      </motion.div>
                    )}

                    {!selectedCountry && (
                      <div className="text-[11px] text-slate-400 text-center py-1">
                        Select a country to calculate freight charges
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* ── Footer / Totals ── */}
            {items.length > 0 && (
              <div className="border-t border-slate-100 px-5 py-4 bg-slate-50 shrink-0 space-y-3">
                {/* Breakdown */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500">Products ({totalItems} items)</span>
                    <span className="font-semibold text-slate-700">${totalUsd.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500 flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5" />
                      Freight charges
                    </span>
                    <span className={`font-semibold ${shippingCost > 0 ? "text-slate-700" : "text-slate-400 italic"}`}>
                      {shippingCost > 0 ? `$${shippingCost.toFixed(2)}` : "Select country"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-slate-200">
                    <span className="font-bold text-slate-800">Grand Total</span>
                    <span className="text-xl font-bold text-[#0f2d6e]">${grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* CTA buttons */}
                <Button
                  onClick={handleInquireAll}
                  className="w-full bg-[#0f2d6e] hover:bg-[#1a3d8f] text-white font-bold h-11 rounded-xl shadow-lg shadow-blue-900/20"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Send Bulk Inquiry
                </Button>
                <Button
                  onClick={handleWhatsApp}
                  className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold h-11 rounded-xl shadow-sm"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  WhatsApp This List
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
