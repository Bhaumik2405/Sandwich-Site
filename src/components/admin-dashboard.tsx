import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  DollarSign,
  Package,
  Truck,
  TrendingUp,
  Users,
  ShoppingBag,
  Plus,
  Edit,
  Trash2,
  ArrowLeft,
} from "lucide-react";

interface AdminDashboardProps {
  onBack: () => void;
}

const salesData = [
  { name: "Mon", sales: 1200, orders: 45 },
  { name: "Tue", sales: 1800, orders: 62 },
  { name: "Wed", sales: 1500, orders: 53 },
  { name: "Thu", sales: 2200, orders: 78 },
  { name: "Fri", sales: 2800, orders: 95 },
  { name: "Sat", sales: 3200, orders: 110 },
  { name: "Sun", sales: 2900, orders: 98 },
];

interface AdminOrder {
  id: string;
  customer: string;
  items: number;
  total: number;
  status: "pending" | "preparing" | "ready" | "delivered";
  time: string;
}

const adminOrders: AdminOrder[] = [
  {
    id: "ORD-2024-145",
    customer: "John Doe",
    items: 3,
    total: 347,
    status: "preparing",
    time: "10 mins ago",
  },
  {
    id: "ORD-2024-144",
    customer: "Sarah Smith",
    items: 2,
    total: 238,
    status: "ready",
    time: "15 mins ago",
  },
  {
    id: "ORD-2024-143",
    customer: "Mike Johnson",
    items: 1,
    total: 129,
    status: "delivered",
    time: "1 hour ago",
  },
  {
    id: "ORD-2024-142",
    customer: "Emma Wilson",
    items: 4,
    total: 456,
    status: "pending",
    time: "5 mins ago",
  },
];

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  isActive: boolean;
}

const products: Product[] = [
  {
    id: "1",
    name: "Classic Grilled Chicken",
    price: 129,
    stock: 45,
    category: "Non-Veg",
    isActive: true,
  },
  {
    id: "2",
    name: "Supreme Veggie Delight",
    price: 109,
    stock: 32,
    category: "Veg",
    isActive: true,
  },
  {
    id: "3",
    name: "Triple Decker Club",
    price: 149,
    stock: 28,
    category: "Non-Veg",
    isActive: true,
  },
  {
    id: "4",
    name: "Italian Grilled Panini",
    price: 119,
    stock: 15,
    category: "Veg",
    isActive: false,
  },
];

function AnimatedCounter({ value, prefix = "" }: { value: number; prefix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {prefix}
      {count.toLocaleString()}
    </span>
  );
}

