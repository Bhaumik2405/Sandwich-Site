import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Separator } from "./ui/separator";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  MapPin,
  Clock,
  CreditCard,
  Wallet,
  Smartphone,
  DollarSign,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import { CartItem } from "./cart-drawer";

interface CheckoutPageProps {
  items: CartItem[];
  onBack: () => void;
  onPlaceOrder: (orderDetails: OrderDetails) => void;
}

export interface OrderDetails {
  address: string;
  deliveryTime: string;
  paymentMethod: string;
}

const deliverySlots = [
  { id: "now", label: "ASAP (20-30 min)", time: "Now" },
  { id: "slot1", label: "12:00 PM - 12:30 PM", time: "12:00 PM" },
  { id: "slot2", label: "1:00 PM - 1:30 PM", time: "1:00 PM" },
  { id: "slot3", label: "2:00 PM - 2:30 PM", time: "2:00 PM" },
];

const paymentMethods = [
  { id: "card", label: "Credit/Debit Card", icon: CreditCard },
  { id: "upi", label: "UPI", icon: Smartphone },
  { id: "wallet", label: "Wallet", icon: Wallet },
  { id: "cod", label: "Cash on Delivery", icon: DollarSign },
];

export function CheckoutPage({ items, onBack, onPlaceOrder }: CheckoutPageProps) {
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("now");
  const [paymentMethod, setPaymentMethod] = useState("card");

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const deliveryFee = 2.99;
  const total = subtotal + tax + deliveryFee;

  const handlePlaceOrder = () => {
    onPlaceOrder({
      address,
      deliveryTime: deliverySlots.find((s) => s.id === deliveryTime)?.time || "ASAP",
      paymentMethod: paymentMethods.find((p) => p.id === paymentMethod)?.label || "Card",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFFEF9] to-[#F5F1E8] py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-8"
        >
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="rounded-full hover:bg-[#7CB342]/10"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl text-[#2D2D2D]">Checkout</h1>
            <p className="text-[#6B6B6B]">Complete your order</p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Delivery Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="p-6 border-2 border-[#7CB342]/20">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step >= 1 ? "bg-[#7CB342] text-white" : "bg-[#F5F1E8] text-[#6B6B6B]"
                    }`}
                  >
                    {step > 1 ? <CheckCircle2 className="w-5 h-5" /> : "1"}
                  </div>
                  <h2 className="text-xl text-[#2D2D2D]">Delivery Address</h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="address" className="flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4 text-[#7CB342]" />
                      Enter your address
                    </Label>
                    <Input
                      id="address"
                      placeholder="123 Main St, Apartment 4B"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="rounded-xl border-2 border-[#7CB342]/20 focus:border-[#7CB342]"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      placeholder="City"
                      className="rounded-xl border-2 border-[#7CB342]/20 focus:border-[#7CB342]"
                    />
                    <Input
                      placeholder="ZIP Code"
                      className="rounded-xl border-2 border-[#7CB342]/20 focus:border-[#7CB342]"
                    />
                  </div>

                  <Button
                    onClick={() => setStep(2)}
                    disabled={!address}
                    className="w-full bg-[#7CB342] hover:bg-[#689F38] text-white rounded-xl"
                  >
                    Continue to Delivery Time
                  </Button>
                </div>
              </Card>
            </motion.div>

            {/* Step 2: Delivery Time */}
            {step >= 2 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="p-6 border-2 border-[#7CB342]/20">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step >= 2 ? "bg-[#7CB342] text-white" : "bg-[#F5F1E8] text-[#6B6B6B]"
                      }`}
                    >
                      {step > 2 ? <CheckCircle2 className="w-5 h-5" /> : "2"}
                    </div>
                    <h2 className="text-xl text-[#2D2D2D]">Delivery Time</h2>
                  </div>

                  <RadioGroup value={deliveryTime} onValueChange={setDeliveryTime}>
                    <div className="space-y-3">
                      {deliverySlots.map((slot) => (
                        <motion.div
                          key={slot.id}
                          whileHover={{ scale: 1.02 }}
                          className={`flex items-center space-x-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                            deliveryTime === slot.id
                              ? "border-[#7CB342] bg-[#7CB342]/5"
                              : "border-[#7CB342]/20 hover:border-[#7CB342]/40"
                          }`}
                        >
                          <RadioGroupItem value={slot.id} id={slot.id} />
                          <Label
                            htmlFor={slot.id}
                            className="flex items-center gap-2 cursor-pointer flex-1"
                          >
                            <Clock className="w-4 h-4 text-[#7CB342]" />
                            <span className="text-[#2D2D2D]">{slot.label}</span>
                            {slot.id === "now" && (
                              <Badge className="bg-[#FFC107] text-[#2D2D2D]">Fastest</Badge>
                            )}
                          </Label>
                        </motion.div>
                      ))}
                    </div>
                  </RadioGroup>

                  <Button
                    onClick={() => setStep(3)}
                    className="w-full mt-4 bg-[#7CB342] hover:bg-[#689F38] text-white rounded-xl"
                  >
                    Continue to Payment
                  </Button>
                </Card>
              </motion.div>
            )}

            {/* Step 3: Payment Method */}
            {step >= 3 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="p-6 border-2 border-[#7CB342]/20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-[#7CB342] text-white flex items-center justify-center">
                      3
                    </div>
                    <h2 className="text-xl text-[#2D2D2D]">Payment Method</h2>
                  </div>

                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="space-y-3">
                      {paymentMethods.map((method) => {
                        const Icon = method.icon;
                        return (
                          <motion.div
                            key={method.id}
                            whileHover={{ scale: 1.02 }}
                            className={`flex items-center space-x-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                              paymentMethod === method.id
                                ? "border-[#7CB342] bg-[#7CB342]/5"
                                : "border-[#7CB342]/20 hover:border-[#7CB342]/40"
                            }`}
                          >
                            <RadioGroupItem value={method.id} id={method.id} />
                            <Label
                              htmlFor={method.id}
                              className="flex items-center gap-3 cursor-pointer flex-1"
                            >
                              <Icon className="w-5 h-5 text-[#7CB342]" />
                              <span className="text-[#2D2D2D]">{method.label}</span>
                            </Label>
                          </motion.div>
                        );
                      })}
                    </div>
                  </RadioGroup>
                </Card>
              </motion.div>
            )}
          </div>

          {/* Right Column - Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <Card className="p-6 sticky top-8 border-2 border-[#7CB342]/20">
              <h2 className="text-xl text-[#2D2D2D] mb-4">Order Summary</h2>

              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-[#6B6B6B]">
                      {item.quantity}x {item.name}
                    </span>
                    <span className="text-[#2D2D2D]">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-[#6B6B6B]">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#6B6B6B]">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#6B6B6B]">
                  <span>Delivery Fee</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="flex justify-between text-lg mb-6">
                <span className="text-[#2D2D2D]">Total</span>
                <span className="text-[#7CB342]">${total.toFixed(2)}</span>
              </div>

              {step === 3 && (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                >
                  <Button
                    onClick={handlePlaceOrder}
                    className="w-full bg-[#7CB342] hover:bg-[#689F38] text-white py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Place Order ${total.toFixed(2)}
                  </Button>
                </motion.div>
              )}
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
