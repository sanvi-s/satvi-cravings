import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Instagram, MapPin, Phone } from "lucide-react";

export default function Contact() {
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
            Get In Touch
          </h1>
          <p className="text-xl text-muted-foreground">
            We'd love to hear from you! Reach out for orders, inquiries, or just
            to say hello.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <Card className="rounded-3xl border-2 border-border shadow-soft hover:shadow-cookie transition-all hover:scale-105">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Mail className="text-primary" size={32} />
              </div>
              <h3 className="font-handwritten text-2xl font-bold text-primary mb-2">
                Email Us
              </h3>
              <a
                href="mailto:hello@satvicravings.com"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                hello@satvicravings.com
              </a>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-2 border-border shadow-soft hover:shadow-cookie transition-all hover:scale-105">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                <Instagram className="text-secondary" size={32} />
              </div>
              <h3 className="font-handwritten text-2xl font-bold text-primary mb-2">
                Follow Us
              </h3>
              <a
                href="https://instagram.com/satvicravings"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-secondary transition-colors"
              >
                @satvicravings
              </a>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-2 border-border shadow-soft hover:shadow-cookie transition-all hover:scale-105">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Phone className="text-accent" size={32} />
              </div>
              <h3 className="font-handwritten text-2xl font-bold text-primary mb-2">
                Call Us
              </h3>
              <a
                href="tel:+919876543210"
                className="text-muted-foreground hover:text-accent transition-colors"
              >
                +91 98765 43210
              </a>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-2 border-border shadow-soft hover:shadow-cookie transition-all hover:scale-105">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <MapPin className="text-primary" size={32} />
              </div>
              <h3 className="font-handwritten text-2xl font-bold text-primary mb-2">
                Visit Us
              </h3>
              <p className="text-muted-foreground">
                Mumbai, Maharashtra
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <Card className="rounded-3xl border-2 border-primary/30 shadow-cookie bg-gradient-to-br from-card to-muted/30">
            <CardContent className="p-8 md:p-12">
              <h2 className="font-handwritten text-3xl font-bold text-primary mb-4 text-center">
                Order Information
              </h2>
              <div className="space-y-3 text-muted-foreground">
                <p className="flex items-start gap-2">
                  <span className="text-primary font-semibold">•</span>
                  We accept orders via email, Instagram DMs, or phone
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-primary font-semibold">•</span>
                  Minimum order quantity: 250g per flavor
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-primary font-semibold">•</span>
                  Fresh batches baked to order—please allow 2-3 days for
                  preparation
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-primary font-semibold">•</span>
                  Delivery available within Mumbai; shipping across India
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-primary font-semibold">•</span>
                  Custom cookie orders welcome! Use our Cookie Builder to design
                  your perfect treat
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
