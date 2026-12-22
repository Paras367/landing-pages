"use client";

import { useState } from "react";
import { X, Plus, Minus, Trash2, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ChaiItem } from "@/data/chaiData";

export interface CartEntry {
  item: ChaiItem;
  quantity: number;
}

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartEntry[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export default function OrderDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemove,
  onClear,
}: OrderDrawerProps) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cart.reduce(
    (sum, entry) => sum + entry.item.priceInr * entry.quantity,
    0
  );

  const handleCheckout = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      onClear();
      setOrderPlaced(false);
      onClose();
    }, 2200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#2C1A12]/50 backdrop-blur-xs"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#FBF6EE] border-l border-[#2C1A12]/15 shadow-2xl flex flex-col"
            aria-label="Your Chai Order"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#2C1A12]/12 flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl text-[#2C1A12]">
                  Your Chai Order
                </h2>
                <p className="text-xs text-[#4A3022] mt-0.5">
                  Freshly brewed to order
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 text-[#2C1A12] hover:text-[#B85335] transition-colors cursor-pointer"
                aria-label="Close order drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {orderPlaced ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <CheckCircle2 className="w-12 h-12 text-[#1F3A2C] mb-4" />
                  <h3 className="font-serif text-2xl text-[#2C1A12]">
                    Kettle Is On!
                  </h3>
                  <p className="text-sm text-[#4A3022] mt-2 max-w-xs">
                    Your chai order has been received. Freshly pounded spices
                    are hitting the simmer now.
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <i
                    className="fa-solid fa-mug-hot text-4xl text-[#2C1A12]/25 mb-4"
                    aria-hidden="true"
                  />
                  <p className="font-serif text-xl text-[#2C1A12]">
                    Your cup is empty
                  </p>
                  <p className="text-sm text-[#4A3022] mt-1">
                    Explore our chai collection and add a blend to begin.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#2C1A12]/12">
                  {cart.map(({ item, quantity }) => (
                    <li key={item.id} className="py-4 flex items-center justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-lg text-[#2C1A12]">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#4A3022]">
                          &#8377;{item.priceInr} &bull; {item.serving}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center border border-[#2C1A12]/20">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="p-1.5 text-[#2C1A12] hover:bg-[#2C1A12]/5 cursor-pointer"
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-sm font-medium text-[#2C1A12]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            className="p-1.5 text-[#2C1A12] hover:bg-[#2C1A12]/5 cursor-pointer"
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          className="p-1.5 text-[#4A3022] hover:text-[#B85335] transition-colors cursor-pointer"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && !orderPlaced && (
              <div className="p-6 border-t border-[#2C1A12]/12 bg-[#F2E8D8]/60 space-y-4">
                <div className="flex items-center justify-between text-base">
                  <span className="text-[#4A3022]">Total</span>
                  <span className="font-serif text-2xl font-semibold text-[#2C1A12]">
                    &#8377;{subtotal}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full py-3.5 bg-[#2C1A12] text-[#FBF6EE] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#B85335] transition-colors cursor-pointer"
                >
                  Place Chai Order
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
