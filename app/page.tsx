"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code, Monitor, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

        {/* Animated Glow */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-[128px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-orange/20 rounded-full blur-[128px] pointer-events-none" />

        <div className="container relative z-10 px-4 mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6 inline-block"
          >
            <span className="px-4 py-1.5 rounded-full border border-brand-blue/30 bg-brand-blue/10 text-brand-blue text-sm font-medium tracking-wide">
              FUTURE OF SOFTWARE
            </span>
          </motion.div>

          <motion.h1
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight bg-gradient-to-br from-white via-gray-200 to-gray-500 bg-clip-text text-transparent"
          >
            BUILDING THE <br />
            <span className="text-stroke text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-orange relative">
              IMPOSSIBLE
            </span>
          </motion.h1>

          <motion.p
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            DevYaK delivers premium software solutions using cutting-edge technology. From desktop apps to immersive web experiences, we engineer excellence.
          </motion.p>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
              Get Started <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 bg-transparent border border-gray-700 text-white font-bold rounded-lg hover:bg-gray-900 transition-colors">
              View Our Work
            </button>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-black/50">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-center mb-16"
          >
            Our <span className="text-brand-orange">Services</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Web Development",
                desc: "High-performance websites built with Next.js and modern tech.",
                icon: Monitor,
                color: "text-brand-blue",
              },
              {
                title: "Desktop Applications",
                desc: "Robust desktop software for Windows, macOS, and Linux.",
                icon: Code,
                color: "text-brand-orange",
              },
              {
                title: "Digital Strategy",
                desc: "Consulting and transformation services to scale your business.",
                icon: Zap,
                color: "text-purple-500",
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="p-8 rounded-2xl bg-gray-900/50 border border-gray-800 hover:border-brand-blue/50 transition-colors group"
              >
                <div className={`p-4 rounded-xl bg-gray-950 inline-block mb-6 ${service.color}`}>
                  <service.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-brand-blue transition-colors">{service.title}</h3>
                <p className="text-gray-400">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section ("Our Work") */}
      <section id="work" className="py-24 relative">
        <div className="absolute inset-0 bg-brand-blue/5 [mask-image:linear-gradient(to_bottom,transparent,black)] pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-center mb-20 uppercase tracking-tighter"
          >
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-white">Masterpieces</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "EventHub", category: "Web Platform", desc: "Comprehensive Event Management System", tech: "Next.js" },
              { title: "Monjez", category: "Freelance Market", desc: "Connecting talent with opportunity", tech: "React" },
              { title: "Online Shopping", category: "E-Commerce", desc: "10+ Custom Storefronts deployed", tech: "Shopify/Next" },
              { title: "Movie Store", category: "Web Platform", desc: "Digital media streaming & management", tech: "React/Next.js" },
              { title: "Hospital Manager", category: "Enterprise System", desc: "Full-scale patient & staff management", tech: "Python" },
              { title: "Super Market", category: "POS System", desc: "Inventory and sales tracking", tech: "Java" },
              { title: "Logo Collection", category: "Design", desc: "10+ Brand Identities Created", tech: "Adobe" },
              { title: "Crypto Trader", category: "Desktop App", desc: "Binance-like trading bot interface", tech: "Python" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative bg-black border-2 border-gray-800 hover:border-brand-orange transition-all duration-300 overflow-hidden"
              >
                {/* Neon Glow Hover */}
                <div className="absolute inset-0 bg-brand-orange/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative p-8 h-full flex flex-col justify-between z-10">
                  <div>
                    <span className="text-xs font-mono text-brand-blue mb-2 block">{item.category}</span>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-brand-orange transition-colors">{item.title}</h3>
                    <p className="text-gray-400 text-sm mb-4">{item.desc}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-gray-800 pt-4 mt-4">
                    <span className="text-xs text-gray-500 font-mono">{item.tech}</span>
                    <ArrowRight className="w-4 h-4 text-white transform -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section ("Reviews") */}
      <section id="reviews" className="py-24 bg-gradient-to-b from-black to-gray-900 border-y border-gray-900 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Client <span className="text-brand-blue">Reviews</span></h2>
            <div className="h-1 w-24 bg-brand-orange mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {["Mohammad", "Hadi", "Mustafa"].map((name, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  delay: i * 0.2
                }}
                whileHover={{ scale: 1.05 }}
                className="bg-black/40 backdrop-blur-md p-10 border border-gray-800 shadow-[0_0_15px_rgba(0,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,95,31,0.4)] hover:border-brand-orange transition-all duration-500 rounded-xl flex flex-col items-center text-center group"
              >
                <h4 className="font-black text-3xl text-white mb-2 group-hover:text-brand-blue transition-colors">{name}</h4>
                <div className="flex text-brand-orange mb-6 text-xl animate-pulse">
                  {"★".repeat(5)}
                </div>
                <p className="text-gray-300 italic text-lg leading-relaxed">
                  "Wow great work! The team at DevYaK delivered beyond expectations with a truly hard and professional design."
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Futuristic Electric Bubbles Background */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full mix-blend-screen filter blur-2xl opacity-30"
              style={{
                background: i % 2 === 0 ? 'var(--color-brand-blue)' : 'var(--color-brand-orange)',
                width: Math.random() * 200 + 50,
                height: Math.random() * 200 + 50,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{
                x: [Math.random() * -100, Math.random() * 100],
                y: [Math.random() * -100, Math.random() * 100],
                scale: [0.8, 1.2, 0.8],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: Math.random() * 20 + 10,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-16">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="flex-1 space-y-8"
          >
            <h2 className="text-3xl md:text-5xl font-bold">
              Why Choose <span className="text-brand-blue">DevYaK?</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              We don't just write code; we craft experiences. Our team of expert developers and designers are passionate about pushing the boundaries of what's possible on the web and desktop.
            </p>
            <ul className="space-y-4">
              {["Cutting-edge Tech Stack", "Pixel-perfect Design", "24/7 Dedicated Support"].map((item, i) => (
                <li key={i} className="flex items-center text-gray-200">
                  <div className="w-2 h-2 bg-brand-orange rounded-full mr-4" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="flex-1 relative h-[400px] w-full rounded-2xl overflow-hidden border border-gray-800"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/10 to-brand-orange/10 mix-blend-overlay z-10" />
            <div className="w-full h-full bg-gray-900 flex items-center justify-center">
              <span className="text-gray-700 font-mono text-xl">DevYaK Architecture</span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
