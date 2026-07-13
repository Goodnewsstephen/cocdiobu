import { motion } from "motion/react";
import { Users, Heart, BookOpen, Music, Shield, MapPin } from "lucide-react";

const features = [
  {
    icon: <Users className="text-amber-500" size={32} />,
    title: "Weekly Fellowship",
    description: "Join our vibrant community every Sunday for worship and midweek for Bible study. We grow together in love."
  },
  {
    icon: <Heart className="text-amber-500" size={32} />,
    title: "Supportive Care",
    description: "Life happens, and we are here for you. Our care teams provide spiritual and practical support to those in need."
  },
  {
    icon: <BookOpen className="text-amber-500" size={32} />,
    title: "Biblical Truth",
    description: "We are committed to the sound teaching of God's word, helping every member understand their divine purpose."
  },
  {
    icon: <Music className="text-amber-500" size={32} />,
    title: "Soulful Worship",
    description: "Experience the power of a cappella singing, lifting our spirits and voices to the Creator in harmony."
  },
  {
    icon: <Shield className="text-amber-500" size={32} />,
    title: "Youth Ministry",
    description: "Empowering the next generation with strong foundations and a safe space to explore their faith."
  },
  {
    icon: <MapPin className="text-amber-500" size={32} />,
    title: "Local Outreach",
    description: "Diobu is our home. We actively work to improve our community through various service initiatives."
  }
];

export default function Features() {
  return (
    <section id="values" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            Why <span className="text-amber-500 italic">Worship With Us</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-neutral-400 text-lg max-w-2xl mx-auto"
          >
            Experience a welcoming community centered on faith, worship, biblical teaching, prayer, and genuine fellowship in Christ.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="group p-8 rounded-3xl bg-neutral-900/50 border border-white/5 hover:border-amber-500/30 transition-all duration-500 hover:bg-neutral-900 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(245,158,11,0.15)]"
            >
              <div className="mb-6 p-4 w-fit rounded-2xl bg-amber-500/10 transform transition-all duration-500 group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-amber-500/20">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold font-display mb-4">{feature.title}</h3>
              <p className="text-neutral-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
