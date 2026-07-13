import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';

const imageModules = import.meta.glob('../img2/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
});

const galleryImages = Object.values(imageModules);

export default function Gallery() {
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [orderedImages, setOrderedImages] = useState<string[]>([]);
  const itemsPerPage = 8;
  const totalPages = Math.ceil(orderedImages.length / itemsPerPage);

  useEffect(() => {
    const loadImages = async () => {
      const imagesWithRatio = await Promise.all(
        galleryImages.map(
          (src) =>
            new Promise<{ src: string; ratio: number }>((resolve) => {
              const img = new Image();
              img.onload = () =>
                resolve({
                  src: src as string,
                  ratio: img.naturalWidth / img.naturalHeight,
                });
              img.onerror = () => resolve({ src: src as string, ratio: 1 });
              img.src = src as string;
            }),
        ),
      );

      const sorted = [...imagesWithRatio]
        .sort((a, b) => b.ratio - a.ratio)
        .map((item) => item.src);

      setOrderedImages(sorted);
      setCurrentPage(0);
    };

    loadImages();
  }, []);

  const nextPage = () => {
    if (totalPages === 0) return;
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    if (totalPages === 0) return;
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const currentImages = orderedImages.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage,
  );

  return (
    <section
      id="gallery"
      className="py-16 md:py-24 bg-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold mb-4"
            >
              Our <span className="text-amber-500 italic">Gallery</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.1,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-neutral-400 text-lg max-w-xl"
            >
              Moments of worship, fellowship, and community service captured in
              pictures.
            </motion.p>
          </div>

          {/* Navigation Controls */}
          <div className="flex gap-4">
            <button
              onClick={prevPage}
              disabled={totalPages <= 1}
              className="p-3 rounded-full border border-white/10 hover:bg-white/5 transition-colors group disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft
                size={24}
                className="group-hover:-translate-x-1 transition-transform"
              />
            </button>
            <button
              onClick={nextPage}
              disabled={totalPages <= 1}
              className="p-3 rounded-full border border-white/10 hover:bg-white/5 transition-colors group disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight
                size={24}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </div>
        </div>

        <div className="relative min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
            >
              {currentImages.map((src, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="aspect-square rounded-2xl overflow-hidden group relative cursor-pointer"
                  onClick={() => setSelectedImage(src)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setSelectedImage(src);
                    }
                  }}
                >
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10 flex items-end justify-end p-4">
                    <div className="w-10 h-10 rounded-full bg-amber-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                      <Plus size={20} />
                    </div>
                  </div>
                  <img
                    src={src}
                    alt={`Gallery image ${index + 1}`}
                    loading="lazy"
                    decoding="async"
                    width={800}
                    height={800}
                    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center items-center gap-3 mt-12">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === currentPage
                  ? 'w-8 bg-amber-500'
                  : 'w-2 bg-neutral-800 hover:bg-neutral-600'
              }`}
              aria-label={`Go to page ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X size={24} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              src={selectedImage}
              alt="Enlarged gallery view"
              loading="eager"
              decoding="async"
              width={1400}
              height={1400}
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
