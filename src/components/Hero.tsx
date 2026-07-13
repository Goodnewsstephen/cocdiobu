import { motion } from "motion/react";
import { Play, ArrowRight, Phone } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
      {/* Background with gradients/atmosphere */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-amber-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black to-transparent" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-amber-500 font-display uppercase tracking-[0.3em] text-sm font-semibold mb-6"
        >
          WELCOME HOME
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tighter mb-8 leading-[0.9]"
        >
          WELCOME TO <br /> CHURCH OF CHRIST <span className="text-amber-500">DIOBU</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-12 font-medium leading-relaxed"
        >
          A place of worship, faith, love, and spiritual growth where lives are transformed through the word of God
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="/#contact" className="group relative bg-white text-black px-8 py-4 rounded-full font-bold text-lg overflow-hidden transition-all duration-300 hover:pr-12 hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] hover:scale-105">
            <span className="relative z-10">Join Us This Sunday</span>
            <ArrowRight className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all" size={20} />
          </a>
          <a href="tel:08067600125" className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-amber-500/50 transition-all duration-300 backdrop-blur-sm">
            <Phone className="fill-amber-500 text-amber-500 group-hover:scale-110 transition-transform" size={20} />
            Speak With Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
