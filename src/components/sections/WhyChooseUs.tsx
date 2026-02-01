import { motion } from "framer-motion";
import { UserCheck, Car, Clock, Headphones, BadgeDollarSign } from "lucide-react";

const features = [
  {
    icon: UserCheck,
    title: "Professional Chauffeurs",
    description: "Uniformed, trained, and experienced drivers ensuring your safety and comfort.",
  },
  {
    icon: Car,
    title: "Luxury Fleet",
    description: "Choose from premium sedans, SUVs, and elegant stretch limousines.",
  },
  {
    icon: Clock,
    title: "On-Time Guarantee",
    description: "Punctuality is our promise. We value your time as much as you do.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock customer service ready to assist you anytime.",
  },
  {
    icon: BadgeDollarSign,
    title: "Competitive Pricing",
    description: "Premium service at transparent, fair prices with no hidden fees.",
  },
];

const WhyChooseUs = () => {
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
            Why <span className="gold-gradient-text">Choose Us</span>
          </h2>
          <div className="gold-divider" />
          <p className="section-subtitle">
            Discover what sets us apart as Dubai's most trusted limousine service
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="text-center group"
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-500">
                  <feature.icon className="w-9 h-9 text-primary" />
                </div>
                <div className="absolute inset-0 w-20 h-20 mx-auto rounded-2xl bg-primary/20 blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
              </div>
              <h3 className="text-lg font-bold font-serif mb-3">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
