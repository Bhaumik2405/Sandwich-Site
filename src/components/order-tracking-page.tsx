import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import {
  CheckCircle2,
  Clock,
  ChefHat,
  Package,
  Truck,
  MapPin,
  Phone,
  ArrowLeft,
} from "lucide-react";
import { OrderDetails } from "./checkout-page";
import { CartItem } from "./cart-drawer";

interface OrderTrackingPageProps {
  orderId: string;
  items: CartItem[];
  orderDetails: OrderDetails;
  onBack: () => void;
}

interface OrderStatus {
  id: string;
  label: string;
  icon: React.ElementType;
  completed: boolean;
  active: boolean;
}

export function OrderTrackingPage({
  orderId,
  items,
  orderDetails,
  onBack,
}: OrderTrackingPageProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [eta, setEta] = useState(25);

  const statuses: OrderStatus[] = [
    {
      id: "placed",
      label: "Order Placed",
      icon: CheckCircle2,
      completed: currentStep >= 0,
      active: currentStep === 0,
    },
    {
      id: "preparing",
      label: "Preparing",
      icon: ChefHat,
      completed: currentStep >= 1,
      active: currentStep === 1,
    },
    {
      id: "ready",
      label: "Ready for Pickup",
      icon: Package,
      completed: currentStep >= 2,
      active: currentStep === 2,
    },
    {
      id: "delivery",
      label: "Out for Delivery",
      icon: Truck,
      completed: currentStep >= 3,
      active: currentStep === 3,
    },
    {
      id: "delivered",
      label: "Delivered",
      icon: MapPin,
      completed: currentStep >= 4,
      active: currentStep === 4,
    },
  ];

  // Simulate order progress
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < 4) {
          setEta((prevEta) => Math.max(0, prevEta - 5));
          return prev + 1;
        }
        return prev;
      });
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const deliveryFee = 2.99;
  const total = subtotal + tax + deliveryFee;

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
            <h1 className="text-3xl text-[#2D2D2D]">Track Your Order</h1>
            <p className="text-[#6B6B6B]">Order ID: {orderId}</p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Order Status */}
          <div className="lg:col-span-2 space-y-6">
            {/* ETA Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="p-6 bg-gradient-to-br from-[#7CB342] to-[#689F38] text-white border-0">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm opacity-90 mb-1">Estimated Delivery</div>
                    <motion.div
                      key={eta}
                      initial={{ scale: 1.2 }}
                      animate={{ scale: 1 }}
                      className="text-4xl"
                    >
                      {eta > 0 ? `${eta} mins` : "Delivered!"}
                    </motion.div>
                  </div>
                  <motion.div
                    animate={{
                      rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Truck className="w-16 h-16 opacity-80" />
                  </motion.div>
                </div>
              </Card>
            </motion.div>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-6 border-2 border-[#7CB342]/20">
                <h2 className="text-xl text-[#2D2D2D] mb-6">Order Status</h2>

                <div className="space-y-6">
                  {statuses.map((status, index) => {
                    const Icon = status.icon;
                    const isLast = index === statuses.length - 1;

                    return (
                      <div key={status.id} className="relative">
                        {/* Timeline Line */}
                        {!isLast && (
                          <div className="absolute left-6 top-12 w-0.5 h-12 bg-[#F5F1E8]">
                            {status.completed && (
                              <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: "100%" }}
                                transition={{ duration: 0.5 }}
                                className="w-full bg-[#7CB342]"
                              />
                            )}
                          </div>
                        )}

                        {/* Status Item */}
                        <div className="flex items-start gap-4">
                          {/* Icon Circle */}
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: index * 0.2 }}
                            className={`w-12 h-12 rounded-full flex items-center justify-center relative z-10 transition-all duration-500 ${
                              status.completed
                                ? "bg-[#7CB342] text-white shadow-lg"
                                : "bg-[#F5F1E8] text-[#6B6B6B]"
                            }`}
                          >
                            <Icon className="w-6 h-6" />
                            {status.active && (
                              <motion.div
                                animate={{
                                  scale: [1, 1.3, 1],
                                  opacity: [0.5, 0, 0.5],
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                                }}
                                className="absolute inset-0 rounded-full bg-[#7CB342]"
                              />
                            )}
                          </motion.div>

                          {/* Status Details */}
                          <div className="flex-1 pt-2">
                            <div className="flex items-center gap-3 mb-1">
                              <h3 className="text-[#2D2D2D]">{status.label}</h3>
                              {status.active && (
                                <Badge className="bg-[#FFC107] text-[#2D2D2D]">
                                  In Progress
                                </Badge>
                              )}
                              {status.completed && !status.active && (
                                <CheckCircle2 className="w-5 h-5 text-[#7CB342]" />
                              )}
                            </div>
                            <p className="text-sm text-[#6B6B6B]">
                              {status.completed
                                ? "Completed"
                                : status.active
                                ? "Processing..."
                                : "Pending"}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </motion.div>

            {/* Delivery Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="p-6 border-2 border-[#7CB342]/20">
                <h2 className="text-xl text-[#2D2D2D] mb-4">Delivery Information</h2>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#7CB342] mt-0.5" />
                    <div>
                      <div className="text-sm text-[#6B6B6B] mb-1">Delivery Address</div>
                      <div className="text-[#2D2D2D]">{orderDetails.address}</div>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#7CB342] mt-0.5" />
                    <div>
                      <div className="text-sm text-[#6B6B6B] mb-1">Delivery Time</div>
                      <div className="text-[#2D2D2D]">{orderDetails.deliveryTime}</div>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#7CB342] mt-0.5" />
                    <div>
                      <div className="text-sm text-[#6B6B6B] mb-1">Contact Delivery Partner</div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-2 border-[#7CB342] text-[#7CB342] hover:bg-[#7CB342] hover:text-white"
                      >
                        Call Now
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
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
                  <div key={item.id} className="flex gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-[#2D2D2D] truncate">{item.name}</div>
                      <div className="text-xs text-[#6B6B6B]">
                        Qty: {item.quantity} × ${item.price.toFixed(2)}
                      </div>
                      <div className="text-sm text-[#7CB342]">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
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

              <div className="flex justify-between text-lg mb-4">
                <span className="text-[#2D2D2D]">Total Paid</span>
                <span className="text-[#7CB342]">${total.toFixed(2)}</span>
              </div>

              <div className="text-sm text-[#6B6B6B] bg-[#F5F1E8] p-3 rounded-lg">
                <strong className="text-[#2D2D2D]">Payment Method:</strong>
                <br />
                {orderDetails.paymentMethod}
              </div>

              <Button
                variant="outline"
                className="w-full mt-4 border-2 border-[#7CB342] text-[#7CB342] hover:bg-[#7CB342] hover:text-white rounded-xl"
              >
                Need Help?
              </Button>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
