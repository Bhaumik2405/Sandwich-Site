import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { Separator } from "./ui/separator";
import { User, Mail, Lock, Phone, ArrowRight, X } from "lucide-react";
import { Dialog, DialogContent } from "./ui/dialog";

interface AuthPageProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (email: string, password: string) => void;
  onSignup: (name: string, email: string, phone: string, password: string) => void;
}

export function AuthPage({ isOpen, onClose, onLogin, onSignup }: AuthPageProps) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "login") {
      onLogin(email, password);
    } else {
      onSignup(name, email, phone, password);
    }
  };

  const resetForm = () => {
    setEmail("");
    setPassword("");
    setName("");
    setPhone("");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md p-0 overflow-hidden border-2 border-[#7CB342]/20">
        <div className="relative">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 hover:bg-white transition-colors"
          >
            <X className="w-4 h-4 text-[#2D2D2D]" />
          </button>

          {/* Header with Background */}
          <div className="bg-gradient-to-br from-[#7CB342] to-[#689F38] p-8 text-white relative overflow-hidden">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full"
            />
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                rotate: [0, -90, 0],
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full"
            />
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative z-10"
            >
              <h2 className="text-3xl mb-2">
                {mode === "login" ? "Welcome Back!" : "Join Us Today"}
              </h2>
              <p className="text-white/90">
                {mode === "login"
                  ? "Sign in to continue your sandwich journey"
                  : "Create an account and start ordering"}
              </p>
            </motion.div>
          </div>

          {/* Form Content */}
          <div className="p-8">
            {/* Toggle Tabs */}
            <div className="flex gap-2 mb-6 bg-[#F5F1E8] p-1 rounded-xl">
              <button
                onClick={() => {
                  setMode("login");
                  resetForm();
                }}
                className={`flex-1 py-2 px-4 rounded-lg transition-all duration-300 ${
                  mode === "login"
                    ? "bg-white text-[#7CB342] shadow-md"
                    : "text-[#6B6B6B] hover:text-[#2D2D2D]"
                }`}
              >
                Login
              </button>
              <button
                onClick={() => {
                  setMode("signup");
                  resetForm();
                }}
                className={`flex-1 py-2 px-4 rounded-lg transition-all duration-300 ${
                  mode === "signup"
                    ? "bg-white text-[#7CB342] shadow-md"
                    : "text-[#6B6B6B] hover:text-[#2D2D2D]"
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Form */}
            <AnimatePresence mode="wait">
              <motion.form
                key={mode}
                initial={{ opacity: 0, x: mode === "login" ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: mode === "login" ? 20 : -20 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                {mode === "signup" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <Label htmlFor="name" className="flex items-center gap-2 mb-2">
                      <User className="w-4 h-4 text-[#7CB342]" />
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="rounded-xl border-2 border-[#7CB342]/20 focus:border-[#7CB342]"
                    />
                  </motion.div>
                )}

                <div>
                  <Label htmlFor="email" className="flex items-center gap-2 mb-2">
                    <Mail className="w-4 h-4 text-[#7CB342]" />
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="rounded-xl border-2 border-[#7CB342]/20 focus:border-[#7CB342]"
                  />
                </div>

                {mode === "signup" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <Label htmlFor="phone" className="flex items-center gap-2 mb-2">
                      <Phone className="w-4 h-4 text-[#7CB342]" />
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="rounded-xl border-2 border-[#7CB342]/20 focus:border-[#7CB342]"
                    />
                  </motion.div>
                )}

                <div>
                  <Label htmlFor="password" className="flex items-center gap-2 mb-2">
                    <Lock className="w-4 h-4 text-[#7CB342]" />
                    Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="rounded-xl border-2 border-[#7CB342]/20 focus:border-[#7CB342]"
                  />
                </div>

                {mode === "login" && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      className="text-sm text-[#7CB342] hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full bg-[#7CB342] hover:bg-[#689F38] text-white py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  {mode === "login" ? "Sign In" : "Create Account"}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </motion.form>
            </AnimatePresence>

            {/* Social Login */}
            <div className="mt-6">
              <div className="relative">
                <Separator />
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-4 text-sm text-[#6B6B6B]">
                  Or continue with
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-6">
                <Button
                  type="button"
                  variant="outline"
                  className="border-2 border-[#7CB342]/20 hover:border-[#7CB342] hover:bg-[#7CB342]/5 rounded-xl"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="currentColor"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Google
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="border-2 border-[#7CB342]/20 hover:border-[#7CB342] hover:bg-[#7CB342]/5 rounded-xl"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Phone
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
