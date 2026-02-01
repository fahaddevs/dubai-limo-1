import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const areas = [
  { name: "Dubai Airport", description: "DXB Terminal 1, 2 & 3" },
  { name: "Downtown Dubai", description: "Burj Khalifa & Dubai Mall" },
  { name: "Dubai Marina", description: "Marina Walk & JBR" },
  { name: "Business Bay", description: "Corporate Hub" },
  { name: "Al Barsha", description: "Mall of Emirates" },
  { name: "Arjan", description: "Miracle Garden Area" },
];

const ServiceAreas = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Service <span className="gold-gradient-text">Areas</span>
          </h2>
          <div className="gold-divider" />
          <p className="section-subtitle">
            Serving all major destinations across Dubai and the UAE
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {areas.map((area, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="luxury-card p-6 text-center group hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-bold font-serif mb-1">{area.name}</h3>
              <p className="text-xs text-muted-foreground">{area.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceAreas;
