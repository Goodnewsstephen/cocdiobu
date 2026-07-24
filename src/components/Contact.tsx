import { motion } from "motion/react";
import { Phone, Mail, MapPin, Send, Clock } from "lucide-react";
import { useState, type FormEvent } from "react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch (error) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Contact <span className="text-amber-500 italic">Us</span></h2>
            <p className="text-neutral-400 text-lg mb-12 max-w-md">
              We would love to hear from you. Reach out for prayer requests, counseling, inquiries, or fellowship opportunities.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center shrink-0 text-amber-500">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-1">Phone</h4>
                  <a href="tel:08067600125" className="text-xl font-medium hover:text-amber-500 transition-colors">08067600125</a>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center shrink-0 text-amber-500">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-1">Email</h4>
                  <a href="mailto:churchofchristdiobu@gmail.com" className="text-xl font-medium hover:text-amber-500 transition-colors">churchofchristdiobu@gmail.com</a>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center shrink-0 text-amber-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-1">Address</h4>
                  <p className="text-xl font-medium">37/39 obaziolu street, mile 3 diobu, Port Harcourt, Rivers State, Nigeria</p>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-neutral-900/50 border border-white/5 transition-all duration-500 hover:-translate-y-2 hover:border-amber-500/30 hover:shadow-[0_10px_40px_-10px_rgba(245,158,11,0.15)] group">
              <h3 className="text-2xl font-bold font-display mb-6 flex items-center gap-2">
                <Clock className="text-amber-500" size={24} /> Service Times
              </h3>
              <ul className="space-y-4">
                <li className="flex justify-between items-center pb-4 border-b border-white/5">
                  <span className="text-neutral-400">Sunday Service</span>
                  <span className="font-bold">9:00 AM</span>
                </li>
                <li className="flex justify-between items-center pb-4 border-b border-white/5">
                  <span className="text-neutral-400">Wednesday Bible Study</span>
                  <span className="font-bold">6:00 PM</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-neutral-400">Prayer Devotion</span>
                  <span className="font-bold">6:00 PM</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="bg-neutral-900 p-8 md:p-12 rounded-[3rem] border border-white/5 shadow-2xl relative transition-all duration-500 hover:shadow-[0_20px_60px_-15px_rgba(245,158,11,0.2)] hover:border-amber-500/20"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Send size={120} />
            </div>
            
            <h3 className="text-3xl font-display font-bold mb-8 relative z-10">Send a <span className="text-amber-500">Message</span></h3>
            
            <form action="https://formspree.io/f/xjgzbljr" method="POST" onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="space-y-2">
                <label className="text-sm font-bold text-neutral-500 uppercase tracking-widest px-1">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  id="name"
                  placeholder="John Emmanuel" 
                  autoComplete="name"
                  className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-amber-500 transition-colors text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-500 uppercase tracking-widest px-1">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    id="email"
                    placeholder="john@example.com" 
                    autoComplete="email"
                    className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-amber-500 transition-colors text-white"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-500 uppercase tracking-widest px-1">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    id="phone"
                    placeholder="08067600123" 
                    autoComplete="tel"
                    className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-amber-500 transition-colors text-white"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-neutral-500 uppercase tracking-widest px-1">Message</label>
                <textarea 
                  name="message"
                  id="message"
                  rows={4}
                  placeholder="How can we help you?" 
                  className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-amber-500 transition-colors text-white resize-none"
                  required
                ></textarea>
              </div>

              {status === "success" && (
                <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium text-center">
                  Thank you! Your message has been sent successfully.
                </div>
              )}

              {status === "error" && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium text-center">
                  Oops! There was a problem submitting your form.
                </div>
              )}

              <button 
                type="submit"
                disabled={status === "submitting"}
                className="w-full bg-amber-600 hover:bg-amber-500 text-white font-bold py-5 rounded-2xl shadow-xl shadow-amber-900/20 transform transition-all duration-300 active:scale-95 flex items-center justify-center gap-3 group hover:shadow-[0_0_40px_rgba(245,158,11,0.4)] disabled:opacity-75 disabled:cursor-not-allowed"
              >
                {status === "submitting" ? "Sending..." : "Send Message"}
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
