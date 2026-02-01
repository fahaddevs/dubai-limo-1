import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "James Richardson",
    role: "Business Executive",
    content: "Exceptional service from start to finish. The chauffeur was professional, punctual, and the vehicle was immaculate. Highly recommended for corporate travel.",
    rating: 5,
  },
  {
    name: "Sarah Al-Maktoum",
    role: "Wedding Client",
    content: "Our wedding day was made even more special thanks to their stunning stretch limousine. The attention to detail was remarkable. A truly luxury experience.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Tourist from Singapore",
    content: "Best decision we made during our Dubai trip. The city tour was fantastic, and our driver knew all the best spots. Will definitely book again!",
    rating: 5,
  },
  {
    name: "Emma Thompson",
    role: "Frequent Traveler",
    content: "I use their airport transfer service regularly. Always on time, always clean, always professional. They've never let me down.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Client <span className="gold-gradient-text">Testimonials</span>
          </h2>
          <div className="gold-divider" />
          <p className="section-subtitle">
            Hear what our valued clients have to say about their experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="luxury-card p-8 relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/20" />
              
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center border border-primary/20">
                  <span className="text-lg font-bold font-serif text-primary">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="font-bold font-serif">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
