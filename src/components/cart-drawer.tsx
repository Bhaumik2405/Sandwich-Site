import { motion, AnimatePresence } from "motion/react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "./ui/sheet";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import { Minus, Plus, Trash2, ShoppingBag, X } from "lucide-react";
import { MenuItem } from "./menu-section";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface CartItem extends MenuItem {
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const deliveryFee = subtotal > 0 ? 2.99 : 0;
  const total = subtotal + tax + deliveryFee;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:max-w-lg p-0 flex flex-col">
        {/* Header */}
        <SheetHeader className="px-6 py-4 border-b border-[#7CB342]/10">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center gap-2 text-[#2D2D2D]">
              <ShoppingBag className="w-5 h-5 text-[#7CB342]" />
              Your Cart
              {items.length > 0 && (
                <Badge className="bg-[#7CB342] text-white ml-2">
                  {items.reduce((sum, item) => sum + item.quantity, 0)}
                </Badge>
              )}
            </SheetTitle>
          </div>
        </SheetHeader>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <AnimatePresence mode="popLayout">
            {items.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col items-center justify-center h-full text-center py-12"
              >
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-24 h-24 rounded-full bg-[#F5F1E8] flex items-center justify-center mb-4"
                >
                  <ShoppingBag className="w-12 h-12 text-[#7CB342]" />
                </motion.div>
                <h3 className="text-xl text-[#2D2D2D] mb-2">Your cart is empty</h3>
                <p className="text-[#6B6B6B] mb-6">
                  Add some delicious sandwiches to get started!
                </p>
                <Button
                  onClick={onClose}
                  className="bg-[#7CB342] hover:bg-[#689F38] text-white"
                >
                  Start Ordering
                </Button>
              </motion.div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="bg-[#F5F1E8] rounded-xl p-4"
                  >
                    <div className="flex gap-4">
                      {/* Item Image */}
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Item Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="flex-1 min-w-0">
                            <h4 className="text-[#2D2D2D] truncate">{item.name}</h4>
                            <p className="text-sm text-[#6B6B6B]">
                              ₹{item.price.toFixed(2)} each
                            </p>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => onRemoveItem(item.id)}
                            className="text-[#E53935] hover:bg-[#E53935]/10 p-1 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </motion.button>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 bg-white rounded-lg p-1">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() =>
                                onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))
                              }
                              className="w-7 h-7 flex items-center justify-center text-[#7CB342] hover:bg-[#7CB342]/10 rounded-md transition-colors"
                            >
                              <Minus className="w-4 h-4" />
                            </motion.button>
                            <motion.span
                              key={item.quantity}
                              initial={{ scale: 1.2 }}
                              animate={{ scale: 1 }}
                              className="w-8 text-center text-[#2D2D2D]"
                            >
                              {item.quantity}
                            </motion.span>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="w-7 h-7 flex items-center justify-center text-[#7CB342] hover:bg-[#7CB342]/10 rounded-md transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </motion.button>
                          </div>

                          {/* Item Total */}
                          <motion.div
                            key={item.quantity}
                            initial={{ scale: 1.2 }}
                            animate={{ scale: 1 }}
                            className="text-[#7CB342]"
                          >
                            ₹{(item.price * item.quantity).toFixed(2)}
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer with Price Summary */}
        {items.length > 0 && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className="border-t border-[#7CB342]/10 px-6 py-4 bg-white space-y-4"
          >
            {/* Price Breakdown */}
            <div className="space-y-2">
              <div className="flex justify-between text-[#6B6B6B]">
                <span>Subtotal</span>
                <motion.span
                  key={subtotal}
                  initial={{ scale: 1.1, color: "#7CB342" }}
                  animate={{ scale: 1, color: "#6B6B6B" }}
                >
                  ₹{subtotal.toFixed(2)}
                </motion.span>
              </div>
              <div className="flex justify-between text-[#6B6B6B]">
                <span>Tax (8%)</span>
                <motion.span
                  key={tax}
                  initial={{ scale: 1.1, color: "#7CB342" }}
                  animate={{ scale: 1, color: "#6B6B6B" }}
                >
                  ₹{tax.toFixed(2)}
                </motion.span>
              </div>
              <div className="flex justify-between text-[#6B6B6B]">
                <span>Delivery Fee</span>
                <motion.span
                  key={deliveryFee}
                  initial={{ scale: 1.1, color: "#7CB342" }}
                  animate={{ scale: 1, color: "#6B6B6B" }}
                >
                  ₹{deliveryFee.toFixed(2)}
                </motion.span>
              </div>
              <Separator />
              <div className="flex justify-between text-[#2D2D2D]">
                <span>Total</span>
                <motion.span
                  key={total}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  className="text-xl text-[#7CB342]"
                >
                  ₹{total.toFixed(2)}
                </motion.span>
              </div>
            </div>

            {/* Checkout Button */}
            <Button
              onClick={onCheckout}
              className="w-full bg-[#7CB342] hover:bg-[#689F38] text-white py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Proceed to Checkout
            </Button>
          </motion.div>
        )}
      </SheetContent>
    </Sheet>
  );
}
