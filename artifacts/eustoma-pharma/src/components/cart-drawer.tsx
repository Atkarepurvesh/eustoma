import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingCart, Trash2, Plus, Minus, MessageSquare, Phone } from "lucide-react";
import { useCart } from "@/context/cart";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQty, totalItems, totalUsd, clearCart } = useCart();
  const [, setLocation] = useLocation();

  const handleInquireAll = () => {
    onClose();
    const productIds = items.map(i => i.id).join(",");
    setLocation(`/contact?products=${productIds}`);
  };

  const handleWhatsApp = () => {
    const productList = items.map(i => `• ${i.name} (${i.composition}) — Qty: ${i.quantity}`).join("\n");
    const message = `Hello, I am interested in the following products for export:\n\n${productList}\n\nTotal Estimated Value: $${totalUsd.toFixed(2)}\n\nPlease provide availability and shipping details.`;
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
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md z-50 bg-white shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 bg-primary text-white">
              <div className="flex items-center gap-3">
                <ShoppingCart className="w-5 h-5" />
                <div>
                  <h2 className="font-bold text-lg leading-tight">Inquiry Cart</h2>
                  <p className="text-xs text-primary-foreground/70">{totalItems} item{totalItems !== 1 ? "s" : ""} selected</p>
                </div>
              </div>
              <button onClick={onClose} className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-grow overflow-y-auto px-6 py-4 space-y-3">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center mb-4">
                    <ShoppingCart className="w-8 h-8 text-gray-300" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Your cart is empty</h3>
                  <p className="text-sm text-gray-500 max-w-xs">Browse our product catalog and add items you want to inquire about.</p>
                  <Button onClick={onClose} variant="outline" className="mt-6 border-primary/20 text-primary hover:bg-primary hover:text-white">
                    Browse Products
                  </Button>
                </div>
              ) : (
                <>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 50 }}
                      className="bg-gray-50 border border-gray-100 rounded-xl p-4 flex gap-3"
                    >
                      <div className="w-14 h-14 rounded-lg bg-white border border-gray-100 flex items-center justify-center shrink-0 overflow-hidden">
                        {item.imageUrl ? (
                          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain p-1" />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-[10px] font-bold text-primary">{item.category.charAt(0)}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex-grow min-w-0">
                        <div className="text-[10px] font-semibold text-accent uppercase tracking-wider mb-0.5">{item.category}</div>
                        <h4 className="font-bold text-gray-900 text-sm leading-tight truncate">{item.name}</h4>
                        <p className="text-[11px] text-gray-500 truncate">{item.composition}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-sm font-bold text-primary">${((item.exportPriceUsd ?? 0) * item.quantity).toFixed(2)}</span>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => updateQty(item.id, item.quantity - 1)}
                              className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-6 text-center text-sm font-semibold text-gray-700">{item.quantity}</span>
                            <button
                              onClick={() => updateQty(item.id, item.quantity + 1)}
                              className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="w-6 h-6 rounded-full bg-white border border-red-100 flex items-center justify-center hover:bg-red-50 hover:border-red-300 text-red-400 transition-colors ml-1"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                  <button
                    onClick={clearCart}
                    className="w-full text-xs text-gray-400 hover:text-red-500 transition-colors py-2 flex items-center justify-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" /> Clear all items
                  </button>
                </>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-gray-100 px-6 py-5 space-y-3 bg-gray-50">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-gray-600 font-medium">Estimated Total</span>
                  <span className="text-xl font-bold text-primary">${totalUsd.toFixed(2)}</span>
                </div>
                <Button
                  onClick={handleInquireAll}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-semibold h-11 shadow-lg shadow-primary/20"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Send Bulk Inquiry
                </Button>
                <Button
                  onClick={handleWhatsApp}
                  className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold h-11"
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
