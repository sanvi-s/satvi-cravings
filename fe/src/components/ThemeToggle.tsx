import { Moon, Sun, Cookie } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">(
    () => (localStorage.getItem("theme") as "light" | "dark") || "light"
  );
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setTheme(theme === "light" ? "dark" : "light");
      setIsAnimating(false);
    }, 300);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="relative rounded-full hover:bg-primary/10 transition-all"
      aria-label="Toggle theme"
    >
      {theme === "light" ? (
        <Cookie
          className={`h-5 w-5 text-primary transition-all ${
            isAnimating ? "rotate-180 scale-0" : "rotate-0 scale-100"
          }`}
        />
      ) : (
        <Moon
          className={`h-5 w-5 text-accent transition-all ${
            isAnimating ? "rotate-180 scale-0" : "rotate-0 scale-100"
          }`}
        />
      )}
    </Button>
  );
}
