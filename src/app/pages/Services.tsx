import { motion } from "motion/react";
import { Footer } from "../components/Footer";
import {
  Lightbulb,
  Monitor,
  Zap,
  Palette,
  Box,
  Building2,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Flag,
  Car,
  Printer,
  FileText,
  CreditCard,
  Store
} from "lucide-react";
import { Link } from "react-router";
import { useTracker } from "../../hooks/useTracker";
import retailSpace from "../../assets/previews/meghraj-1-preview.jpg";
import officeDesign from "../../assets/previews/socialpanga-1-preview.jpg";
import fbDesign from "../../assets/previews/safehouse-1-preview.jpg";
import residentialDesign from "../../assets/previews/paragon-2-preview.jpg";

export function Services() {
  useTracker("services");
  const services = [
    {
      icon: Store,
      title: "Retail Design",
      description: "We orchestrate engaging retail experiences that reflect your brand identity while maximizing product display and customer flow.",
      features: [
        "Brand Identity Integration",
        "Spatial Experience Mapping",
        "Custom Fixture Design",
        "Lighting & Display Optimization",
        "Turnkey Execution"
      ],
      image: retailSpace
    },
    {
      icon: Building2,
      title: "Office Interiors",
      description: "Elevate your corporate workspace with modern, ergonomic designs tailored to foster productivity and collaboration.",
      features: [
        "Space & Layout Planning",
        "Acoustic & Lighting Solutions",
        "Ergonomic Furniture Design",
        "Brand Integration",
        "End-to-End Build Out"
      ],
      image: officeDesign
    },
    {
      icon: Lightbulb,
      title: "F&B / Hospitality Design",
      description: "From concept to execution, we craft ambient, immersive dining and hospitality spaces that leave lasting impressions.",
      features: [
        "Thematic Conceptualization",
        "Seating & Capacity Planning",
        "Custom Bar & Counter Design",
        "Venting & Lighting Integration",
        "Material Sourcing & Build"
      ],
      image: fbDesign
    },
    {
      icon: Palette,
      title: "Residential Interiors",
      description: "Unlock your lifestyle with bespoke luxury interiors designed for comfort, function, and aesthetic perfection.",
      features: [
        "Personalized Concept Design",
        "3D Rendering & Visualization",
        "Premium Material Selection",
        "Custom Furniture Fabrication",
        "Flawless Execution"
      ],
      image: residentialDesign
    },
    {
      icon: Zap,
      title: "Commercial Execution",
      description: "Our dedicated construction and project management team handles large-scale commercial implementations with surgical precision.",
      features: [
        "General Contracting",
        "MEP (Mechanical, Electrical, Plum.)",
        "Civil & Structural Works",
        "Quality & Safety Control",
        "On-Time Project Delivery"
      ],
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80" // Commercial modern interior
    }
  ];

  const process = [
    {
      step: "01",
      title: "Consultation",
      description: "We discuss your needs, vision, and budget to create the perfect solution."
    },
    {
      step: "02",
      title: "Design",
      description: "Our team creates mockups and design proofs for your approval."
    },
    {
      step: "03",
      title: "Production",
      description: "We use state-of-the-art equipment to bring your design to life."
    },
    {
      step: "04",
      title: "Installation",
      description: "Professional installation services ensure perfect results."
    }
  ];

  return (
    <div className="min-h-screen bg-background font-jakarta">
      {/* Hero Section */}
      <section className="pt-40 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.15),transparent_70%)]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-3 px-6 py-2.5 glass rounded-full mb-8 font-outfit">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium uppercase tracking-widest text-primary">Masterclass Capabilities</span>
            </div>
            <h1 className="text-5xl md:text-7xl mb-8 text-white font-bold tracking-tight font-outfit">
              Comprehensive Interior Design <span className="text-primary italic font-light">&</span> Execution Focus
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed max-w-3xl mx-auto">
              From visionary concept to flawless installation, we provide end-to-end interior design and commercial construction services tailored to elevate your space.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 content-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`grid lg:grid-cols-2 gap-16 items-center group ${!isEven ? 'lg:flex-row-reverse' : ''}`}
                >
                  <div className={isEven ? '' : 'lg:order-2'}>
                    <div className="relative rounded-3xl overflow-hidden glass border-white/5 group-hover:border-primary/30 transition-all duration-700">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="w-full h-full"
                      >
                        <img
                          src={service.image}
                          alt={service.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-[500px] object-cover filter brightness-[0.85] group-hover:brightness-100 transition-all duration-700"
                        />
                      </motion.div>
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-black/20 to-transparent opacity-60"></div>
                      <div className="absolute top-6 left-6 w-16 h-16 bg-background/80 backdrop-blur-md border border-white/10 rounded-2xl flex items-center justify-center group-hover:border-primary/50 group-hover:bg-primary/20 transition-all duration-500">
                        <Icon className="w-8 h-8 text-primary shadow-primary/50" />
                      </div>
                    </div>
                  </div>

                  <div className={isEven ? '' : 'lg:order-1'}>
                    <h2 className="text-4xl md:text-5xl mb-6 font-bold text-white font-outfit tracking-tight group-hover:text-primary transition-colors duration-500">{service.title}</h2>
                    <p className="text-xl text-gray-400 font-light leading-relaxed mb-8">{service.description}</p>

                    <div className="space-y-4 mb-10">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-4">
                          <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-gray-300 font-light text-lg">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-3 px-8 py-4 glass text-white rounded-full font-medium hover:bg-primary hover:text-black hover:border-primary transition-all duration-300"
                    >
                      Request Consultation
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-card border-y border-white/5 relative overflow-hidden content-auto">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,175,55,0.05),transparent_70%)]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl mb-6 text-white font-outfit font-bold tracking-tight">Our Precision Process</h2>
            <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed">
              A streamlined, biological approach to deliver high-end bespoke results every time.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative group"
              >
                <div className="glass p-10 rounded-3xl border-white/5 hover:border-primary/50 transition-all duration-500 h-full relative z-10">
                  <div className="text-7xl font-bold text-white/5 group-hover:text-primary/20 transition-colors duration-500 mb-6 font-outfit">{item.step}</div>
                  <h3 className="text-2xl font-semibold mb-4 text-white group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-gray-400 font-light leading-relaxed">{item.description}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-[50%] -right-6 w-12 h-[2px] bg-gradient-to-r from-primary/50 to-transparent z-0"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden content-auto">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -transform-x-1/2 -transform-y-1/2 w-[800px] h-[800px] bg-primary rounded-full mix-blend-screen filter blur-[200px] opacity-10 animate-pulse"></div>
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="glass border border-white/10 rounded-[3rem] p-16 md:p-20 text-center relative overflow-hidden group hover:border-primary/30 transition-all duration-700"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <h2 className="text-5xl md:text-6xl text-white mb-8 font-bold font-outfit tracking-tight relative z-10">
              Ready to <span className="text-primary italic">Elevate</span> Your Brand?
            </h2>
            <p className="text-2xl text-gray-400 font-light mb-12 max-w-3xl mx-auto leading-relaxed relative z-10">
              Contact our experts today for a premium consultation. Let's engineer your vision into reality.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
              <Link
                to="/contact"
                className="px-10 py-5 bg-primary text-black rounded-full font-bold hover:bg-amber-400 shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:shadow-[0_0_50px_rgba(212,175,55,0.5)] transition-all duration-300 inline-flex items-center justify-center gap-3 text-lg"
              >
                Request Consultation
                <ArrowRight className="w-6 h-6" />
              </Link>
              <Link
                to="/portfolio"
                className="px-10 py-5 glass border-white/20 text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300 inline-flex items-center justify-center text-lg"
              >
                Explore Portfolio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
