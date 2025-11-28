import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Cookie } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      {/* Diagonal split background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/20 to-background" />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--primary)) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Floating cookie elements with bite marks */}
      <div className="absolute inset-0 -z-5 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-[10%] left-[5%]"
          animate={{
            y: [0, -30, 0],
            rotate: [0, 15, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="relative w-32 h-32 rounded-full bg-accent/10 backdrop-blur-sm">
            <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-background" />
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-[15%] right-[8%]"
          animate={{
            y: [0, -40, 0],
            rotate: [0, -20, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="relative w-40 h-40 rounded-full bg-primary/10 backdrop-blur-sm">
            <div className="absolute top-0 right-0 w-20 h-20 rounded-full bg-background" />
          </div>
        </motion.div>

        {/* Orbiting crumbs */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: '50%',
              top: '50%',
            }}
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 15 + i * 2,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <motion.div
              className="w-2 h-2 rounded-full bg-accent/40"
              style={{
                transform: `translate(${Math.cos(i * 30) * 300}px, ${Math.sin(i * 30) * 200}px)`,
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          {/* Asymmetric layout */}
          <div className="relative">
            <motion.h1
              className="font-handwritten text-6xl md:text-8xl lg:text-9xl font-bold mb-6 leading-tight text-primary"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              SATVI CRAVINGS
            </motion.h1>

            {/* Decorative line element */}
            <motion.div
              className="absolute -left-8 top-1/2 w-1 h-32 bg-gradient-to-b from-primary to-transparent"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
            <motion.div
              className="text-left"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <p className="text-2xl md:text-3xl text-secondary font-semibold mb-4">
                Healthy & Fresh-Baked Millet Cookies
              </p>
              <p className="text-base md:text-lg text-muted-foreground">
                Handcrafted with love using real butter, jaggery sweetness, and
                nutrient-rich millet flours. No maida, no palm oil, just pure
                goodness in every bite.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-col gap-4"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <Link to="/products">
                <Button
                  size="lg"
                  className="w-full bg-gradient-forest text-primary-foreground hover:opacity-90 rounded-full px-8 py-6 text-lg font-semibold shadow-soft transition-all hover:shadow-cookie hover:scale-105 group"
                >
                  Explore Products
                  <motion.span
                    className="ml-2"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="h-5 w-5" />
                  </motion.span>
                </Button>
              </Link>

              <Link to="/create-cookie">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full bg-gradient-jaggery text-primary-foreground border-0 hover:opacity-90 rounded-full px-8 py-6 text-lg font-semibold shadow-soft transition-all hover:shadow-cookie hover:scale-105"
                >
                  <Cookie className="mr-2 h-5 w-5" />
                  Build Your Cookie
                </Button>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
