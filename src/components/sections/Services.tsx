import { motion } from "framer-motion";
import { Plane, Briefcase, Heart, MapPin, Clock } from "lucide-react";

const services = [
  {
    icon: Plane,
    title: "Airport Transfers",
    description: "Seamless pickup and drop-off at Dubai International Airport with flight tracking and meet & greet service.",
  },
  {
    icon: Briefcase,
    title: "Corporate Chauffeur",
    description: "Professional chauffeur service for executives, business meetings, and corporate events.",
  },
  {
    icon: Heart,
    title: "Wedding & Events",
    description: "Make your special day unforgettable with our elegant stretch limousines and luxury vehicles.",
  },
  {
    icon: MapPin,
    title: "City Tours",
    description: "Explore Dubai's iconic landmarks in style with our guided luxury tours and transfers.",
  },
  {
    icon: Clock,
    title: "Hourly Chauffeur",
    description: "Flexible hourly bookings for shopping trips, business errands, or leisure activities.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Our <span className="gold-gradient-text">Services</span>
          </h2>
          <div className="gold-divider" />
          <p className="section-subtitle">
            Experience unparalleled luxury transportation tailored to your every need
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="luxury-card-hover p-8 text-center group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/20 mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-4">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
