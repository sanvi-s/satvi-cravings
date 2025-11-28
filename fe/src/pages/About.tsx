import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Sparkles, Cookie } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-handwritten text-5xl md:text-7xl font-bold text-primary mb-6">
            About SATVI CRAVINGS
          </h1>
          <p className="text-xl text-muted-foreground">
            Where Health Meets Indulgence
          </p>
        </motion.div>

        <motion.div
          className="space-y-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <Card className="rounded-3xl border-2 border-border shadow-soft overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="flex items-center gap-3 mb-6">
                <Heart className="text-destructive fill-destructive" size={32} />
                <h2 className="font-handwritten text-3xl font-bold text-primary">
                  Our Story
                </h2>
              </div>
              <div className="prose prose-lg max-w-none text-foreground/90 space-y-4">
                <p>
                  SATVI CRAVINGS was born from a simple belief: healthy food should
                  never compromise on taste. We started in our home kitchen with a
                  mission to create cookies and brownies that both kids and adults
                  could enjoy without guilt.
                </p>
                <p>
                  Every product is handcrafted with premium ingredients—real butter,
                  nutrient-rich millet flours, and the natural sweetness of jaggery.
                  We say no to maida, palm oil, and refined sugars, proving that
                  wholesome ingredients make the most delicious treats.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-2 border-border shadow-soft overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="text-primary" size={32} />
                <h2 className="font-handwritten text-3xl font-bold text-primary">
                  What Makes Us Different
                </h2>
              </div>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="text-3xl">🌾</div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-1">
                      100% Millet Flours
                    </h3>
                    <p className="text-muted-foreground">
                      We use Ragi, Jowar, and Multigrain flours packed with fiber,
                      protein, and essential nutrients.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="text-3xl">🧈</div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-1">
                      Real Butter Always
                    </h3>
                    <p className="text-muted-foreground">
                      No shortcuts, no palm oil—just pure, creamy butter for that
                      rich, authentic taste.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="text-3xl">🍯</div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-1">
                      Jaggery Sweetened
                    </h3>
                    <p className="text-muted-foreground">
                      Natural, unrefined jaggery provides sweetness without the
                      drawbacks of white sugar.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="text-3xl">👐</div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-1">
                      Handmade with Love
                    </h3>
                    <p className="text-muted-foreground">
                      Small batches ensure freshness and quality in every single
                      cookie and brownie.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-2 border-primary/30 shadow-cookie overflow-hidden bg-gradient-to-br from-card to-muted/30">
            <CardContent className="p-8 md:p-12 text-center">
              <Cookie className="mx-auto text-primary mb-4" size={48} />
              <h2 className="font-handwritten text-3xl font-bold text-primary mb-4">
                Our Promise
              </h2>
              <p className="text-lg text-foreground/90 max-w-2xl mx-auto">
                Every bite of SATVI CRAVINGS is a testament to our commitment to
                quality, health, and taste. We believe you deserve treats that
                nourish your body and delight your taste buds—no compromises, just
                pure goodness.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
