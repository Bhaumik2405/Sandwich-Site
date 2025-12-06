import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "./ui/sheet";
import { Menu, ShoppingCart, User, X } from "lucide-react";

interface NavbarProps {
  cartItemCount: number;
  onCartClick: () => void;
  onLoginClick: () => void;
  onUserDashboardClick: () => void;
  onAdminClick: () => void;
  isLoggedIn: boolean;
}

export function Navbar({
  cartItemCount,
  onCartClick,
  onLoginClick,
  onUserDashboardClick,
  onAdminClick,
  isLoggedIn,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { label: "Menu", href: "#menu" },
    { label: "About", href: "#about" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, type: "spring" }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#7CB342]/10 shadow-sm"
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7CB342] to-[#689F38] flex items-center justify-center text-white">
                🥪
              </div>
              <span className="text-xl text-[#2D2D2D]">
                Damdaar <span className="text-[#7CB342]">Sandwich</span>
              </span>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-[#2D2D2D] hover:text-[#7CB342] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* Admin Button - Desktop */}
              {isLoggedIn && (
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={onAdminClick}
                className="bg-black hover:bg-gray-900 text-white rounded-full px-5"
              >
                Admin
              </Button>
            </motion.div>

             )}
              {/* Cart Button */}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onCartClick}
                  className="relative rounded-full hover:bg-[#7CB342]/10"
                >
                  <ShoppingCart className="w-5 h-5" />
                  {cartItemCount > 0 && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1"
                    >
                      <Badge className="w-5 h-5 flex items-center justify-center p-0 bg-[#E53935] text-white text-xs">
                        {cartItemCount}
                      </Badge>
                    </motion.div>
                  )}
                </Button>
              </motion.div>

              {/* User Button */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden md:block"
              >
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={isLoggedIn ? onUserDashboardClick : onLoginClick}
                  className="rounded-full hover:bg-[#7CB342]/10"
                >
                  <User className="w-5 h-5" />
                </Button>
              </motion.div>

              {/* Order Now Button - Desktop */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden md:block"
              >
                <Button
                  className="bg-[#7CB342] hover:bg-[#689F38] text-white rounded-full px-6"
                  onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Order Now
                </Button>
              </motion.div>

              {/* Mobile Menu Button */}
              <motion.div whileTap={{ scale: 0.95 }} className="md:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMobileMenuOpen(true)}
                  className="rounded-full"
                >
                  <Menu className="w-5 h-5" />
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Sheet */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md">
          <SheetHeader className="border-b border-[#7CB342]/10 pb-4">
            <SheetTitle className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7CB342] to-[#689F38] flex items-center justify-center text-white">
                🥪
              </div>
              <span>
                Fresh <span className="text-[#7CB342]">Stacks</span>
              </span>
            </SheetTitle>
          </SheetHeader>

          <div className="py-6 space-y-6">
            {/* Menu Items */}
            <div className="space-y-3">
              {menuItems.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl text-[#2D2D2D] hover:bg-[#7CB342]/10 hover:text-[#7CB342] transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}
            </div>

            {/* User Actions */}
            <div className="space-y-3 pt-4 border-t border-[#7CB342]/10">
            {isLoggedIn && (
              <Button
                variant="outline"
                className="w-full justify-start border-2 border-[#2D2D2D]/20 hover:bg-[#2D2D2D]/10 rounded-xl"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onAdminClick();
                }}
              >
                Admin Dashboard
              </Button>
            )}

              <Button
                variant="outline"
                className="w-full justify-start border-2 border-[#7CB342]/20 hover:bg-[#7CB342]/10 rounded-xl"
                onClick={() => {
                  setMobileMenuOpen(false);
                  isLoggedIn ? onUserDashboardClick() : onLoginClick();
                }}
              >
                <User className="w-5 h-5 mr-3" />
                {isLoggedIn ? "My Account" : "Sign In"}
              </Button>

              <Button
                className="w-full bg-[#7CB342] hover:bg-[#689F38] text-white rounded-xl"
                onClick={() => {
                  setMobileMenuOpen(false);
                  document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Order Now
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Spacer to prevent content from going under navbar */}
      <div className="h-16" />
    </>
  );
}