export function AdminDashboard({ onBack }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const getStatusColor = (status: AdminOrder["status"]) => {
    switch (status) {
      case "delivered":
        return "bg-[#7CB342] text-white";
      case "ready":
        return "bg-[#FFC107] text-[#2D2D2D]";
      case "preparing":
        return "bg-[#FF9800] text-white";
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
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
              className="rounded-full hover:bg-[#7CB342]/10"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl text-[#2D2D2D]">Admin Dashboard</h1>
              <p className="text-[#6B6B6B]">Manage your sandwich shop</p>
            </div>
          </div>
          <Badge className="bg-[#7CB342] text-white px-4 py-2">
            <Users className="w-4 h-4 mr-2" />
            Admin
          </Badge>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6 bg-[#F5F1E8] p-1 rounded-xl">
            <TabsTrigger
              value="overview"
              className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#7CB342] data-[state=active]:shadow-md"
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="orders"
              className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#7CB342] data-[state=active]:shadow-md"
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Orders
            </TabsTrigger>
            <TabsTrigger
              value="products"
              className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#7CB342] data-[state=active]:shadow-md"
            >
              <Package className="w-4 h-4 mr-2" />
              Products
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* KPI Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="p-6 border-2 border-[#7CB342]/20">
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-12 h-12 rounded-full bg-[#7CB342]/10 flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-[#7CB342]" />
                    </div>
                    <Badge className="bg-[#7CB342]/10 text-[#7CB342]">+12%</Badge>
                  </div>
                  <div className="text-3xl text-[#2D2D2D] mb-1">
                    <AnimatedCounter value={15840} prefix="$" />
                  </div>
                  <div className="text-sm text-[#6B6B6B]">Total Revenue</div>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="p-6 border-2 border-[#7CB342]/20">
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-12 h-12 rounded-full bg-[#FFC107]/10 flex items-center justify-center">
                      <ShoppingBag className="w-6 h-6 text-[#FFC107]" />
                    </div>
                    <Badge className="bg-[#FFC107]/10 text-[#FFC107]">+8%</Badge>
                  </div>
                  <div className="text-3xl text-[#2D2D2D] mb-1">
                    <AnimatedCounter value={541} />
                  </div>
                  <div className="text-sm text-[#6B6B6B]">Total Orders</div>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="p-6 border-2 border-[#7CB342]/20">
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-12 h-12 rounded-full bg-[#E53935]/10 flex items-center justify-center">
                      <Truck className="w-6 h-6 text-[#E53935]" />
                    </div>
                    <Badge className="bg-[#E53935]/10 text-[#E53935]">Live</Badge>
                  </div>
                  <div className="text-3xl text-[#2D2D2D] mb-1">
                    <AnimatedCounter value={12} />
                  </div>
                  <div className="text-sm text-[#6B6B6B]">Active Deliveries</div>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="p-6 border-2 border-[#7CB342]/20">
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-12 h-12 rounded-full bg-[#8D6E63]/10 flex items-center justify-center">
                      <Users className="w-6 h-6 text-[#8D6E63]" />
                    </div>
                    <Badge className="bg-[#8D6E63]/10 text-[#8D6E63]">+25%</Badge>
                  </div>
                  <div className="text-3xl text-[#2D2D2D] mb-1">
                    <AnimatedCounter value={1248} />
                  </div>
                  <div className="text-sm text-[#6B6B6B]">Total Customers</div>
                </Card>
              </motion.div>
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Sales Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Card className="p-6 border-2 border-[#7CB342]/20">
                  <h3 className="text-xl text-[#2D2D2D] mb-4">Weekly Sales</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F5F1E8" />
                      <XAxis dataKey="name" stroke="#6B6B6B" />
                      <YAxis stroke="#6B6B6B" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#FFFEF9",
                          border: "2px solid #7CB342",
                          borderRadius: "12px",
                        }}
                      />
                      <Bar dataKey="sales" fill="#7CB342" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>
              </motion.div>

              {/* Orders Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Card className="p-6 border-2 border-[#7CB342]/20">
                  <h3 className="text-xl text-[#2D2D2D] mb-4">Order Trends</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F5F1E8" />
                      <XAxis dataKey="name" stroke="#6B6B6B" />
                      <YAxis stroke="#6B6B6B" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#FFFEF9",
                          border: "2px solid #FFC107",
                          borderRadius: "12px",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="orders"
                        stroke="#FFC107"
                        strokeWidth={3}
                        dot={{ fill: "#FFC107", r: 5 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Card>
              </motion.div>
            </div>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <Card className="border-2 border-[#7CB342]/20">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl text-[#2D2D2D]">Recent Orders</h3>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-[#7CB342] text-[#7CB342] hover:bg-[#7CB342] hover:text-white rounded-lg"
                  >
                    Refresh
                  </Button>
                </div>

                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Order ID</TableHead>
                        <TableHead>Customer</TableHead>
                        <TableHead>Items</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {adminOrders.map((order, index) => (
                        <motion.tr
                          key={order.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="border-b border-[#7CB342]/10"
                        >
                          <TableCell className="text-[#2D2D2D]">
                            {order.id}
                          </TableCell>
                          <TableCell className="text-[#2D2D2D]">
                            {order.customer}
                          </TableCell>
                          <TableCell className="text-[#6B6B6B]">
                            {order.items}
                          </TableCell>
                          <TableCell className="text-[#7CB342]">
                            ${order.total.toFixed(2)}
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(order.status)}>
                              {order.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-[#6B6B6B]">
                            {order.time}
                          </TableCell>
                          <TableCell>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-[#7CB342] hover:bg-[#7CB342]/10"
                            >
                              View
                            </Button>
                          </TableCell>
                        </motion.tr>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Products Tab */}
          <TabsContent value="products">
            <Card className="border-2 border-[#7CB342]/20">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl text-[#2D2D2D]">Product Management</h3>
                  <Button className="bg-[#7CB342] hover:bg-[#689F38] text-white rounded-lg">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Product
                  </Button>
                </div>

                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Product Name</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Stock</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {products.map((product, index) => (
                        <motion.tr
                          key={product.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="border-b border-[#7CB342]/10"
                        >
                          <TableCell className="text-[#2D2D2D]">
                            {product.name}
                          </TableCell>
                          <TableCell className="text-[#7CB342]">
                            ${product.price.toFixed(2)}
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={
                                product.stock > 30
                                  ? "bg-[#7CB342] text-white"
                                  : product.stock > 15
                                  ? "bg-[#FFC107] text-[#2D2D2D]"
                                  : "bg-[#E53935] text-white"
                              }
                            >
                              {product.stock} units
                            </Badge>
                          </TableCell>
                          <TableCell className="text-[#6B6B6B]">
                            {product.category}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Switch checked={product.isActive} />
                              <span className="text-sm text-[#6B6B6B]">
                                {product.isActive ? "Active" : "Inactive"}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-[#7CB342] hover:bg-[#7CB342]/10"
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-[#E53935] hover:bg-[#E53935]/10"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </motion.tr>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
