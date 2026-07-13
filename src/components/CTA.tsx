import { motion } from "motion/react";
import { ArrowRight, Calendar, Mail } from "lucide-react";

export function CTASection() {
  return (
    <section id="contact" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-amber-600 to-amber-900 rounded-[3rem] p-12 md:p-20 overflow-hidden relative">
          {/* Abstract circles */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-black/20 rounded-full blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
                Ready to find <br /> your <span className="italic">spiritual home?</span>
              </h2>
              <p className="text-white/80 text-lg mb-10 max-w-md">
                We'd love to meet you. Join us this Sunday or send us a message if you have any questions.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-black px-8 py-4 rounded-full font-bold flex items-center gap-2 transition-all duration-300 hover:bg-neutral-100 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:-translate-y-1">
                  Contact Us <Mail size={20} />
                </button>
                <button className="bg-black/20 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-black/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                  View Events <Calendar size={20} />
                </button>
              </div>
            </div>
            
            <div className="bg-black/20 backdrop-blur-xl border border-white/10 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-6">Service Times</h3>
              <ul className="space-y-4">
                <li className="flex justify-between items-center pb-4 border-b border-white/10">
                  <span className="text-white/60">Sunday Morning</span>
                  <span className="font-bold">9:00 AM</span>
                </li>
                <li className="flex justify-between items-center pb-4 border-b border-white/10">
                  <span className="text-white/60">Sunday Evening</span>
                  <span className="font-bold">5:00 PM</span>
                </li>
                <li className="flex justify-between items-center pb-4 border-b border-white/10">
                  <span className="text-white/60">Wednesday Bible Study</span>
                  <span className="font-bold">6:00 PM</span>
                </li>
              </ul>
              <p className="mt-6 text-sm text-amber-200/80 italic font-medium">
                * All services held at our Diobu Sanctuary.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StickyCTA() {
  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-8 right-8 z-[100] w-fit"
    >
      <a href="/#contact" className="bg-white text-black shadow-2xl shadow-amber-500/20 px-8 py-4 rounded-full font-extrabold text-lg flex items-center gap-3 active:scale-95 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] group">
        <span>Plan Your Visit</span>
        <div className="bg-amber-500 text-white p-1 rounded-full group-hover:translate-x-1 transition-transform">
          <ArrowRight size={20} />
        </div>
      </a>
    </motion.div>
  );
}
