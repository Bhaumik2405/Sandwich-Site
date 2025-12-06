import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Separator } from "./ui/separator";
import {
  User,
  Package,
  MapPin,
  Heart,
  Gift,
  Settings,
  ArrowLeft,
  Clock,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";

interface UserDashboardProps {
  onBack: () => void;
  onTrackOrder: (orderId: string) => void;
}

interface Order {
  id: string;
  date: string;
  items: string[];
  total: number;
  status: "delivered" | "in-progress" | "pending";
}

const mockOrders: Order[] = [
  {
    id: "ORD-2024-001",
    date: "Dec 5, 2024 - 2:30 PM",
    items: ["Classic Grilled Chicken", "Supreme Veggie Delight"],
    total: 238,
    status: "delivered",
  },
  {
    id: "ORD-2024-002",
    date: "Dec 3, 2024 - 12:15 PM",
    items: ["Triple Decker Club", "Italian Grilled Panini"],
    total: 268,
    status: "delivered",
  },
  {
    id: "ORD-2024-003",
    date: "Nov 30, 2024 - 7:45 PM",
    items: ["Breakfast All Day"],
    total: 99,
    status: "delivered",
  },
];

const addresses = [
  {
    id: "1",
    label: "Home",
    address: "Rambaug Lane 4, Apt 4B, Kalyan, KYN 421301",
    isDefault: true,
  },
  {
    id: "2",
    label: "Work",
    address: "456 Business Ave, Floor 12, Thane, T 400601",
    isDefault: false,
  },
];

const favoriteItems = [
  {
    id: "1",
    name: "Classic Grilled Chicken",
    price: 129,
    image: "https://images.unsplash.com/photo-1703219342329-fce8488cf443?w=300&h=300&fit=crop",
  },
  {
    id: "2",
    name: "Supreme Veggie Delight",
    price: 109,
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&h=300&fit=crop",
  },
  {
    id: "3",
    name: "Triple Decker Club",
    price: 149,
    image: "https://images.unsplash.com/photo-1665233272941-ae681d11fc06?w=300&h=300&fit=crop",
  },
];

export function UserDashboard({ onBack, onTrackOrder }: UserDashboardProps) {
  const [activeTab, setActiveTab] = useState("orders");

  const getStatusIcon = (status: Order["status"]) => {
    switch (status) {
      case "delivered":
        return <CheckCircle2 className="w-4 h-4" />;
      case "in-progress":
        return <Clock className="w-4 h-4" />;
      default:
        return <RefreshCw className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "delivered":
        return "bg-[#7CB342] text-white";
      case "in-progress":
        return "bg-[#FFC107] text-[#2D2D2D]";
      default:
        return "bg-[#6B6B6B] text-white";
    }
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
            <h1 className="text-3xl text-[#2D2D2D]">My Account</h1>
            <p className="text-[#6B6B6B]">Manage your orders and preferences</p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Left Sidebar - Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <Card className="p-6 text-center border-2 border-[#7CB342]/20">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="inline-block mb-4"
              >
                <Avatar className="w-24 h-24 mx-auto border-4 border-[#7CB342]">
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" />
                  <AvatarFallback className="bg-[#7CB342] text-white text-2xl">
                    JD
                  </AvatarFallback>
                </Avatar>
              </motion.div>

              <h3 className="text-xl text-[#2D2D2D] mb-1">John Doe</h3>
              <p className="text-sm text-[#6B6B6B] mb-4">john@example.com</p>

              <div className="space-y-3">
                <div className="bg-[#F5F1E8] rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Gift className="w-4 h-4 text-[#FFC107]" />
                      <span className="text-sm text-[#2D2D2D]">Loyalty Points</span>
                    </div>
                    <Badge className="bg-[#FFC107] text-[#2D2D2D]">450</Badge>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full border-2 border-[#7CB342] text-[#7CB342] hover:bg-[#7CB342] hover:text-white rounded-xl"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </div>
            </Card>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 space-y-3"
            >
              <Card className="p-4 border-2 border-[#7CB342]/20">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl text-[#7CB342]">
                      {mockOrders.length}
                    </div>
                    <div className="text-sm text-[#6B6B6B]">Total Orders</div>
                  </div>
                  <Package className="w-8 h-8 text-[#7CB342]/30" />
                </div>
              </Card>

              <Card className="p-4 border-2 border-[#7CB342]/20">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl text-[#7CB342]">
                      {favoriteItems.length}
                    </div>
                    <div className="text-sm text-[#6B6B6B]">Favorites</div>
                  </div>
                  <Heart className="w-8 h-8 text-[#E53935]/30" />
                </div>
              </Card>
            </motion.div>
          </motion.div>

          {/* Right Content - Tabs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-3"
          >
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6 bg-[#F5F1E8] p-1 rounded-xl">
                <TabsTrigger
                  value="orders"
                  className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#7CB342] data-[state=active]:shadow-md"
                >
                  <Package className="w-4 h-4 mr-2" />
                  Orders
                </TabsTrigger>
                <TabsTrigger
                  value="addresses"
                  className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#7CB342] data-[state=active]:shadow-md"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  Addresses
                </TabsTrigger>
                <TabsTrigger
                  value="favorites"
                  className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#7CB342] data-[state=active]:shadow-md"
                >
                  <Heart className="w-4 h-4 mr-2" />
                  Favorites
                </TabsTrigger>
              </TabsList>

              {/* Orders Tab */}
              <TabsContent value="orders" className="space-y-4">
                {mockOrders.map((order, index) => (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="p-6 border-2 border-[#7CB342]/20 hover:shadow-lg transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-[#2D2D2D]">{order.id}</h3>
                            <Badge className={getStatusColor(order.status)}>
                              {getStatusIcon(order.status)}
                              <span className="ml-1 capitalize">{order.status}</span>
                            </Badge>
                          </div>
                          <p className="text-sm text-[#6B6B6B]">{order.date}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-xl text-[#7CB342]">
                            ₹{order.total.toFixed(2)}
                          </div>
                        </div>
                      </div>

                      <Separator className="my-4" />

                      <div className="space-y-2 mb-4">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="text-sm text-[#6B6B6B]">
                            • {item}
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-3">
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 border-[#7CB342] text-[#7CB342] hover:bg-[#7CB342] hover:text-white rounded-xl"
                          onClick={() => onTrackOrder(order.id)}
                        >
                          View Details
                        </Button>
                        <Button
                          size="sm"
                          className="flex-1 bg-[#7CB342] hover:bg-[#689F38] text-white rounded-xl"
                        >
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Reorder
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </TabsContent>

              {/* Addresses Tab */}
              <TabsContent value="addresses" className="space-y-4">
                {addresses.map((address, index) => (
                  <motion.div
                    key={address.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="p-6 border-2 border-[#7CB342]/20">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-5 h-5 text-[#7CB342]" />
                          <h3 className="text-[#2D2D2D]">{address.label}</h3>
                        </div>
                        {address.isDefault && (
                          <Badge className="bg-[#7CB342] text-white">Default</Badge>
                        )}
                      </div>
                      <p className="text-[#6B6B6B] mb-4 pl-7">{address.address}</p>
                      <div className="flex gap-3 pl-7">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-[#7CB342] text-[#7CB342] hover:bg-[#7CB342] hover:text-white rounded-lg"
                        >
                          Edit
                        </Button>
                        {!address.isDefault && (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-[#E53935] hover:bg-[#E53935]/10"
                          >
                            Delete
                          </Button>
                        )}
                      </div>
                    </Card>
                  </motion.div>
                ))}
                <Button className="w-full bg-[#7CB342] hover:bg-[#689F38] text-white rounded-xl">
                  <MapPin className="w-4 h-4 mr-2" />
                  Add New Address
                </Button>
              </TabsContent>

              {/* Favorites Tab */}
              <TabsContent value="favorites">
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {favoriteItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="overflow-hidden border-2 border-[#7CB342]/20 hover:shadow-lg transition-shadow">
                        <div className="relative h-40">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                          <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:scale-110 transition-transform">
                            <Heart className="w-4 h-4 text-[#E53935] fill-[#E53935]" />
                          </button>
                        </div>
                        <div className="p-4">
                          <h3 className="text-[#2D2D2D] mb-2">{item.name}</h3>
                          <div className="flex items-center justify-between">
                            <span className="text-xl text-[#7CB342]">
                              ₹{item.price.toFixed(2)}
                            </span>
                            <Button
                              size="sm"
                              className="bg-[#7CB342] hover:bg-[#689F38] text-white rounded-lg"
                            >
                              Add to Cart
                            </Button>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
