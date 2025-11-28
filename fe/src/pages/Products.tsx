import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const cookies = [
  {
    id: 1,
    name: "Ragi Chocolate Chip",
    description: "Rich finger millet cookies loaded with premium dark chocolate chunks",
    ingredients: ["Ragi Flour", "Dark Chocolate", "Jaggery", "Real Butter", "Vanilla"],
    emoji: "🍪",
  },
  {
    id: 2,
    name: "Jowar Almond Crunch",
    description: "Crunchy sorghum cookies with roasted almonds",
    ingredients: ["Jowar Flour", "Almonds", "Jaggery", "Butter", "Cardamom"],
    emoji: "🥠",
  },
  {
    id: 3,
    name: "Multigrain Butter Cookies",
    description: "Classic butter cookies with mixed millet goodness",
    ingredients: ["Multigrain Flour", "Butter", "Jaggery", "Vanilla"],
    emoji: "🍪",
  },
  {
    id: 4,
    name: "Oats Raisin Cookies",
    description: "Wholesome oats cookies studded with plump raisins",
    ingredients: ["Oats", "Raisins", "Jaggery", "Butter", "Cinnamon"],
    emoji: "🥠",
  },
  {
    id: 5,
    name: "Ragi Coffee Cookies",
    description: "Coffee-infused finger millet cookies for the perfect pick-me-up",
    ingredients: ["Ragi Flour", "Coffee", "Jaggery", "Butter"],
    emoji: "🍪",
  },
  {
    id: 6,
    name: "Jowar Coconut Cookies",
    description: "Tropical twist with desiccated coconut in every bite",
    ingredients: ["Jowar Flour", "Coconut", "Jaggery", "Ghee"],
    emoji: "🥥",
  },
];

const brownies = [
  {
    id: 1,
    name: "Multigrain Fudge Brownies",
    description: "Decadent fudgy brownies made with mixed millet flours",
    ingredients: ["Multigrain Flour", "Dark Cocoa", "Jaggery", "Butter", "Walnuts"],
    emoji: "🍫",
  },
  {
    id: 2,
    name: "Ragi Cocoa Brownies",
    description: "Rich chocolate brownies with the goodness of finger millet",
    ingredients: ["Ragi Flour", "Cocoa Powder", "Jaggery", "Butter"],
    emoji: "🍫",
  },
  {
    id: 3,
    name: "Jowar Chocolate Brownies",
    description: "Moist and chewy sorghum brownies with chocolate chips",
    ingredients: ["Jowar Flour", "Chocolate Chips", "Jaggery", "Ghee"],
    emoji: "🍫",
  },
];

export default function Products() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-handwritten text-5xl md:text-7xl font-bold text-primary mb-4">
            Our Products
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Handcrafted with love, baked fresh with premium ingredients
          </p>
        </motion.div>

        <Tabs defaultValue="cookies" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12 h-14 rounded-full bg-muted">
            <TabsTrigger
              value="cookies"
              className="rounded-full text-base font-semibold data-[state=active]:bg-gradient-forest data-[state=active]:text-primary-foreground"
            >
              Cookies 🍪
            </TabsTrigger>
            <TabsTrigger
              value="brownies"
              className="rounded-full text-base font-semibold data-[state=active]:bg-gradient-jaggery data-[state=active]:text-primary-foreground"
            >
              Brownies 🍫
            </TabsTrigger>
          </TabsList>

          <TabsContent value="cookies">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {cookies.map((cookie, index) => (
                <motion.div
                  key={cookie.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                >
                  <Card className="overflow-hidden rounded-3xl border-2 border-border hover:border-primary/50 transition-all shadow-soft hover:shadow-cookie bg-card h-full">
                    <CardContent className="p-6">
                      <div className="text-8xl text-center mb-6 animate-float">
                        {cookie.emoji}
                      </div>

                      <h3 className="font-handwritten text-3xl font-bold text-primary mb-3">
                        {cookie.name}
                      </h3>

                      <p className="text-muted-foreground mb-4 min-h-[3rem]">
                        {cookie.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {cookie.ingredients.map((ingredient) => (
                          <Badge
                            key={ingredient}
                            variant="secondary"
                            className="rounded-full bg-primary/10 text-primary hover:bg-primary/20"
                          >
                            {ingredient}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="brownies">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {brownies.map((brownie, index) => (
                <motion.div
                  key={brownie.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                >
                  <Card className="overflow-hidden rounded-3xl border-2 border-border hover:border-secondary/50 transition-all shadow-soft hover:shadow-cookie bg-card h-full">
                    <CardContent className="p-6">
                      <div className="text-8xl text-center mb-6 animate-float">
                        {brownie.emoji}
                      </div>

                      <h3 className="font-handwritten text-3xl font-bold text-secondary mb-3">
                        {brownie.name}
                      </h3>

                      <p className="text-muted-foreground mb-4 min-h-[3rem]">
                        {brownie.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {brownie.ingredients.map((ingredient) => (
                          <Badge
                            key={ingredient}
                            variant="secondary"
                            className="rounded-full bg-secondary/10 text-secondary hover:bg-secondary/20"
                          >
                            {ingredient}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
