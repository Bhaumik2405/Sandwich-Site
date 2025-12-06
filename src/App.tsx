import { useState } from "react";
import { Toaster, toast } from "sonner@2.0.3";
import { Navbar } from "./components/navbar";
import { HeroSection } from "./components/hero-section";
import { MenuSection, MenuItem } from "./components/menu-section";
import { CartDrawer, CartItem } from "./components/cart-drawer";
import { CheckoutPage, OrderDetails } from "./components/checkout-page";
import { OrderTrackingPage } from "./components/order-tracking-page";
import { AuthPage } from "./components/auth-page";
import { UserDashboard } from "./components/user-dashboard";
import { AdminDashboard } from "./components/admin-dashboard";
import { ReviewsSection } from "./components/reviews-section";
import { ContactSection } from "./components/contact-section";
import { Footer } from "./components/footer";

type AppView =
  | "home"
  | "checkout"
  | "order-tracking"
  | "user-dashboard"
  | "admin-dashboard";

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>("home");
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [currentOrderId, setCurrentOrderId] = useState("");
  const [currentOrderDetails, setCurrentOrderDetails] = useState<OrderDetails | null>(
    null
  );

  // Cart Functions
  const handleAddToCart = (item: MenuItem) => {
    setCartItems((prev) => {
      const existingItem = prev.find((i) => i.id === item.id);
      if (existingItem) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    toast.success(`${item.name} added to cart!`, {
      duration: 2000,
      position: "bottom-center",
    });
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    toast.info("Item removed from cart", {
      duration: 2000,
      position: "bottom-center",
    });
  };

  // Checkout & Order Functions
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }
    if (!isLoggedIn) {
      setAuthOpen(true);
      toast.info("Please sign in to continue");
      return;
    }
    setCartOpen(false);
    setCurrentView("checkout");
  };

  const handlePlaceOrder = (orderDetails: OrderDetails) => {
    const orderId = `ORD-${new Date().getFullYear()}-${Math.floor(
      Math.random() * 1000
    )
      .toString()
      .padStart(3, "0")}`;
    setCurrentOrderId(orderId);
    setCurrentOrderDetails(orderDetails);
    setCurrentView("order-tracking");
    toast.success("Order placed successfully!", {
      duration: 3000,
      position: "bottom-center",
    });
    // Clear cart after order
    setCartItems([]);
  };

  // Auth Functions
  const handleLogin = (email: string, password: string) => {
    // Mock login
    setIsLoggedIn(true);
    setAuthOpen(false);
    toast.success("Welcome back!", {
      duration: 2000,
      position: "bottom-center",
    });
  };

  const handleSignup = (
    name: string,
    email: string,
    phone: string,
    password: string
  ) => {
    // Mock signup
    setIsLoggedIn(true);
    setAuthOpen(false);
    toast.success("Account created successfully!", {
      duration: 2000,
      position: "bottom-center",
    });
  };

  // Navigation Functions
  const handleBackToHome = () => {
    setCurrentView("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOrderNowClick = () => {
    const menuElement = document.getElementById("menu");
    if (menuElement) {
      menuElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleExploreMenuClick = () => {
    const menuElement = document.getElementById("menu");
    if (menuElement) {
      menuElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleTrackOrder = (orderId: string) => {
    setCurrentOrderId(orderId);
    setCurrentView("order-tracking");
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FFFEF9]">
      <Toaster richColors />

      {/* Conditional Rendering Based on View */}
      {currentView === "home" && (
        <>
          <Navbar
            cartItemCount={cartItemCount}
            onCartClick={() => setCartOpen(true)}
            onLoginClick={() => setAuthOpen(true)}
            onUserDashboardClick={() => setCurrentView("user-dashboard")}
            onAdminClick={() => setCurrentView("admin-dashboard")}
            isLoggedIn={isLoggedIn}
          />

          <HeroSection
            onOrderNowClick={handleOrderNowClick}
            onExploreMenuClick={handleExploreMenuClick}
          />

          <MenuSection onAddToCart={handleAddToCart} />

          <section id="reviews">
            <ReviewsSection />
          </section>

          <section id="contact">
            <ContactSection />
          </section>

          <Footer />
        </>
      )}

      {currentView === "checkout" && (
        <CheckoutPage
          items={cartItems}
          onBack={handleBackToHome}
          onPlaceOrder={handlePlaceOrder}
        />
      )}

      {currentView === "order-tracking" && currentOrderDetails && (
        <OrderTrackingPage
          orderId={currentOrderId}
          items={cartItems}
          orderDetails={currentOrderDetails}
          onBack={handleBackToHome}
        />
      )}

      {currentView === "user-dashboard" && (
        <UserDashboard onBack={handleBackToHome} onTrackOrder={handleTrackOrder} />
      )}

      {currentView === "admin-dashboard" && (
        <AdminDashboard onBack={handleBackToHome} />
      )}

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      {/* Auth Modal */}
      <AuthPage
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onLogin={handleLogin}
        onSignup={handleSignup}
      />
    </div>
  );
}
