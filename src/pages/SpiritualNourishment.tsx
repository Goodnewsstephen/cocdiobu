import { motion } from "motion/react";
import { ArrowRight, Calendar, User } from "lucide-react";
import { Link } from "react-router-dom";
import { blogPosts } from "../data/blogPosts";

export default function SpiritualNourishment() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-24 md:pt-24 pb-16 md:pb-24 relative bg-black min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="bg-amber-600/20 text-amber-500 text-sm font-bold px-4 py-2 rounded-full uppercase tracking-widest border border-amber-500/20 mb-6 inline-block">
              Resources
            </span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            Spiritual <span className="text-amber-500 italic">Nourishment</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-neutral-400 text-lg max-w-2xl mx-auto"
          >
            Deepen your faith with our collection of gospel insights, spiritual thoughts, and reflections on walking with Christ.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="group cursor-pointer transition-all duration-500 hover:-translate-y-2 flex flex-col"
            >
              <Link to={`/blog/${post.slug}`} className="flex flex-col h-full">
                <div className="aspect-[16/10] rounded-3xl overflow-hidden mb-6 relative shadow-lg group-hover:shadow-[0_20px_40px_-10px_rgba(245,158,11,0.2)] transition-shadow duration-500">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    loading="lazy"
                    decoding="async"
                    width={800}
                    height={500}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-amber-600/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs text-neutral-500 mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} /> {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User size={14} /> {post.author}
                  </span>
                </div>

                <h3 className="text-2xl font-bold font-display mb-3 group-hover:text-amber-500 transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-neutral-400 mb-6 line-clamp-3 flex-grow">
                  {post.excerpt}
                </p>
                
                <span className="inline-flex items-center gap-2 text-sm font-bold group-hover:gap-3 transition-all mt-auto text-white">
                  Read Post <ArrowRight size={16} />
                </span>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
