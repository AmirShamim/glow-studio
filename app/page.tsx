'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Gem,
  Menu,
  X,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  MapPin,
  Star,
  Scissors,
  Palette,
  Flower2,
  Hand,
  Pipette,
  Droplets,
  ShieldCheck,
  Users,
  Clock,
  MessageCircle,
  Phone,
} from 'lucide-react';
import Image from 'next/image';

const fadeUp: any = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

const staggerContainer: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export default function GlowStudio() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden text-zinc-400 bg-[#050510] font-sans">
      {/* 1. AMBIENT BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Orbs */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.2)_0%,transparent_70%)] blur-[120px] animate-orb-drift-1" />
        <div className="absolute top-[40%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.15)_0%,transparent_70%)] blur-[140px] animate-orb-drift-2" />
        <div className="absolute bottom-[-20%] left-[20%] w-[70vw] h-[70vw] rounded-full bg-[radial-gradient(circle_at_center,rgba(217,70,239,0.15)_0%,transparent_70%)] blur-[130px] animate-orb-drift-3" />
        
        {/* Dot Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />
        
        {/* Noise Texture */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
      </div>

      {/* 2. NAVBAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          isScrolled
            ? 'bg-white/[0.04] backdrop-blur-xl border-white/[0.06]'
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 text-zinc-100">
            <Gem className="w-6 h-6 text-pink-500" />
            <span className="font-playfair font-bold italic text-xl tracking-wide">Glow Studio</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-300">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#menu" className="hover:text-white transition-colors">Menu</a>
            <a href="#packages" className="hover:text-white transition-colors">Packages</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
          </nav>

          <div className="hidden md:block">
            <button className="h-10 px-6 rounded-full bg-white/[0.03] border border-white/[0.06] text-zinc-100 text-sm font-medium hover:bg-white/[0.08] hover:border-white/[0.12] transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:shadow-[inset_0_0_20px_rgba(255,255,255,0.04),0_0_20px_rgba(236,72,153,0.15)]">
              Book Now
            </button>
          </div>

          <button
            className="md:hidden text-zinc-300 hover:text-white"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[60] bg-[#050510]/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-8"
          >
            <button
              className="absolute top-6 right-6 text-zinc-400 hover:text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-display font-medium text-white">Services</a>
            <a href="#menu" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-display font-medium text-white">Menu</a>
            <a href="#packages" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-display font-medium text-white">Packages</a>
            <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-display font-medium text-white">Testimonials</a>
            <button className="mt-4 h-12 px-8 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-medium shadow-[0_0_30px_rgba(236,72,153,0.25)]">
              Book Appointment
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. HERO */}
      <section className="relative min-h-screen flex items-center pt-20 z-10">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=80"
            alt="Luxury Salon Interior"
            fill
            className="object-cover opacity-40 mix-blend-luminosity"
            priority
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050510] via-[#050510]/60 to-[#050510]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050510] via-transparent to-[#050510]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-xl bg-white/[0.03] border border-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] mb-8">
              <Sparkles className="w-4 h-4 text-pink-400" />
              <span className="text-xs font-medium tracking-wide text-zinc-300 uppercase">Luxury Beauty Experience in Rajouri Garden</span>
            </motion.div>

            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl lg:text-8xl font-playfair font-bold italic tracking-tight leading-[1.05] mb-6 text-white drop-shadow-[0_0_40px_rgba(236,72,153,0.15)]">
              <span className="bg-clip-text text-transparent bg-[linear-gradient(110deg,#fff,45%,#fbcfe8,55%,#fff)] bg-[length:200%_auto] animate-shimmer">
                Glow Studio
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-2xl md:text-3xl font-display font-medium text-zinc-200 mb-4">
              Where Beauty Meets Expertise
            </motion.p>

            <motion.p variants={fadeUp} className="text-lg md:text-xl text-zinc-400 max-w-2xl leading-relaxed mb-8">
              Bridal makeup · Hair styling · Skin care · Nail art
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-6 mb-10">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md bg-white/[0.02] border border-white/[0.05]">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-medium text-zinc-200">4.8 on Google</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md bg-white/[0.02] border border-white/[0.05]">
                <MapPin className="w-4 h-4 text-pink-400" />
                <span className="text-sm font-medium text-zinc-200">Rajouri Garden, ND</span>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center gap-4 mb-16">
              <button className="w-full sm:w-auto h-14 px-8 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-medium flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(236,72,153,0.25)] hover:shadow-[0_0_40px_rgba(236,72,153,0.4)] transition-all hover:scale-105 active:scale-95">
                Book Appointment <ArrowRight className="w-4 h-4" />
              </button>
              <button className="w-full sm:w-auto h-14 px-8 rounded-full backdrop-blur-xl bg-white/[0.03] border border-white/[0.06] text-zinc-100 font-medium hover:bg-white/[0.08] hover:border-white/[0.12] transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                View Services
              </button>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-x-8 gap-y-4">
              {[
                "Premium Products",
                "Certified Artists",
                "Hygienic Tools",
                "6+ Years"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-pink-500" />
                  <span className="text-sm text-zinc-500 font-medium">{text}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 4. SERVICES */}
      <section id="services" className="py-28 md:py-36 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 tracking-tight">
              Our Signature Services
            </h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              Experience the pinnacle of luxury beauty treatments, tailored specifically to your unique style and needs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Scissors, title: "Haircut & Styling", desc: "Precision cuts and trending styles for every occasion." },
              { icon: Palette, title: "Bridal & Party Makeup", desc: "Flawless looks that last from ceremony to after-party." },
              { icon: Flower2, title: "Facial & Skin Care", desc: "Deep cleansing, hydration, and anti-aging treatments." },
              { icon: Hand, title: "Manicure & Pedicure", desc: "Nail art, gel extensions, and spa-quality hand care." },
              { icon: Pipette, title: "Hair Coloring & Treatments", desc: "Balayage, highlights, keratin, and smoothening." },
              { icon: Sparkles, title: "Waxing & Threading", desc: "Gentle, precise hair removal with premium products." }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                className="group relative p-8 rounded-3xl backdrop-blur-xl bg-white/[0.03] border border-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-white/[0.12] hover:shadow-[inset_0_0_30px_rgba(255,255,255,0.04),0_0_40px_rgba(236,72,153,0.08)] transition-all duration-500 hover:-translate-y-1 overflow-hidden"
              >
                <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-pink-500/[0.08] border border-pink-500/[0.12] flex items-center justify-center mb-6 shadow-[inset_0_0_12px_rgba(236,72,153,0.1)] group-hover:scale-110 transition-transform duration-500">
                    <service.icon className="w-6 h-6 text-pink-400" />
                  </div>
                  <h3 className="text-xl font-display font-semibold text-zinc-100 mb-3">{service.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BENTO GRID */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[240px]">
            {/* LARGE CARD */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="md:col-span-1 md:row-span-2 relative p-8 rounded-3xl backdrop-blur-xl bg-pink-500/[0.05] border border-pink-500/[0.15] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] hover:border-pink-500/[0.25] transition-all duration-500 flex flex-col justify-end overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/20 blur-[80px] rounded-full pointer-events-none" />
              <div className="w-12 h-12 rounded-xl bg-pink-500/[0.15] border border-pink-500/[0.2] flex items-center justify-center mb-6 shadow-[inset_0_0_12px_rgba(236,72,153,0.2)]">
                <Sparkles className="w-6 h-6 text-pink-300" />
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-3">Bridal Specialists</h3>
              <p className="text-pink-100/70 leading-relaxed">
                500+ brides transformed. From mehendi to reception, we craft your complete bridal look.
              </p>
            </motion.div>

            {/* WIDE CARD */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="md:col-span-2 md:row-span-1 relative p-8 rounded-3xl backdrop-blur-xl bg-white/[0.03] border border-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-white/[0.12] transition-all duration-500 overflow-hidden flex items-center"
            >
              <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-40 mix-blend-luminosity mask-image-linear-left">
                <Image
                  src="https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80"
                  alt="Luxury Beauty Products"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="relative z-10 max-w-md">
                <div className="w-12 h-12 rounded-xl bg-pink-500/[0.08] border border-pink-500/[0.12] flex items-center justify-center mb-4 shadow-[inset_0_0_12px_rgba(236,72,153,0.1)]">
                  <Droplets className="w-6 h-6 text-pink-400" />
                </div>
                <h3 className="text-2xl font-display font-bold text-white mb-2">Premium Products Only</h3>
                <p className="text-zinc-400">
                  We use MAC, Huda Beauty, Charlotte Tilbury, and Kérastase exclusively.
                </p>
              </div>
            </motion.div>

            {/* REGULAR CARD 1 */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="md:col-span-1 md:row-span-1 relative p-8 rounded-3xl backdrop-blur-xl bg-white/[0.03] border border-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-white/[0.12] transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-pink-500/[0.08] border border-pink-500/[0.12] flex items-center justify-center mb-4 shadow-[inset_0_0_12px_rgba(236,72,153,0.1)]">
                <Scissors className="w-6 h-6 text-pink-400" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-2">Celebrity Stylists</h3>
              <p className="text-zinc-400 text-sm">
                Trained at L&apos;Oréal Academy and Lakme Fashion Week.
              </p>
            </motion.div>

            {/* REGULAR CARD 2 */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="md:col-span-1 md:row-span-1 relative p-8 rounded-3xl backdrop-blur-xl bg-white/[0.03] border border-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-white/[0.12] transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-pink-500/[0.08] border border-pink-500/[0.12] flex items-center justify-center mb-4 shadow-[inset_0_0_12px_rgba(236,72,153,0.1)]">
                <ShieldCheck className="w-6 h-6 text-pink-400" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-2">100% Hygienic</h3>
              <p className="text-zinc-400 text-sm">
                Sterilized tools, single-use applicators, sanitized stations.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. PRICE MENU */}
      <section id="menu" className="py-28 relative z-10">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 tracking-tight">
              Service Menu
            </h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              Transparent pricing for our premium beauty services.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="p-8 md:p-12 rounded-[2.5rem] backdrop-blur-xl bg-white/[0.02] border border-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-6 relative z-10">
              {[
                { name: "Haircut & Blow Dry", price: "$25" },
                { name: "Hair Color (Global)", price: "$80" },
                { name: "Bridal Makeup Package", price: "$350" },
                { name: "HD Party Makeup", price: "$95" },
                { name: "Basic Facial", price: "$45" },
                { name: "Manicure + Pedicure", price: "$30" },
                { name: "Full Body Wax", price: "$60" },
                { name: "Keratin Treatment", price: "$150" },
              ].map((item, i) => (
                <div key={i} className="flex items-end gap-4 group">
                  <span className="text-zinc-100 font-medium whitespace-nowrap group-hover:text-pink-300 transition-colors">{item.name}</span>
                  <div className="flex-grow border-b border-dashed border-white/10 mb-1.5" />
                  <span className="text-rose-400 font-bold whitespace-nowrap">{item.price}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-white/10 text-center relative z-10">
              <p className="text-sm text-zinc-500 italic">Prices vary by hair length and products.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 7. PRICING (PACKAGES) */}
      <section id="packages" className="py-28 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 tracking-tight">
              Curated Packages
            </h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              Comprehensive beauty experiences designed for your ultimate transformation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Essentials */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="p-8 rounded-3xl backdrop-blur-xl bg-white/[0.03] border border-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            >
              <h3 className="text-xl font-display font-semibold text-white mb-2">Essentials</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold text-white">$49</span>
              </div>
              <ul className="space-y-4 mb-8">
                {["Basic haircut", "Facial", "Manicure", "Blowdry"].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-zinc-400">
                    <CheckCircle2 className="w-5 h-5 text-pink-500/70" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full h-12 rounded-full backdrop-blur-md bg-white/[0.05] border border-white/[0.1] text-white font-medium hover:bg-white/[0.1] transition-all">
                Book Essentials
              </button>
            </motion.div>

            {/* Glam Package (Most Popular) */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="relative p-8 rounded-3xl backdrop-blur-xl bg-white/[0.05] border border-pink-500/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_0_40px_rgba(236,72,153,0.15)] md:-translate-y-4 overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-pink-500 to-rose-500" />
              <div className="absolute top-0 right-0 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">
                Most Popular
              </div>
              <h3 className="text-xl font-display font-semibold text-white mb-2 mt-2">Glam Package</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-bold text-white">$149</span>
              </div>
              <ul className="space-y-4 mb-8">
                {["Bridal trial", "Hair color", "Full facial", "Mani-pedi", "Styling"].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-zinc-200">
                    <CheckCircle2 className="w-5 h-5 text-pink-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full h-12 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-medium shadow-[0_0_20px_rgba(236,72,153,0.3)] hover:shadow-[0_0_30px_rgba(236,72,153,0.5)] transition-all">
                Book Glam Package
              </button>
            </motion.div>

            {/* VIP Experience */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="p-8 rounded-3xl backdrop-blur-xl bg-white/[0.03] border border-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            >
              <h3 className="text-xl font-display font-semibold text-white mb-2">VIP Experience</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold text-white">$349</span>
              </div>
              <ul className="space-y-4 mb-8">
                {["Complete bridal package", "Keratin treatment", "Spa day", "Makeup trial", "Personal stylist"].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-zinc-400">
                    <CheckCircle2 className="w-5 h-5 text-pink-500/70" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full h-12 rounded-full backdrop-blur-md bg-white/[0.05] border border-white/[0.1] text-white font-medium hover:bg-white/[0.1] transition-all">
                Book VIP Experience
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 8. TRUST STATS */}
      <section className="py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-3xl backdrop-blur-xl bg-white/[0.02] border border-white/[0.05]"
          >
            {[
              { icon: Star, label: "4.8/5", sub: "Google Rating" },
              { icon: Users, label: "5,000+", sub: "Happy Clients" },
              { icon: Clock, label: "6+ Years", sub: "Experience" },
              { icon: ShieldCheck, label: "100%", sub: "Hygienic" }
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeUp} className="flex flex-col items-center text-center p-4">
                <div className="w-12 h-12 rounded-full bg-pink-500/[0.08] border border-pink-500/[0.12] flex items-center justify-center mb-4 shadow-[inset_0_0_12px_rgba(236,72,153,0.1)]">
                  <stat.icon className="w-5 h-5 text-pink-400" />
                </div>
                <div className="text-3xl font-display font-bold text-white mb-1">{stat.label}</div>
                <div className="text-sm text-zinc-500 font-medium uppercase tracking-wider">{stat.sub}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      <section id="testimonials" className="py-28 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 tracking-tight">
              Client Stories
            </h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              Don&apos;t just take our word for it. Hear from the beautiful people who trust us.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Isabella Rossi",
                role: "Bridal Client",
                quote: "The bridal package was an absolute dream. The team made me feel like royalty on my special day. My makeup stayed flawless for 14 hours straight!",
                avatar: "https://i.pravatar.cc/150?img=47"
              },
              {
                name: "Sophia Chen",
                role: "Regular Client",
                quote: "I've been coming here for my hair color for 3 years. They always get the balayage exactly right, and the premium products leave my hair so healthy.",
                avatar: "https://i.pravatar.cc/150?img=32"
              },
              {
                name: "Emma Thompson",
                role: "Spa Enthusiast",
                quote: "The VIP spa experience is unmatched in Rajouri Garden. The ambiance, the hygiene, and the attention to detail are truly world-class.",
                avatar: "https://i.pravatar.cc/150?img=44"
              }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="p-8 rounded-3xl backdrop-blur-xl bg-white/[0.03] border border-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] flex flex-col"
              >
                <div className="flex text-amber-400 mb-6">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-zinc-300 italic leading-relaxed mb-8 flex-grow">
                  &quot;{testimonial.quote}&quot;
                </p>
                <div className="flex items-center gap-4">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="rounded-full border border-white/10"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="text-white font-medium">{testimonial.name}</div>
                    <div className="text-sm text-zinc-500">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CONTACT */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="p-8 rounded-3xl backdrop-blur-xl bg-white/[0.03] border border-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-white/[0.12] transition-all flex flex-col items-center text-center group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-full bg-[#25D366]/10 border border-[#25D366]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-6 h-6 text-[#25D366]" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-2">WhatsApp Us</h3>
              <p className="text-zinc-400 mb-4">+91 98765 43210</p>
              <div className="flex items-center gap-2 text-sm text-zinc-500">
                <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                Replies within 5 mins
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="p-8 rounded-3xl backdrop-blur-xl bg-white/[0.03] border border-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-white/[0.12] transition-all flex flex-col items-center text-center group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-full bg-pink-500/10 border border-pink-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6 text-pink-400" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-2">Call Reception</h3>
              <p className="text-zinc-400 mb-4">+91 11 2345 6789</p>
              <div className="text-sm text-zinc-500">
                10:00 AM - 8:00 PM
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="p-8 rounded-3xl backdrop-blur-xl bg-white/[0.03] border border-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-white/[0.12] transition-all flex flex-col items-center text-center group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-full bg-pink-500/10 border border-pink-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <MapPin className="w-6 h-6 text-pink-400" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-2">Visit Studio</h3>
              <p className="text-zinc-400 mb-4">J-12, Rajouri Garden<br/>New Delhi, 110027</p>
              <div className="text-sm text-pink-400 font-medium group-hover:underline">
                Get Directions
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 11. FOOTER */}
      <footer className="relative z-10 border-t border-white/[0.06] bg-[#030308] pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 text-zinc-100 mb-6">
                <Gem className="w-6 h-6 text-pink-500" />
                <span className="font-playfair font-bold italic text-2xl tracking-wide">Glow Studio</span>
              </div>
              <p className="text-zinc-500 max-w-sm leading-relaxed">
                Rajouri Garden&apos;s premier luxury beauty destination. Where expertise meets elegance to craft your perfect look.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-4">
                <li><a href="#services" className="text-zinc-500 hover:text-pink-400 transition-colors">Services</a></li>
                <li><a href="#menu" className="text-zinc-500 hover:text-pink-400 transition-colors">Price Menu</a></li>
                <li><a href="#packages" className="text-zinc-500 hover:text-pink-400 transition-colors">Packages</a></li>
                <li><a href="#testimonials" className="text-zinc-500 hover:text-pink-400 transition-colors">Testimonials</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6">Legal</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-zinc-500 hover:text-pink-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-zinc-500 hover:text-pink-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-zinc-500 hover:text-pink-400 transition-colors">Cancellation Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-zinc-600 text-sm">
              © {new Date().getFullYear()} Glow Studio. All rights reserved.
            </p>
            <p className="text-zinc-600 text-sm">
              Website by WebCraft Studio
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
