import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Plus, Search, Flame, Leaf } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isVeg: boolean;
  calories: number;
  isBestseller?: boolean;
}

const menuItems: MenuItem[] = [
  {
    id: "1",
    name: "Classic Grilled Chicken",
    description: "Tender grilled chicken with fresh lettuce, tomatoes, and signature sauce",
    price: 129,
    image: "https://images.unsplash.com/photo-1703219342329-fce8488cf443?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwc2FuZHdpY2h8ZW58MXx8fHwxNzY0OTI4OTU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Non-Veg",
    isVeg: false,
    calories: 450,
    isBestseller: true,
  },
  {
    id: "2",
    name: "Supreme Veggie Delight",
    description: "Fresh vegetables, hummus, avocado, and cheese on multigrain bread",
    price: 109,
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZWdnaWUlMjBidXJnZXJ8ZW58MXx8fHwxNzY0OTQ2MTQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Veg",
    isVeg: true,
    calories: 380,
    isBestseller: true,
  },
  {
    id: "3",
    name: "Triple Decker Club",
    description: "Three layers of perfection with turkey, bacon, lettuce, and tomato",
    price: 149,
    image: "https://images.unsplash.com/photo-1665233272941-ae681d11fc06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbHViJTIwc2FuZHdpY2h8ZW58MXx8fHwxNzY0OTE4NTg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Non-Veg",
    isVeg: false,
    calories: 520,
    isBestseller: true,
  },
  {
    id: "4",
    name: "Italian Grilled Panini",
    description: "Mozzarella, tomatoes, basil, and pesto on artisan ciabatta",
    price: 119,
    image: "https://images.unsplash.com/photo-1617720049168-a95f731b6581?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwcGFuaW5pfGVufDF8fHx8MTc2NDk1ODk2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Veg",
    isVeg: true,
    calories: 420,
  },
  {
    id: "5",
    name: "Breakfast All Day",
    description: "Scrambled eggs, cheese, bacon, and hash brown on toasted brioche",
    price: 99,
    image: "https://images.unsplash.com/photo-1608847569619-b5602f65ffa0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmVha2Zhc3QlMjBzYW5kd2ljaHxlbnwxfHx8fDE3NjQ5NTAzMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Non-Veg",
    isVeg: false,
    calories: 480,
  },
  {
    id: "6",
    name: "Mediterranean Wrap",
    description: "Falafel, tzatziki, cucumber, tomatoes wrapped in fresh tortilla",
    price: 149,
    image: "https://images.unsplash.com/photo-1705131187470-9458824c0d79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3cmFwJTIwc2FuZHdpY2h8ZW58MXx8fHwxNzY0OTU4OTYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Veg",
    isVeg: true,
    calories: 390,
  },
  {
    id: "7",
    name: "BBQ Pulled Pork",
    description: "Slow-cooked pulled pork with tangy BBQ sauce and coleslaw",
    price: 139,
    image: "https://images.unsplash.com/photo-1763647814142-b1eb054d42f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwc2FuZHdpY2h8ZW58MXx8fHwxNzY0OTU4OTA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Non-Veg",
    isVeg: false,
    calories: 550,
  },
  {
    id: "8",
    name: "Caprese Special",
    description: "Fresh buffalo mozzarella, heirloom tomatoes, basil, and balsamic glaze",
    price: 119,
    image: "https://images.unsplash.com/photo-1617720049168-a95f731b6581?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwcGFuaW5pfGVufDF8fHx8MTc2NDk1ODk2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Veg",
    isVeg: true,
    calories: 360,
  },
];

const categories = ["All", "Bestsellers", "Veg", "Non-Veg"];

export function MenuSection({ onAddToCart }: { onAddToCart: (item: MenuItem) => void }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" ||
      (selectedCategory === "Bestsellers" && item.isBestseller) ||
      item.category === selectedCategory;
    
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-20 bg-gradient-to-b from-[#FFFEF9] to-[#F5F1E8]" id="menu">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-[#2D2D2D]">
            Our <span className="text-[#7CB342]">Menu</span>
          </h2>
          <p className="text-lg text-[#6B6B6B] max-w-2xl mx-auto">
            Handcrafted sandwiches made with love and the finest ingredients
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-md mx-auto mb-8"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B6B6B]" />
            <Input
              type="text"
              placeholder="Search for your favorite sandwich..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-6 rounded-xl border-2 border-[#7CB342]/20 focus:border-[#7CB342] bg-white"
            />
          </div>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-[#7CB342] text-white shadow-lg"
                  : "bg-white text-[#2D2D2D] border-2 border-[#7CB342]/20 hover:border-[#7CB342]"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory + searchQuery}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-[#7CB342]/10">
                  {/* Image Container */}
                  <div className="relative h-48 overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full"
                    >
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    
                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex gap-2">
                      {item.isBestseller && (
                        <Badge className="bg-[#FFC107] text-[#2D2D2D] hover:bg-[#FFB300] flex items-center gap-1">
                          <Flame className="w-3 h-3" />
                          Bestseller
                        </Badge>
                      )}
                      <Badge
                        className={`${
                          item.isVeg
                            ? "bg-[#7CB342] text-white"
                            : "bg-[#E53935] text-white"
                        }`}
                      >
                        {item.isVeg ? (
                          <Leaf className="w-3 h-3" />
                        ) : (
                          "Non-Veg"
                        )}
                      </Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 space-y-3">
                    <div>
                      <h3 className="text-[#2D2D2D] mb-1">{item.name}</h3>
                      <p className="text-sm text-[#6B6B6B] line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    {/* Price and Calories */}
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-2xl text-[#7CB342]">
                          ₹{item.price.toFixed(2)}
                        </div>
                        <div className="text-xs text-[#6B6B6B]">
                          {item.calories} cal
                        </div>
                      </div>

                      {/* Add to Cart Button */}
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          size="sm"
                          onClick={() => onAddToCart(item)}
                          className="bg-[#7CB342] hover:bg-[#689F38] text-white rounded-full px-4 shadow-md"
                        >
                          <Plus className="w-4 h-4 mr-1" />
                          Add
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-xl text-[#6B6B6B]">
              No items found. Try a different search or category.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
