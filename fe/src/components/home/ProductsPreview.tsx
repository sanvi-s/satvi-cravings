import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

const featuredProducts = [
  {
    id: 1,
    name: "Ragi Chocolate Chip",
    description: "Rich finger millet cookies with dark chocolate chunks",
    ingredients: ["Ragi", "Dark Chocolate", "Jaggery", "Butter"],
    image: "🍪",
  },
  {
    id: 2,
    name: "Jowar Almond Crunch",
    description: "Crunchy sorghum cookies loaded with roasted almonds",
    ingredients: ["Jowar", "Almonds", "Jaggery", "Butter"],
    image: "🥠",
  },
  {
    id: 3,
    name: "Multigrain Brownies",
    description: "Fudgy brownies with mixed millet goodness",
    ingredients: ["Multigrain", "Cocoa", "Jaggery", "Butter"],
    image: "🍫",
  },
];

export function ProductsPreview() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Organic blob background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/40 to-background" />
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-[32rem] h-[32rem] rounded-full bg-accent/5 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
        />
      </div>

      <div className="container mx-auto px-4">
        <motion.div
          className="text-right mb-16 max-w-4xl ml-auto"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-handwritten text-5xl md:text-7xl font-bold text-primary mb-4 relative inline-block">
            Our Signature Treats
            <motion.div
              className="absolute -bottom-2 right-0 h-1 bg-accent"
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
          </h2>
          <p className="text-lg text-muted-foreground mt-6">
            Handcrafted with premium ingredients for the perfect bite
          </p>
        </motion.div>

        {/* Staggered overlapping cards */}
        <div className="relative max-w-6xl mx-auto mb-12">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50, rotate: -5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ 
                scale: 1.05, 
                rotate: index % 2 === 0 ? 3 : -3,
                zIndex: 50,
              }}
              className={`mb-8 ${index % 2 === 0 ? 'md:mr-auto md:ml-0' : 'md:ml-auto md:mr-0'} max-w-xl`}
              style={{
                transformOrigin: index % 2 === 0 ? 'left center' : 'right center',
              }}
            >
              <Card className="overflow-visible rounded-[2.5rem] border-2 border-border hover:border-primary/50 transition-all shadow-cookie bg-card relative">
                {/* Bite mark decoration */}
                <div className={`absolute ${index % 2 === 0 ? '-right-8' : '-left-8'} top-8 w-20 h-20 rounded-full bg-background border-2 border-border`} />
                
                <CardContent className="p-8 md:p-10">
                  <div className="flex items-center gap-6">
                    {/* Cookie emoji with rotation */}
                    <motion.div
                      className="text-7xl md:text-8xl flex-shrink-0"
                      animate={{
                        rotate: [0, 10, -10, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      {product.image}
                    </motion.div>

                    <div className="flex-1">
                      <h3 className="font-handwritten text-3xl md:text-4xl font-bold text-primary mb-2">
                        {product.name}
                      </h3>

                      <p className="text-muted-foreground mb-4 text-base md:text-lg">
                        {product.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {product.ingredients.map((ingredient, i) => (
                          <Badge
                            key={ingredient}
                            variant="secondary"
                            className="rounded-full bg-primary/10 text-primary hover:bg-primary/20 border border-primary/20"
                            style={{
                              animationDelay: `${i * 100}ms`,
                            }}
                          >
                            {ingredient}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>

                {/* Decorative crumbs */}
                <div className="absolute -bottom-2 right-8 flex gap-2">
                  {[...Array(4)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full bg-accent/40"
                      animate={{
                        y: [0, -5, 0],
                        opacity: [0.4, 0.8, 0.4],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                    />
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <Link to="/products">
            <Button
              size="lg"
              className="bg-gradient-forest text-primary-foreground hover:opacity-90 rounded-full px-10 py-7 text-xl font-semibold shadow-cookie hover:scale-110 transition-all relative overflow-hidden group"
            >
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{
                  x: ['-100%', '200%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
              <span className="relative flex items-center">
                View All Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </span>
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
