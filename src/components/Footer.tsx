import { Cross, Facebook, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-neutral-950 pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <a href="/#hero" className="flex items-center mb-6 hover:text-amber-500 transition-colors">
              <Cross className="text-amber-500 mr-2" size={32} />
              <span className="text-xl font-display font-bold">COC DIOBU</span>
            </a>
            <p className="text-neutral-500 mb-8 max-w-xs">
              A community of Christ following believers dedicated to living out the gospel in Port Harcourt and beyond.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/profile.php?id=61584981982625" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full border border-white/10 hover:bg-white/5 text-neutral-400 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://vm.tiktok.com/ZS9YLPmmojBuW-XocHg/" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full border border-white/10 hover:bg-white/5 text-neutral-400 hover:text-white transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 2.78-1.15 5.54-3.33 7.31-1.9 1.53-4.32 2.15-6.68 1.76-2.58-.45-4.81-2.12-5.91-4.49-1.16-2.52-1.04-5.59.34-7.98 1.4-2.42 3.86-4.04 6.64-4.39 1.05-.12 2.11-.08 3.16-.01V13.1c-.24-.03-.49-.05-.73-.04-1.46.04-2.88.75-3.7 1.95-.91 1.34-1.04 3.14-.36 4.62.66 1.46 2.06 2.45 3.63 2.61 1.48.14 3.01-.2 4.12-1.19 1.33-1.19 1.87-2.98 1.83-4.78-.05-3.69-.03-7.39-.03-11.08-.01-1.74-.01-3.48-.02-5.23L12.525.02Z"/>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Explore</h4>
            <ul className="space-y-4 text-neutral-500">
              <li><a href="/#hero" className="hover:text-amber-500 transition-colors">Home</a></li>
              <li><a href="/#about" className="hover:text-amber-500 transition-colors">About Us</a></li>
              <li><a href="/#values" className="hover:text-amber-500 transition-colors">Values</a></li>
              <li><a href="/#gallery" className="hover:text-amber-500 transition-colors">Gallery</a></li>
              <li><a href="/#blog" className="hover:text-amber-500 transition-colors">Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Resources</h4>
            <ul className="space-y-4 text-neutral-500">
              <li><Link to="/spiritual-nourishment" className="hover:text-amber-500 transition-colors">Spiritual Nourishment</Link></li>
              <li><a href="/#contact" className="hover:text-amber-500 transition-colors">Plan Your Visit</a></li>
              <li><Link to="/privacy-policy" className="hover:text-amber-500 transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-6 text-neutral-500">
              <li className="flex gap-3">
                <MapPin className="text-amber-500 shrink-0" size={20} />
                <span>37/39 obaziolu street, mile 3 diobu, Port Harcourt, Rivers State, Nigeria</span>
              </li>
              <li className="flex gap-3">
                <Phone className="text-amber-500 shrink-0" size={20} />
                <span>08067600125</span>
              </li>
              <li className="flex gap-3">
                <Mail className="text-amber-500 shrink-0" size={20} />
                <a href="mailto:churchofchristdiobu@gmail.com" className="hover:text-amber-500 transition-colors">churchofchristdiobu@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-neutral-600 text-sm">
            © {new Date().getFullYear()} Church of Christ Diobu. All rights reserved.
          </p>
          <p className="text-neutral-600 text-sm">
            Built with faith in Port Harcourt.
          </p>
        </div>
      </div>
    </footer>
  );
}
