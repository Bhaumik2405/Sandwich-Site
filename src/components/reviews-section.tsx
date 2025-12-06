import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Star } from "lucide-react";

const reviews = [
  {
    id: "1",
    name: "Sarah Johnson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    rating: 5,
    date: "2 days ago",
    comment:
      "Best sandwiches in town! The Classic Grilled Chicken is absolutely amazing. Fresh ingredients and perfect seasoning every time.",
    verified: true,
  },
  {
    id: "2",
    name: "Michael Chen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    rating: 5,
    date: "5 days ago",
    comment:
      "Lightning-fast delivery and the food arrived hot! The Triple Decker Club exceeded my expectations. Will definitely order again!",
    verified: true,
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    rating: 4,
    date: "1 week ago",
    comment:
      "Great variety of vegetarian options! The Supreme Veggie Delight is my go-to. Love that they use fresh, high-quality ingredients.",
    verified: true,
  },
  {
    id: "4",
    name: "David Thompson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    rating: 5,
    date: "1 week ago",
    comment:
      "Customer service is top-notch! Had a special request and they accommodated it perfectly. The food quality is consistently excellent.",
    verified: true,
  },
  {
    id: "5",
    name: "Jessica Lee",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica",
    rating: 5,
    date: "2 weeks ago",
    comment:
      "The Italian Grilled Panini is to die for! Packaging is eco-friendly and everything arrives in perfect condition. Highly recommend!",
    verified: true,
  },
  {
    id: "6",
    name: "Ryan Martinez",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ryan",
    rating: 4,
    date: "2 weeks ago",
    comment:
      "Solid sandwiches with great taste. The portion sizes are generous and prices are reasonable. My new favorite lunch spot!",
    verified: true,
  },
];

export function ReviewsSection() {
  return (
    <section className="py-20 bg-[#FFFEF9]">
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
            What Our <span className="text-[#7CB342]">Customers Say</span>
          </h2>
          <p className="text-lg text-[#6B6B6B] max-w-2xl mx-auto">
            Don{"'"}t just take our word for it - hear from our satisfied customers
          </p>

          {/* Star Rating Summary */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex items-center justify-center gap-2 mt-6"
          >
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-[#FFC107] fill-[#FFC107]" />
              ))}
            </div>
            <span className="text-2xl text-[#2D2D2D]">4.9</span>
            <span className="text-[#6B6B6B]">from 1,248 reviews</span>
          </motion.div>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full border-2 border-[#7CB342]/20 hover:shadow-lg transition-shadow">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12 border-2 border-[#7CB342]/20">
                      <AvatarImage src={review.avatar} />
                      <AvatarFallback className="bg-[#7CB342] text-white">
                        {review.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-[#2D2D2D]">{review.name}</h4>
                        {review.verified && (
                          <Badge className="bg-[#7CB342] text-white text-xs">
                            Verified
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-[#6B6B6B]">{review.date}</p>
                    </div>
                  </div>
                </div>

                {/* Star Rating */}
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating
                          ? "text-[#FFC107] fill-[#FFC107]"
                          : "text-[#D7CCC8]"
                      }`}
                    />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-[#6B6B6B] leading-relaxed">{review.comment}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
