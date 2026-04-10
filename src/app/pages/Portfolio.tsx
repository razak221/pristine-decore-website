import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Footer } from "../components/Footer";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Sparkles, ArrowRight } from "lucide-react";
import { portfolio as portfolioStore } from "../../lib/db";
import { useTracker } from "../../hooks/useTracker";
import {
  BASE_PORTFOLIO_PROJECTS,
  buildPortfolioFilters,
  getPortfolioCategoryLabel,
} from "../data/portfolioProjects";

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [allProjects, setAllProjects] = useState(BASE_PORTFOLIO_PROJECTS);

  useTracker("portfolio");

  // Merge admin edits/additions/hidden from Supabase on mount
  useEffect(() => {
    (async () => {
      const [hiddenIds, defaultEdits, customProjects] = await Promise.all([
        portfolioStore.getHiddenIds(),
        portfolioStore.getDefaultEdits(),
        portfolioStore.getCustom(),
      ]);

      const defaults = BASE_PORTFOLIO_PROJECTS
        .filter(p => !hiddenIds.includes(p.id))
        .map(p => {
          const edit = defaultEdits[p.id];
          if (!edit) return p;
          return {
            ...p,
            title: edit.title || p.title,
            description: edit.description || p.description,
            category: edit.category || p.category,
          };
        });

      const custom = customProjects.map(p => ({
        id: p.id,
        title: p.title,
        category: p.category,
        image: p.image_url ?? "",
        description: p.description ?? "",
      }));

      setAllProjects([...defaults, ...custom]);
    })();
  }, []);

  const filters = buildPortfolioFilters(allProjects.map((project) => project.category));
  const filtered = activeFilter === "all"
    ? allProjects
    : allProjects.filter((p) => p.category === activeFilter);

  return (
    <div className="min-h-screen bg-background font-jakarta text-gray-400">
      {/* ── Hero ──────────────────────────────────────────── */}
      <section className="pt-40 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.12),transparent_55%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-3 px-6 py-2.5 glass rounded-full mb-8 shadow-[0_0_20px_rgba(212,175,55,0.15)]">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium uppercase tracking-widest text-primary">Our Masterpieces</span>
            </div>
            <h1 className="text-5xl md:text-7xl mb-8 text-white font-bold tracking-tight font-outfit">
              Our Work Speaks{" "}
              <span className="text-primary italic font-light">Volumes</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed max-w-3xl mx-auto">
              Browse through our portfolio of successful projects and witness the premium craftsmanship that sets us apart.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Filter Bar ────────────────────────────────────── */}
      <div className="py-8 bg-background/80 backdrop-blur-xl border-b border-white/5 sticky top-[72px] md:top-[88px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`px-7 py-2.5 rounded-full font-medium transition-all duration-300 text-sm tracking-wide ${
                  activeFilter === f.id
                    ? "bg-primary text-black shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                    : "glass text-gray-400 hover:text-white hover:bg-white/10"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Gallery Grid ──────────────────────────────────── */}
      <section className="py-24 content-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.04, ease: "easeOut" }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-3xl border border-white/5 group-hover:border-primary/50 transition-all duration-700 h-[26rem] bg-card">
                  {/* Image */}
                  <div className="absolute inset-0 overflow-hidden">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover brightness-75 group-hover:brightness-100 group-hover:scale-110 transition-all duration-700"
                    />
                  </div>
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  {/* Text */}
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="w-10 h-[3px] bg-primary mb-4 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-full" />
                    <h3 className="text-2xl font-bold text-white mb-2 font-outfit group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm font-light leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {project.description}
                    </p>
                  </div>
                  {/* Category badge */}
                  <div className="absolute top-5 right-5 px-3 py-1 glass rounded-full text-primary text-xs font-medium uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {getPortfolioCategoryLabel(project.category)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 glass rounded-3xl mt-10 border border-white/5">
              <p className="text-xl text-gray-400 font-light">No projects found in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* ── Stats Bar ─────────────────────────────────────── */}
      <section className="py-24 bg-card border-y border-white/5 relative overflow-hidden content-auto">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(212,175,55,0.08),transparent_60%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { value: "500+", label: "Projects Completed" },
              { value: "500+",    label: "Happy Clients" },
              { value: "35+",     label: "Years Experience" },
              { value: "99%",     label: "Satisfaction Rate" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group"
              >
                <div className="text-5xl md:text-6xl font-bold text-transparent bg-gradient-to-br from-white via-amber-100 to-primary bg-clip-text mb-4 font-outfit">
                  {s.value}
                </div>
                <div className="text-gray-400 text-sm font-medium uppercase tracking-widest group-hover:text-primary transition-colors duration-300">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden content-auto">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.06),transparent_65%)]" />
        <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-outfit tracking-tight">
              Ready to Create Something{" "}
              <span className="text-primary italic font-light">Extraordinary?</span>
            </h2>
            <p className="text-xl text-gray-400 font-light mb-10 leading-relaxed">
              Let's collaborate on a project that will elevate your brand to world-class standards.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-3 px-10 py-5 bg-primary text-black rounded-full font-bold text-lg hover:bg-amber-400 transition-all duration-300 shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_50px_rgba(212,175,55,0.6)]"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
