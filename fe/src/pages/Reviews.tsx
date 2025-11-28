import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Priya Sharma",
    rating: 5,
    review:
      "These cookies are AMAZING! My kids love them, and I love that they're healthy. The Ragi Chocolate Chip is our family favorite!",
    date: "2 weeks ago",
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    rating: 5,
    review:
      "Finally, brownies I can enjoy without guilt! The multigrain brownies are so fudgy and delicious. You'd never guess they're healthy!",
    date: "1 month ago",
  },
  {
    id: 3,
    name: "Anita Desai",
    rating: 5,
    review:
      "I'm impressed by the quality and taste. The jowar almond cookies have the perfect crunch, and knowing they're made with real butter makes all the difference.",
    date: "3 weeks ago",
  },
  {
    id: 4,
    name: "Vikram Patel",
    rating: 5,
    review:
      "As someone who's health-conscious, I appreciate the no-maida, jaggery-sweetened approach. These cookies taste incredible and I feel good eating them!",
    date: "1 week ago",
  },
  {
    id: 5,
    name: "Meera Nair",
    rating: 5,
    review:
      "The custom cookie builder is such a cool feature! I created my own recipe and the team delivered exactly what I wanted. Highly recommend!",
    date: "4 days ago",
  },
  {
    id: 6,
    name: "Arjun Singh",
    rating: 5,
    review:
      "Best healthy cookies I've ever had! The texture is perfect, not too hard, not too soft. The coffee cookies are my morning ritual now.",
    date: "2 months ago",
  },
];

export default function Reviews() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-handwritten text-5xl md:text-7xl font-bold text-primary mb-6">
            What Our Customers Say
          </h1>
          <p className="text-xl text-muted-foreground">
            Real reviews from real cookie lovers
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <Card className="rounded-3xl border-2 border-border hover:border-primary/50 transition-all shadow-soft hover:shadow-cookie bg-card h-full">
                <CardContent className="p-6">
                  {/* Cookie icon decoration */}
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-2xl">
                    🍪
                  </div>

                  {/* Star rating */}
                  <div className="flex gap-1 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className="text-accent fill-accent"
                      />
                    ))}
                  </div>

                  {/* Review text */}
                  <p className="text-foreground/90 mb-4 italic">
                    "{review.review}"
                  </p>

                  {/* Reviewer info */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div>
                      <p className="font-semibold text-foreground">
                        {review.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {review.date}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA Card */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <Card className="rounded-3xl border-2 border-primary/30 shadow-cookie bg-gradient-to-br from-card to-muted/30">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="font-handwritten text-3xl font-bold text-primary mb-4">
                Tried Our Cookies?
              </h2>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                We'd love to hear your feedback! Share your experience with SATVI
                CRAVINGS on Instagram and tag us @satvicravings
              </p>
              <a
                href="https://instagram.com/satvicravings"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-forest text-primary-foreground px-8 py-4 rounded-full font-semibold hover:opacity-90 transition-all hover:scale-105 shadow-soft"
              >
                Share on Instagram
              </a>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
