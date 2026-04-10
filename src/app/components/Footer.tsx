import { Link } from "react-router";
import logoImg from "../../assets/logo.png";
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin, ArrowUp, MessageSquare } from "lucide-react";


function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background relative text-gray-400 overflow-hidden">
      {/* Gradient divider at top */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.05),transparent_50%)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <img
                src={logoImg}
                alt="Pristine Decore Logo"
                width={320}
                height={112}
                loading="lazy"
                decoding="async"
                className="h-20 md:h-28 w-auto object-contain transition-transform group-hover:scale-105"
              />
            </Link>
            <p className="text-sm mb-8 text-gray-400 font-light leading-relaxed">
              Premium interior design and execution for residential, retail, and commercial spaces. Elevating lifestyles through design.
            </p>
            <div className="flex gap-3">
              <a
                href="https://wa.me/919845302888"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white hover:text-white transition-all duration-300 border border-white/10"
                style={{ background: "linear-gradient(135deg,#25d366,#128c4c)", borderColor: "rgba(37,211,102,0.3)" }}
                title="Chat on WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white hover:text-black hover:bg-primary border border-white/10 hover:border-primary transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white hover:text-black hover:bg-primary border border-white/10 hover:border-primary transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white hover:text-black hover:bg-primary border border-white/10 hover:border-primary transition-all duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-3 text-sm font-light">
              <li><Link to="/" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-primary/30 group-hover:bg-primary transition-colors"></span>Home</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-primary/30 group-hover:bg-primary transition-colors"></span>Services</Link></li>
              <li><Link to="/portfolio" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-primary/30 group-hover:bg-primary transition-colors"></span>Portfolio</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-primary/30 group-hover:bg-primary transition-colors"></span>About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-primary/30 group-hover:bg-primary transition-colors"></span>Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Our Services</h3>
            <ul className="space-y-3 text-sm font-light">
              <li><Link to="/services" className="text-gray-400 hover:text-primary transition-colors">Retail Store Design</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-primary transition-colors">Office Interiors</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-primary transition-colors">F&B / Hospitality Design</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-primary transition-colors">Residential Interiors</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-primary transition-colors">Commercial Execution</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contact Us</h3>
            <ul className="space-y-5 text-sm font-light">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary" />
                <span className="text-gray-400">3rd Block, Swami Narayani Clinic Road,<br />HBR Layout, Bengaluru - 560043,<br />Karnataka, India</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary" />
                <div className="flex flex-col gap-2 text-gray-400">
                  <a href="tel:+919845302888" className="hover:text-primary transition-colors">+91-98453 02888</a>
                  
                  
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 text-primary" />
                <div className="flex flex-col gap-1">
                  <a href="mailto:pristinedecorblr@gmail.com" className="text-gray-400 hover:text-primary transition-colors">pristinedecorblr@gmail.com</a>
                  <a href="mailto:decorepristine@gmail.com" className="text-gray-400 hover:text-primary transition-colors">decorepristine@gmail.com</a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-12 border-t border-white/5 text-sm font-light text-gray-500">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; {currentYear} Pristine Decore. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <span className="text-gray-600 text-xs uppercase tracking-widest">HBR Layout, Bangalore - 560043, Karnataka</span>
              <div className="flex gap-6">
                <Link to="/" className="hover:text-primary transition-colors">Privacy Policy</Link>
                <Link to="/" className="hover:text-primary transition-colors">Terms of Service</Link>
              </div>
              {/* Back to top */}
              <button
                onClick={scrollToTop}
                className="w-9 h-9 glass rounded-full flex items-center justify-center hover:bg-primary hover:text-black hover:border-primary border border-white/10 transition-all duration-300"
                title="Back to top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
