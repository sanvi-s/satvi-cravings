import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wheat, Droplet, Cookie as CookieIcon, Sparkles } from "lucide-react";

type FlourType = "Ragi" | "Jowar" | "Multigrain" | "Oats";
type SweetenerType = "Jaggery" | "Coconut Sugar";
type FatType = "Butter" | "Ghee";
type FlavorType = "Chocolate" | "Vanilla" | "Nuts" | "Coffee" | "Cocoa" | "Choco Chips";

const flours = ["Ragi", "Jowar", "Multigrain", "Oats"] as FlourType[];
const sweeteners = ["Jaggery", "Coconut Sugar"] as SweetenerType[];
const fats = ["Butter", "Ghee"] as FatType[];
const flavors = ["Chocolate", "Vanilla", "Nuts", "Coffee", "Cocoa", "Choco Chips"] as FlavorType[];

const flourColors: Record<FlourType, string> = {
  Ragi: "#8B4513",
  Jowar: "#D2B48C",
  Multigrain: "#A0826D",
  Oats: "#F5DEB3",
};

export default function CreateCookie() {
  const [selectedFlour, setSelectedFlour] = useState<FlourType | null>(null);
  const [selectedSweetener, setSelectedSweetener] = useState<SweetenerType | null>(null);
  const [selectedFat, setSelectedFat] = useState<FatType | null>(null);
  const [selectedFlavors, setSelectedFlavors] = useState<FlavorType[]>([]);
  const [isBaking, setIsBaking] = useState(false);

  const toggleFlavor = (flavor: FlavorType) => {
    setSelectedFlavors((prev) =>
      prev.includes(flavor) ? prev.filter((f) => f !== flavor) : [...prev, flavor]
    );
  };

  const handleBake = () => {
    if (!selectedFlour || !selectedSweetener || !selectedFat || selectedFlavors.length === 0) {
      return;
    }
    setIsBaking(true);
    setTimeout(() => {
      setIsBaking(false);
      alert("🍪 Your custom cookie recipe is ready! Contact us to place your order.");
    }, 2000);
  };

  const isComplete = selectedFlour && selectedSweetener && selectedFat && selectedFlavors.length > 0;
  const healthScore = isComplete ? 85 + Math.floor(Math.random() * 15) : 0;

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
            Create Your Cookie
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Design your perfect cookie with our premium ingredients
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cookie Builder */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Flour */}
            <Card className="rounded-3xl border-2 border-border shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-handwritten text-3xl text-primary">
                  <Wheat className="text-accent" />
                  Choose Your Flour
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {flours.map((flour) => (
                    <Button
                      key={flour}
                      variant={selectedFlour === flour ? "default" : "outline"}
                      onClick={() => setSelectedFlour(flour)}
                      className={`rounded-2xl h-20 text-lg font-medium transition-all ${
                        selectedFlour === flour
                          ? "bg-gradient-forest text-primary-foreground shadow-cookie"
                          : "hover:border-primary/50"
                      }`}
                    >
                      {flour}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Step 2: Sweetener */}
            <Card className="rounded-3xl border-2 border-border shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-handwritten text-3xl text-primary">
                  <Droplet className="text-secondary" />
                  Choose Your Sweetener
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {sweeteners.map((sweetener) => (
                    <Button
                      key={sweetener}
                      variant={selectedSweetener === sweetener ? "default" : "outline"}
                      onClick={() => setSelectedSweetener(sweetener)}
                      className={`rounded-2xl h-20 text-lg font-medium transition-all ${
                        selectedSweetener === sweetener
                          ? "bg-gradient-jaggery text-primary-foreground shadow-cookie"
                          : "hover:border-secondary/50"
                      }`}
                    >
                      {sweetener}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Step 3: Fat */}
            <Card className="rounded-3xl border-2 border-border shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-handwritten text-3xl text-primary">
                  <CookieIcon className="text-accent" />
                  Choose Your Fat
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {fats.map((fat) => (
                    <Button
                      key={fat}
                      variant={selectedFat === fat ? "default" : "outline"}
                      onClick={() => setSelectedFat(fat)}
                      className={`rounded-2xl h-20 text-lg font-medium transition-all ${
                        selectedFat === fat
                          ? "bg-gradient-forest text-primary-foreground shadow-cookie"
                          : "hover:border-accent/50"
                      }`}
                    >
                      {fat}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Step 4: Flavors */}
            <Card className="rounded-3xl border-2 border-border shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-handwritten text-3xl text-primary">
                  <Sparkles className="text-primary" />
                  Choose Your Flavors
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {flavors.map((flavor) => (
                    <Button
                      key={flavor}
                      variant={selectedFlavors.includes(flavor) ? "default" : "outline"}
                      onClick={() => toggleFlavor(flavor)}
                      className={`rounded-2xl h-20 text-lg font-medium transition-all ${
                        selectedFlavors.includes(flavor)
                          ? "bg-gradient-jaggery text-primary-foreground shadow-cookie"
                          : "hover:border-primary/50"
                      }`}
                    >
                      {flavor}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Cookie Preview & Health Meter */}
          <div className="space-y-6">
            {/* Cookie Preview */}
            <Card className="rounded-3xl border-2 border-primary/30 shadow-cookie sticky top-24">
              <CardHeader>
                <CardTitle className="font-handwritten text-3xl text-primary text-center">
                  Your Cookie
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Cookie Visualization */}
                <motion.div
                  className="relative w-48 h-48 mx-auto rounded-full flex items-center justify-center text-8xl"
                  style={{
                    backgroundColor: selectedFlour ? flourColors[selectedFlour] : "#D2B48C",
                    boxShadow: "0 10px 40px -10px rgba(0,0,0,0.3)",
                  }}
                  animate={{
                    scale: isComplete ? [1, 1.05, 1] : 1,
                  }}
                  transition={{
                    duration: 2,
                    repeat: isComplete ? Infinity : 0,
                  }}
                >
                  🍪
                  {selectedFlavors.length > 0 && (
                    <motion.div
                      className="absolute"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                      {selectedFlavors.map((flavor, i) => (
                        <div
                          key={flavor}
                          className="absolute text-2xl"
                          style={{
                            transform: `rotate(${(360 / selectedFlavors.length) * i}deg) translateY(-70px)`,
                          }}
                        >
                          {flavor === "Chocolate" || flavor === "Cocoa" || flavor === "Choco Chips"
                            ? "🍫"
                            : flavor === "Vanilla"
                            ? "🌼"
                            : flavor === "Nuts"
                            ? "🥜"
                            : "☕"}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </motion.div>

                {/* Ingredients Summary */}
                <div className="space-y-2">
                  {selectedFlour && (
                    <Badge variant="secondary" className="w-full py-2 text-center text-base">
                      {selectedFlour} Flour
                    </Badge>
                  )}
                  {selectedSweetener && (
                    <Badge variant="secondary" className="w-full py-2 text-center text-base">
                      {selectedSweetener}
                    </Badge>
                  )}
                  {selectedFat && (
                    <Badge variant="secondary" className="w-full py-2 text-center text-base">
                      {selectedFat}
                    </Badge>
                  )}
                  {selectedFlavors.map((flavor) => (
                    <Badge key={flavor} variant="secondary" className="mr-2 py-1">
                      {flavor}
                    </Badge>
                  ))}
                </div>

                {/* Health Score */}
                {isComplete && (
                  <motion.div
                    className="text-center p-4 bg-muted/50 rounded-2xl"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <div className="text-4xl font-bold text-primary mb-1">{healthScore}%</div>
                    <div className="text-sm text-muted-foreground">Health Score</div>
                    <div className="mt-2 text-xs text-muted-foreground">
                      No Maida • Natural Sweetener • Premium Ingredients
                    </div>
                  </motion.div>
                )}

                {/* Bake Button */}
                <Button
                  size="lg"
                  onClick={handleBake}
                  disabled={!isComplete || isBaking}
                  className={`w-full rounded-2xl py-6 text-lg font-semibold transition-all ${
                    isComplete
                      ? "bg-gradient-forest text-primary-foreground hover:opacity-90 shadow-cookie"
                      : "bg-muted text-muted-foreground cursor-not-allowed"
                  }`}
                >
                  {isBaking ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      🥄
                    </motion.div>
                  ) : (
                    "Bake My Cookie!"
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
