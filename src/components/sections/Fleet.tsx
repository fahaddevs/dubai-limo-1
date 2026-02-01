import { motion } from "framer-motion";
import { Users, Wifi, Snowflake, Wine } from "lucide-react";
import { Button } from "@/components/ui/button";
import fleetSedan from "@/assets/fleet-sedan.jpg";
import fleetSuv from "@/assets/fleet-suv.jpg";
import fleetStretch from "@/assets/fleet-stretch.jpg";

const vehicles = [
  {
    image: fleetSedan,
    name: "Executive Sedan",
    model: "Mercedes S-Class",
    capacity: "3 Passengers",
    features: ["WiFi", "Climate Control", "Leather Interior"],
    description: "Perfect for business travel and airport transfers.",
  },
  {
    image: fleetSuv,
    name: "Luxury SUV",
    model: "Cadillac Escalade",
    capacity: "6 Passengers",
    features: ["WiFi", "Climate Control", "Extra Luggage Space"],
    description: "Ideal for family trips and group transportation.",
  },
  {
    image: fleetStretch,
    name: "Stretch Limousine",
    model: "Lincoln Stretch",
    capacity: "8-10 Passengers",
    features: ["Mini Bar", "Premium Sound", "Ambient Lighting"],
    description: "The ultimate choice for weddings and special events.",
  },
];

const featureIcons: Record<string, React.ReactNode> = {
  WiFi: <Wifi className="w-4 h-4" />,
  "Climate Control": <Snowflake className="w-4 h-4" />,
  "Mini Bar": <Wine className="w-4 h-4" />,
};

const Fleet = () => {
  return (
    <section id="fleet" className="py-24 bg-background">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Our <span className="gold-gradient-text">Fleet</span>
          </h2>
          <div className="gold-divider" />
          <p className="section-subtitle">
            Choose from our collection of meticulously maintained luxury vehicles
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {vehicles.map((vehicle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="luxury-card-hover overflow-hidden group"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary">
                    {vehicle.model}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold font-serif mb-2">{vehicle.name}</h3>
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <Users className="w-4 h-4 text-primary" />
                  <span className="text-sm">{vehicle.capacity}</span>
                </div>
                <p className="text-muted-foreground text-sm mb-6">{vehicle.description}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {vehicle.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground"
                    >
                      {featureIcons[feature] || null}
                      {feature}
                    </span>
                  ))}
                </div>

                <Button variant="outline" className="w-full" asChild>
                  <a href="#booking">Book This Vehicle</a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fleet;
