import { motion } from "framer-motion";
import { Milk, Wheat, Cookie, Heart, Leaf, Cake } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const reasons = [
  {
    icon: Milk,
    title: "Real Butter",
    description: "No palm oil, just pure butter goodness",
    color: "text-accent",
  },
  {
    icon: Wheat,
    title: "Millet Flours",
    description: "Ragi, Jowar & Multigrain nutrition",
    color: "text-primary",
  },
  {
    icon: Cookie,
    title: "No Maida",
    description: "100% refined flour free",
    color: "text-secondary",
  },
  {
    icon: Heart,
    title: "Jaggery Sweetened",
    description: "Natural, unrefined sweetness",
    color: "text-accent",
  },
  {
    icon: Leaf,
    title: "Handmade Fresh",
    description: "Small batches, made with love",
    color: "text-primary",
  },
  {
    icon: Cake,
    title: "Healthy Brownies",
    description: "Guilt-free indulgence",
    color: "text-secondary",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
    },
  }),
};

export function WhySatvi() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Diagonal background sections */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-muted/30" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: 'linear-gradient(135deg, transparent 40%, hsl(var(--primary) / 0.05) 40%, hsl(var(--primary) / 0.05) 60%, transparent 60%)',
          }}
        />
      </div>

      <div className="container mx-auto px-4">
        <motion.div
          className="mb-16 max-w-4xl"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-handwritten text-5xl md:text-7xl font-bold text-primary mb-4 relative inline-block">
            Why Choose SATVI?
            <motion.div
              className="absolute -bottom-2 left-0 h-1 bg-accent"
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
          </h2>
          <p className="text-lg text-muted-foreground mt-6 max-w-2xl">
            Every cookie is a promise of quality, health, and unforgettable taste
          </p>
        </motion.div>

        {/* Asymmetric masonry-style grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 2 : -2 }}
              transition={{ type: "spring", stiffness: 300 }}
              className={index === 0 || index === 5 ? 'md:col-span-2' : ''}
              style={{
                transform: `rotate(${(index % 3 - 1) * 2}deg)`,
              }}
            >
              <Card className="relative overflow-visible rounded-[2rem] border-2 border-border hover:border-primary/50 transition-all shadow-soft hover:shadow-cookie bg-card/80 backdrop-blur-sm h-full">
                {/* Cookie bite effect */}
                <div className="absolute -top-6 -right-6 w-16 h-16 rounded-full bg-background border-2 border-border z-20" />
                
                <CardContent className="p-8">
                  <div
                    className={`inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 mb-4 ${reason.color} relative`}
                  >
                    <reason.icon size={40} strokeWidth={2} />
                    {/* Doodle sparkles */}
                    <motion.div
                      className="absolute -top-2 -right-2 w-3 h-3 rounded-full bg-accent"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.2,
                      }}
                    />
                  </div>
                  <h3 className="font-handwritten text-3xl font-bold text-foreground mb-3">
                    {reason.title}
                  </h3>
                  <p className="text-muted-foreground text-lg">{reason.description}</p>
                </CardContent>

                {/* Decorative sprinkles */}
                <div className="absolute bottom-4 left-4 flex gap-1">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 h-3 rounded-full"
                      style={{
                        backgroundColor: `hsl(var(--${['primary', 'accent', 'secondary'][i]}))`,
                        transform: `rotate(${i * 45}deg)`,
                      }}
                    />
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
