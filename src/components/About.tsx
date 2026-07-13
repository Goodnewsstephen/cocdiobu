import { motion } from "motion/react";
import { Target, Eye, Heart } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-neutral-900/30 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-amber-500/5 blur-[100px] rounded-full -translate-x-1/2 -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">
              We are a <span className="text-amber-500 italic">Christ-Centered</span> Community
            </h2>
            <div className="space-y-6 text-lg text-neutral-400 leading-relaxed">
              <p>
                Church of Christ Diobu is a Christ-centered community committed to sharing the Gospel, strengthening believers, and serving people with love and compassion.
              </p>
              <p>
                We are dedicated to creating an environment where individuals and families can grow spiritually, build meaningful relationships, and experience the presence of God.
              </p>
              <p className="border-l-4 border-amber-500 pl-6 italic text-white py-2">
                "Our mission is to lead people closer to Christ through worship, prayer, Bible teaching, fellowship, and community outreach."
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="p-8 rounded-[2rem] bg-black border border-white/5 transition-all duration-500 hover:border-amber-500/20 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(245,158,11,0.15)] group"
            >
              <div className="mb-6 flex items-center gap-4">
                <div className="p-3 bg-amber-500/10 rounded-2xl text-amber-500 transform transition-all duration-500 group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-amber-500/20">
                  <Target size={28} />
                </div>
                <h3 className="text-2xl font-bold font-display uppercase tracking-wider">Mission Statement</h3>
              </div>
              <p className="text-neutral-400 text-lg">
                To spread the love and message of Jesus Christ while building a strong community of faith, hope, and service.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="p-8 rounded-[2rem] bg-black border border-white/5 transition-all duration-500 hover:border-amber-500/20 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(245,158,11,0.15)] group"
            >
              <div className="mb-6 flex items-center gap-4">
                <div className="p-3 bg-amber-500/10 rounded-2xl text-amber-500 transform transition-all duration-500 group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-amber-500/20">
                  <Eye size={28} />
                </div>
                <h3 className="text-2xl font-bold font-display uppercase tracking-wider">Vision Statement</h3>
              </div>
              <p className="text-neutral-400 text-lg">
                To raise faithful believers who impact lives, transform communities, and reflect the character of Christ.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
