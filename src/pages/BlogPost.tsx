import { motion } from "motion/react";
import { useParams, Link } from "react-router-dom";
import { blogPosts } from "../data/blogPosts";
import { Calendar, User, ArrowRight, ArrowLeft } from "lucide-react";

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);
  const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  if (!post) {
    return (
      <div className="min-h-screen pt-40 pb-20 flex flex-col items-center justify-center">
        <h1 className="text-4xl font-display font-bold mb-6">Post Not Found</h1>
        <Link to="/" className="text-amber-500 font-bold flex items-center gap-2 hover:gap-3 transition-all">
          <ArrowLeft size={20} /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-20 pb-16 md:pb-24 relative"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        
        {/* Post Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <Link to="/" className="inline-flex items-center gap-2 text-neutral-400 hover:text-amber-500 transition-colors mb-8 font-medium">
            <ArrowLeft size={16} /> Back to Articles
          </Link>

          <div className="mb-6">
            <span className="bg-amber-600/20 text-amber-500 text-sm font-bold px-4 py-2 rounded-full uppercase tracking-widest border border-amber-500/20">
              {post.category}
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-8 leading-[1.1]">
            {post.title}
          </h1>

          <div className="flex items-center gap-6 text-sm text-neutral-400 border-b border-white/10 pb-8">
            <span className="flex items-center gap-2">
              <Calendar size={18} className="text-amber-500" /> {post.date}
            </span>
            <span className="flex items-center gap-2">
              <User size={18} className="text-amber-500" /> {post.author}
            </span>
          </div>
        </motion.div>

        {/* Featured Image */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="aspect-video w-full rounded-[2rem] overflow-hidden mb-16 shadow-2xl relative"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
          <img 
            src={post.image} 
            alt={post.title} 
            loading="eager"
            decoding="async"
            width={1400}
            height={800}
            className="w-full h-full object-cover relative z-0"
          />
        </motion.div>

        {/* Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg leading-relaxed text-neutral-300 mb-24 [&>p]:mb-6 [&>h3]:text-3xl [&>h3]:text-white [&>h3]:font-display [&>h3]:font-bold [&>h3]:mt-12 [&>h3]:mb-6 [&>blockquote]:border-l-4 [&>blockquote]:border-amber-500 [&>blockquote]:bg-amber-500/5 [&>blockquote]:py-6 [&>blockquote]:px-8 [&>blockquote]:rounded-r-2xl [&>blockquote]:font-medium [&>blockquote]:italic [&>blockquote]:text-white [&>blockquote]:my-8"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <hr className="border-white/10 mb-20" />

        {/* More From Our Blog */}
        <div>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl font-display font-bold mb-12"
          >
            More From <span className="text-amber-500 italic">Our Blog</span>
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedPosts.map((relatedPost, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="group cursor-pointer transition-all duration-500 hover:-translate-y-2"
              >
                <Link to={`/blog/${relatedPost.slug}`} className="block">
                  <div className="aspect-[16/10] rounded-3xl overflow-hidden mb-6 relative shadow-lg group-hover:shadow-[0_20px_40px_-10px_rgba(245,158,11,0.2)] transition-shadow duration-500">
                    <img 
                      src={relatedPost.image} 
                      alt={relatedPost.title} 
                      loading="lazy"
                      decoding="async"
                      width={800}
                      height={500}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-amber-600/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full">
                        {relatedPost.category}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-neutral-500 mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} /> {relatedPost.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User size={14} /> {relatedPost.author}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold font-display mb-3 group-hover:text-amber-500 transition-colors line-clamp-2">
                    {relatedPost.title}
                  </h3>
                  <p className="text-neutral-400 mb-6 line-clamp-2 text-sm">
                    {relatedPost.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-bold group-hover:gap-3 transition-all text-white">
                    Read Post <ArrowRight size={16} />
                  </span>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
