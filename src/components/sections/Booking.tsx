import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const Booking = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    pickup: "",
    dropoff: "",
    datetime: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello! I'd like to book a limousine.%0A%0AName: ${formData.name}%0APhone: ${formData.phone}%0APickup: ${formData.pickup}%0ADropoff: ${formData.dropoff}%0ADate/Time: ${formData.datetime}`;
    window.open(`https://wa.me/971000000000?text=${message}`, "_blank");
  };

  return (
    <section id="booking" className="py-24 bg-secondary/30">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Book Your <span className="gold-gradient-text">Ride</span>
          </h2>
          <div className="gold-divider" />
          <p className="section-subtitle">
            Reserve your luxury transportation in minutes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="luxury-card p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <User className="w-4 h-4 text-primary" />
                  Your Name
                </label>
                <Input
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-secondary border-border focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  Phone Number
                </label>
                <Input
                  type="tel"
                  placeholder="+971 50 000 0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className="bg-secondary border-border focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  Pickup Location
                </label>
                <Input
                  placeholder="Dubai Airport Terminal 3"
                  value={formData.pickup}
                  onChange={(e) => setFormData({ ...formData, pickup: e.target.value })}
                  required
                  className="bg-secondary border-border focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  Drop Location
                </label>
                <Input
                  placeholder="Burj Khalifa, Downtown Dubai"
                  value={formData.dropoff}
                  onChange={(e) => setFormData({ ...formData, dropoff: e.target.value })}
                  required
                  className="bg-secondary border-border focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  Date & Time
                </label>
                <Input
                  type="datetime-local"
                  value={formData.datetime}
                  onChange={(e) => setFormData({ ...formData, datetime: e.target.value })}
                  required
                  className="bg-secondary border-border focus:border-primary"
                />
              </div>

              <Button type="submit" variant="hero" className="w-full">
                <MessageCircle className="w-5 h-5" />
                Send Booking via WhatsApp
              </Button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold font-serif mb-4">Prefer to Call?</h3>
              <p className="text-muted-foreground mb-6">
                Our team is available 24/7 to assist you with your booking or answer any questions.
              </p>
              <Button variant="outline" size="xl" asChild>
                <a href="tel:+971000000000">
                  <Phone className="w-5 h-5" />
                  +971 00 000 0000
                </a>
              </Button>
            </div>

            <div className="luxury-card p-6">
              <h4 className="font-bold font-serif mb-4">Quick Contact via WhatsApp</h4>
              <p className="text-muted-foreground text-sm mb-4">
                Get instant responses and book directly through WhatsApp
              </p>
              <Button variant="whatsapp" className="w-full" asChild>
                <a
                  href="https://wa.me/971000000000?text=Hello,%20I%20would%20like%20to%20book%20a%20limousine"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>

            <div className="space-y-4 text-muted-foreground">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h5 className="font-medium text-foreground">Our Location</h5>
                  <p className="text-sm">Arjan – Al Barsha South Third – Al Barsha – Dubai – UAE</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
