import { motion } from "motion/react";
import { Button } from "./ui/button";
import { ArrowRight, Clock, Star, Leaf } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function HeroSection({ onOrderNowClick, onExploreMenuClick }: { 
  onOrderNowClick: () => void;
  onExploreMenuClick: () => void;
}) {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-[#FFFEF9] via-[#F5F1E8] to-[#FFFEF9]">
      {/* Floating Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 opacity-20"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Leaf className="w-full h-full text-[#7CB342]" />
        </motion.div>
        
        <motion.div
          className="absolute top-40 right-20 w-16 h-16 opacity-20"
          animate={{
            y: [0, 20, 0],
            rotate: [0, -10, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Leaf className="w-full h-full text-[#7CB342]" />
        </motion.div>

        <motion.div
          className="absolute bottom-20 left-1/4 w-24 h-24 rounded-full bg-[#FFC107] opacity-10"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-[#7CB342]/20"
            >
              <span className="w-2 h-2 rounded-full bg-[#7CB342] animate-pulse" />
              <span className="text-sm text-[#2D2D2D]">Now accepting online orders</span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl mb-4 text-[#2D2D2D] leading-tight">
                Freshly Crafted.
                <br />
                <span className="text-[#7CB342]">Perfectly Stacked.</span>
              </h1>
              <p className="text-lg md:text-xl text-[#6B6B6B] max-w-xl">
                Experience artisan sandwiches made with premium ingredients, delivered fresh to your doorstep in 30 minutes or less.
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Button 
                size="lg" 
                className="bg-[#7CB342] hover:bg-[#689F38] text-white px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                onClick={onOrderNowClick}
              >
                Order Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-[#7CB342] text-[#7CB342] hover:bg-[#7CB342] hover:text-white px-8 py-6 rounded-xl transition-all duration-300"
                onClick={onExploreMenuClick}
              >
                Explore Menu
              </Button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-wrap gap-8 pt-8"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#7CB342]/10 flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-[#7CB342]" />
                </div>
                <div>
                  <div className="text-sm text-[#6B6B6B]">100% Fresh</div>
                  <div className="text-[#2D2D2D]">Ingredients</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#FFC107]/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-[#FFC107]" />
                </div>
                <div>
                  <div className="text-sm text-[#6B6B6B]">Delivery in</div>
                  <div className="text-[#2D2D2D]">30 Minutes</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#FFC107]/10 flex items-center justify-center">
                  <Star className="w-6 h-6 text-[#FFC107] fill-[#FFC107]" />
                </div>
                <div>
                  <div className="text-sm text-[#6B6B6B]">Rated</div>
                  <div className="text-[#2D2D2D]">4.9/5.0</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image with Parallax Effect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative"
          >
            <motion.div
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1615719413546-198b25453f85?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Gourmet Sandwich"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Floating Badge */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 border border-[#7CB342]/20"
              >
                <div className="text-center">
                  <div className="text-3xl mb-1">🥪</div>
                  <div className="text-[#2D2D2D]">Fresh Daily</div>
                  <div className="text-sm text-[#6B6B6B]">Made to Order</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute -top-8 -left-8 w-32 h-32 bg-[#7CB342] rounded-full opacity-20 blur-3xl" />
            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-[#FFC107] rounded-full opacity-20 blur-3xl" />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-6 h-10 rounded-full border-2 border-[#7CB342] flex items-start justify-center p-2"
        >
          <motion.div
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-1.5 h-1.5 bg-[#7CB342] rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
