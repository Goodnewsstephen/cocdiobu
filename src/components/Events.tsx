import { motion } from "motion/react";
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";

const mainEvents = [
  {
    title: "Sunday Worship Experience",
    time: "9:00 AM",
    date: "Every Sunday",
    description: "Join us for our main congregational worship service.",
    type: "Weekly"
  },
  {
    title: "Bible Seminar",
    time: "5:00 PM",
    date: "May 25",
    description: "Deep dive into the scriptures with our elders.",
    type: "Special"
  },
  {
    title: "Community Outreach Program",
    time: "10:00 AM",
    date: "June 2",
    description: "Serving our neighbors in the Diobu community.",
    type: "Outreach"
  },
  {
    title: "Bible Study & Prayer Meeting",
    time: "5:00 PM",
    date: "Every Wednesday",
    description: "Mid-week spiritual nourishment and collective prayer.",
    type: "Weekly"
  },
  {
    title: "Annual Thanksgiving Service",
    time: "9:00 AM",
    date: "First Sunday of the month",
    description: "A special day of gratitude and testimony.",
    type: "Monthly"
  }
];

export default function Events() {
  return (
    <section id="events" className="py-16 md:py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            Upcoming <span className="text-amber-500 italic">Events</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-neutral-400 text-lg max-w-2xl mx-auto"
          >
            Stay connected with all church programs, worship services, conferences, fellowship gatherings, and outreach activities.
          </motion.p>
        </div>

        <div className="space-y-6">
          {mainEvents.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-neutral-900/40 border border-white/5 hover:border-amber-500/30 rounded-[2rem] p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-all hover:bg-neutral-900"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full">
                    {event.type}
                  </span>
                  <div className="flex items-center gap-1.5 text-neutral-500 text-sm">
                    <Calendar size={14} />
                    <span>{event.date}</span>
                  </div>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold font-display mb-2 group-hover:text-amber-500 transition-colors">
                  {event.title}
                </h3>
                <p className="text-neutral-400 max-w-xl">
                  {event.description}
                </p>
              </div>

              <div className="flex flex-col md:items-end gap-4 w-full md:w-auto">
                <div className="flex items-center gap-2 text-white font-mono bg-white/5 px-4 py-2 rounded-xl border border-white/10">
                  <Clock size={16} className="text-amber-500" />
                  {event.time}
                </div>
                <button className="flex items-center gap-2 text-sm font-bold text-neutral-300 hover:text-white transition-colors">
                  Learn More <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
