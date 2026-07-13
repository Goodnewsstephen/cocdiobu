import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    text: "I found a true family here. When I moved to Port Harcourt, COC Diobu became my home away from home. The love is real.",
    author: "Deacon Douglas Ehefia",
    role: "Deacon"
  },
  {
    text: "The sound teaching of the gospel has transformed my life. I finally understand my purpose in God's kingdom.",
    author: "Sis. Joy Iluman",
    role: "Member"
  },
  {
    text: "The youth programs here are incredible. My children have grown so much in their faith and character.",
    author: "Bro. Benedict Peters",
    role: "Parent"
  },
  {
    text: "Being part of this community has strengthened my faith in ways I never imagined. The fellowship here is truly inspiring and uplifting.",
    author: "Sis Meekness Udoka",
    role: "Member"
  },
  {
    text: "Serving in the church has brought so much joy into my life. We are united in Christ and dedicated to lifting each other up.",
    author: "Deacon Emue Godgift",
    role: "Deacon"
  },
  {
    text: "The welcoming spirit and sincere worship at COC Diobu make every Sunday a blessing. It is wonderful to grow spiritually alongside such loving brethren.",
    author: "Bro Goodnews Stephen",
    role: "Member"
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(next, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 md:py-24 bg-neutral-950 relative overflow-hidden">
      {/* Decorative dots */}
      <div className="absolute top-0 right-0 p-20 opacity-10">
        <div className="grid grid-cols-6 gap-4">
          {[...Array(36)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          <Quote size={60} className="text-amber-500/20 mb-8" />
          <h2 className="text-4xl md:text-5xl font-display font-bold">Voices of our <span className="italic text-amber-500">Community</span></h2>
        </div>

        <div className="relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <p className="text-2xl md:text-3xl font-medium leading-relaxed italic mb-10 text-neutral-200">
                "{testimonials[index].text}"
              </p>
              <div>
                <h4 className="text-xl font-bold font-display">{testimonials[index].author}</h4>
                <p className="text-neutral-500 text-sm">{testimonials[index].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center items-center gap-6 mt-12">
          <button 
            onClick={prev}
            className="p-3 rounded-full border border-white/10 hover:bg-white/5 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <div 
                key={i} 
                className={`w-2 h-2 rounded-full transition-all duration-300 ${i === index ? 'w-8 bg-amber-500' : 'bg-neutral-800'}`} 
              />
            ))}
          </div>
          <button 
            onClick={next}
            className="p-3 rounded-full border border-white/10 hover:bg-white/5 transition-colors"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}
