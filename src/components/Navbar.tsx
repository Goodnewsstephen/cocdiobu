import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import churchLogo from '../img2/1783501262883.jpg';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (location.pathname !== '/') {
        setActiveSection('');
        return;
      }

      const sections = ['about', 'values', 'gallery', 'blog', 'contact'];
      let current = '';

      if (window.scrollY < 100) {
        setActiveSection('home');
        return;
      }

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 250 && rect.bottom >= 250) {
            current = section;
            break;
          }
        }
      }

      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    setTimeout(handleScroll, 100);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <a href="/#hero" className="flex items-center gap-3 text-white group">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-amber-500/40 bg-neutral-900 shadow-lg shadow-amber-500/10">
              <img
                src={churchLogo}
                alt="Church of Christ Diobu logo"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xl font-display font-bold tracking-tight group-hover:text-amber-500 transition-colors">
              COC DIOBU
            </span>
          </a>

          <div className="hidden lg:flex items-center space-x-8">
            
              href="/#hero"
              className="relative text-sm font-medium hover:text-amber-500 transition-colors py-1 group"
            >
              Home
              <span
                className={`absolute left-0 bottom-0 w-full h-[2px] bg-amber-500 transition-transform duration-300 origin-left ${(location.pathname === '/' && activeSection === '') || activeSection === 'home' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
              ></span>
            </a>
            
              href="/#about"
              className="relative text-sm font-medium hover:text-amber-500 transition-colors py-1 group"
            >
              About Us
              <span
                className={`absolute left-0 bottom-0 w-full h-[2px] bg-amber-500 transition-transform duration-300 origin-left ${activeSection === 'about' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
              ></span>
            </a>
            
              href="/#values"
              className="relative text-sm font-medium hover:text-amber-500 transition-colors py-1 group"
            >
              Values
              <span
                className={`absolute left-0 bottom-0 w-full h-[2px] bg-amber-500 transition-transform duration-300 origin-left ${activeSection === 'values' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
              ></span>
            </a>
            
              href="/#gallery"
              className="relative text-sm font-medium hover:text-amber-500 transition-colors py-1 group"
            >
              Gallery
              <span
                className={`absolute left-0 bottom-0 w-full h-[2px] bg-amber-500 transition-transform duration-300 origin-left ${activeSection === 'gallery' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
              ></span>
            </a>
            
              href="/#blog"
              className="relative text-sm font-medium hover:text-amber-500 transition-colors py-1 group"
            >
              Blog
              <span
                className={`absolute left-0 bottom-0 w-full h-[2px] bg-amber-500 transition-transform duration-300 origin-left ${activeSection === 'blog' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
              ></span>
            </a>
            
              href="/#contact"
              className="relative text-sm font-medium hover:text-amber-500 transition-colors py-1 group"
            >
              Contact Us
              <span
                className={`absolute left-0 bottom-0 w-full h-[2px] bg-amber-500 transition-transform duration-300 origin-left ${activeSection === 'contact' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
              ></span>
            </a>
            
              href="/#contact"
              className="bg-amber-600 hover:bg-amber-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all"
            >
              Join Us
            </a>
          </div>

          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white bg-neutral-900 p-2 rounded-md relative w-10 h-10 focus:outline-none flex items-center justify-center border border-white/10 hover:bg-neutral-800 transition-colors"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isOpen ? (
                  <motion.div
                    key="x"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.3 }}
                    className="absolute"
                  >
                    <X size={24} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ opacity: 0, rotate: 90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -90 }}
                    transition={{ duration: 0.3 }}
                    className="absolute"
                  >
                    <Menu size={24} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden fixed top-0 right-0 bottom-0 w-72 bg-black border-l border-white/10 shadow-2xl z-50 flex flex-col"
            >
              <div className="flex justify-end p-6">
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:text-amber-500 transition-colors"
                >
                  <X size={28} />
                </button>
              </div>
              <div className="flex flex-col px-8 py-4 space-y-8 flex-1 justify-center -mt-20">
                
                  href="/#hero"
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-display font-medium hover:text-amber-500 transition-colors transform hover:translate-x-2 duration-300"
                >
                  Home
                </a>
                
                  href="/#about"
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-display font-medium hover:text-amber-500 transition-colors transform hover:translate-x-2 duration-300"
                >
                  About Us
                </a>
                
                  href="/#values"
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-display font-medium hover:text-amber-500 transition-colors transform hover:translate-x-2 duration-300"
                >
                  Values
                </a>
                
                  href="/#gallery"
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-display font-medium hover:text-amber-500 transition-colors transform hover:translate-x-2 duration-300"
                >
                  Gallery
                </a>
                
                  href="/#blog"
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-display font-medium hover:text-amber-500 transition-colors transform hover:translate-x-2 duration-300"
                >
                  Blog
                </a>
                
                  href="/#contact"
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-display font-medium hover:text-amber-500 transition-colors transform hover:translate-x-2 duration-300"
                >
                  Contact Us
                </a>
                <div className="pt-8 border-t border-white/10">
                  
                    href="/#contact"
                    onClick={() => setIsOpen(false)}
                    className="block w-full bg-amber-600 text-white px-5 py-4 rounded-full text-xl font-semibold text-center hover:bg-amber-700 transition-colors"
                  >
                    Join Us
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}