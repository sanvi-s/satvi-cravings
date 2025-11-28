import { motion } from "framer-motion";
import { Cookie, Heart, Leaf, Sparkles } from "lucide-react";

const doodleAnimation1 = {
  y: [0, -20, 0],
  x: [0, 10, 0],
  rotate: [0, 5, 0],
  transition: {
    duration: 6,
    repeat: Infinity,
  },
};

const doodleAnimation2 = {
  y: [0, -30, 0],
  x: [0, -15, 0],
  rotate: [0, -8, 0],
  transition: {
    duration: 8,
    repeat: Infinity,
  },
};

const doodleAnimation3 = {
  y: [0, -15, 0],
  x: [0, 20, 0],
  rotate: [0, 10, 0],
  transition: {
    duration: 7,
    repeat: Infinity,
  },
};

export function FloatingDoodles() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <motion.div
        animate={doodleAnimation1}
        className="absolute top-20 left-10 text-accent/20"
      >
        <Cookie size={48} />
      </motion.div>

      <motion.div
        animate={doodleAnimation2}
        className="absolute top-40 right-20 text-primary/20"
      >
        <Heart size={40} fill="currentColor" />
      </motion.div>

      <motion.div
        animate={doodleAnimation3}
        className="absolute bottom-40 left-20 text-secondary/20"
      >
        <Leaf size={44} />
      </motion.div>

      <motion.div
        animate={doodleAnimation1}
        className="absolute bottom-20 right-40 text-accent/20"
      >
        <Sparkles size={36} />
      </motion.div>

      <motion.div
        animate={doodleAnimation2}
        className="absolute top-60 right-60 text-primary/15"
      >
        <Cookie size={32} />
      </motion.div>

      <motion.div
        animate={doodleAnimation3}
        className="absolute bottom-60 left-40 text-secondary/15"
      >
        <Heart size={28} fill="currentColor" />
      </motion.div>
    </div>
  );
}
