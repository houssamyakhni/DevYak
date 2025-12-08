"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Code, Monitor, Zap, X, Mail } from "lucide-react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Suspense, useState, useEffect, useRef } from "react";

const BackgroundBubbles = ({ count, type }: { count: number; type: "up" | "random" }) => {
  const [bubbles, setBubbles] = useState<Array<{
    width: number;
    height: number;
    left: number;
    top?: number;
    bottom?: string;
    duration: number;
    delay: number;
    x: number[];
    y: number[];
    scale?: number[];
    opacity: number[];
  }>>([]);

  useEffect(() => {
    const newBubbles = Array.from({ length: count }).map((_, i) => {
      const width = Math.random() * 200 + 50; // Adjusted base size
      const height = Math.random() * 200 + 50;
      const left = Math.random() * 100;

      if (type === "up") {
        return {
          width: Math.random() * 300 + 100,
          height: Math.random() * 300 + 100,
          left: Math.random() * 100,
          bottom: '-20%',
          duration: Math.random() * 10 + 15,
          delay: i * 2,
          x: [0, Math.sin(i) * 50],
          y: [0, -1000],
          opacity: [0, 0.3, 0]
        };
      } else {
        return {
          width,
          height,
          left,
          top: Math.random() * 100,
          duration: Math.random() * 5 + 3,
          delay: 0, // No stagger needed for random
          x: [Math.random() * -100, Math.random() * 100],
          y: [Math.random() * -100, Math.random() * 100],
          scale: [0.8, 1.2, 0.8],
          opacity: [0.2, 0.5, 0.2]
        };
      }
    });
    setBubbles(newBubbles);
  }, [count, type]);

  if (bubbles.length === 0) return null;

  return (
    <div className="absolute inset-0 pointer-events-none">
      {bubbles.map((bubble, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-10"
          style={{
            background: i % 2 === 0 ? 'var(--color-brand-blue)' : 'var(--color-brand-orange)',
            width: bubble.width,
            height: bubble.height,
            left: `${bubble.left}%`,
            ...(type === "up" ? { bottom: bubble.bottom } : { top: `${bubble.top}%` }),
          }}
          animate={{
            x: bubble.x,
            y: bubble.y,
            ...(bubble.scale ? { scale: bubble.scale } : {}),
            opacity: bubble.opacity,
          }}
          transition={{
            duration: bubble.duration,
            repeat: Infinity,
            ease: "linear",
            delay: bubble.delay,
            ...(type === "random" ? { repeatType: "mirror", ease: "easeInOut" } : {})
          }}
        />
      ))}
    </div>
  );
};

const StarField = ({ count = 50 }: { count?: number }) => {
  const [stars, setStars] = useState<Array<{
    x: number;
    y: number;
    size: number;
    duration: number;
    delay: number;
  }>>([]);

  useEffect(() => {
    const newStars = Array.from({ length: count }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1, // 1-3px size
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
    }));
    setStars(newStars);
  }, [count]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((star, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            opacity: 0.2, // Base opacity
            boxShadow: `0 0 ${star.size * 2}px rgba(255, 255, 255, 0.8)` // Glow effect
          }}
          animate={{
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.2, 1],
            y: [0, -10, 0], // Slight float
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: star.delay,
          }}
        />
      ))}
    </div>
  );
};

const NetworkBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const particles: Array<{ x: number; y: number; vx: number; vy: number; color: string }> = [];
    const particleCount = width < 768 ? 40 : 80;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        color: Math.random() > 0.5 ? '#00FFFF' : '#FF5F1F'
      });
    }

    let mouse = { x: 0, y: 0 };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach(p => {
        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Bounce
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Interactions
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 200) {
          // Slight attraction
          p.x += dx * 0.005;
          p.y += dy * 0.005;
        }

        // Draw Particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });

      // Draw Connections
      particles.forEach((p1, i) => {
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 255, 255, ${1 - dist / 150})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
};


const ContactForm = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to send");

      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500/20 text-green-500 rounded-full mb-4">
          <Mail className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
        <p className="text-gray-400">We'll get back to you shortly.</p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-brand-orange hover:text-white transition-colors text-sm font-medium"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <>
      <h2 className="text-3xl md:text-4xl font-bold mb-2">Get in <span className="text-brand-orange">Touch</span></h2>
      <p className="text-gray-400 mb-8">Tell us about your project</p>

      <form onSubmit={handleSubmit} className="space-y-4 text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">Name</label>
            <input
              required
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-gray-900/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-blue transition-colors"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">Email</label>
            <input
              required
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-gray-900/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-blue transition-colors"
              placeholder="john@example.com"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">Message</label>
          <textarea
            required
            rows={3}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full bg-gray-900/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-blue transition-colors"
            placeholder="How can we help you?"
          />
        </div>
        <motion.button
          disabled={status === "loading"}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-brand-blue text-black font-bold py-4 rounded-lg hover:bg-white transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === "loading" ? "Sending..." : "Send Message"} <Mail className="w-4 h-4" />
        </motion.button>
        {status === "error" && (
          <p className="text-red-500 text-sm text-center">Something went wrong. Please try again.</p>
        )}
      </form>
    </>
  );
};


function HeroSection() {
  const searchParams = useSearchParams();
  const showContact = searchParams.get("contact") === "true";
  const router = useRouter();

  const toggleContact = (show: boolean) => {
    if (show) {
      router.push("/?contact=true");
    } else {
      router.push("/");
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Moving Stars Background */}
      {/* Animated Network Background (Interactive) */}
      <NetworkBackground />
      {/* <div className="absolute inset-0 bg-black/20 pointer-events-none" /> Removed overlay as requested for cleaner look */}



      <div className="container relative z-10 px-4 mx-auto text-center">
        <AnimatePresence mode="wait">
          {!showContact ? (
            <motion.div
              key="hero-content"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="mb-6 inline-block"
              >
                <span className="px-4 py-1.5 rounded-full border border-brand-blue/30 bg-brand-blue/10 text-brand-blue text-sm font-medium tracking-wide">
                  FUTURE OF SOFTWARE
                </span>
              </motion.div>

              <motion.h1
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight text-white"
              >
                BUILDING THE <br />
                <span className="text-stroke text-brand-blue relative">
                  IMPOSSIBLE
                </span>
              </motion.h1>

              <motion.p
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed"
              >
                DevYaK delivers premium software solutions using cutting-edge technology. From desktop apps to immersive web experiences, we engineer excellence.
              </motion.p>

              <motion.div
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <motion.button
                  onClick={() => toggleContact(true)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  Get Started <ArrowRight className="w-5 h-5" />
                </motion.button>
                <motion.a
                  href="#work"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-transparent border border-gray-700 text-white font-bold rounded-lg hover:border-brand-orange hover:bg-gray-900 transition-colors cursor-pointer"
                >
                  View Our Work
                </motion.a>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="contact-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl mx-auto bg-black/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 md:p-12 relative shadow-2xl"
            >
              <button
                onClick={() => toggleContact(false)}
                className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-8 h-8" />
              </button>

              <ContactForm />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Suspense fallback={<div className="h-screen bg-black" />}>
        <HeroSection />
      </Suspense>

      {/* Services Section */}
      <section id="services" className="py-24 bg-black/50">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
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
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="p-8 rounded-2xl bg-gray-900/50 border border-gray-800 hover:border-brand-blue/50 transition-all duration-300 group"
              >
                <div className={`p-4 rounded-xl bg-gray-950 inline-block mb-6 ${service.color} group-hover:scale-110 transition-transform duration-300`}>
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
      <section id="work" className="py-24 relative overflow-hidden">
        {/* Animated Background Bubbles (Upward Flow) */}
        <BackgroundBubbles count={6} type="up" />
        <div className="absolute inset-0 bg-brand-blue/5 [mask-image:linear-gradient(to_bottom,transparent,black)] pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.h2
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-black text-center mb-20 uppercase tracking-tighter"
          >
            Our <span className="text-brand-blue">Masterpieces</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "EventHub", category: "Web Platform", desc: "Comprehensive Event Management System", tech: "Next.js" },
              { title: "Monjez", category: "Freelance Market", desc: "Connecting talent with opportunity", tech: "React" },
              { title: "Online Shopping", category: "E-Commerce", desc: "10+ Custom Storefronts deployed", tech: "React" },
              { title: "Social Media App", category: "Social Platform", desc: "Real-time chat, posts, and stories", tech: "React Native" },
              { title: "Hospital Manager", category: "Enterprise System", desc: "Full-scale patient & staff management", tech: "React/Next.js" },
              { title: "Super Market", category: "POS System", desc: "Inventory and sales tracking", tech: "Python" },
              { title: "Logo Collection", category: "Design", desc: "10+ Brand Identities Created", tech: "Java" },
              { title: "Crypto Trader", category: "Desktop App", desc: "Binance-like trading bot interface", tech: "Python" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 100, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                  ease: "easeOut"
                }}
                whileHover={{ scale: 1.05 }}
                className="group relative bg-black border-2 border-gray-800 hover:border-brand-orange transition-all duration-300 overflow-hidden"
              >
                {/* Neon Glow Hover REMOVED */}

                <div className="relative p-8 h-full flex flex-col justify-between z-10">
                  <div>
                    <span className="text-xs font-mono text-brand-blue mb-2 block">{item.category}</span>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-brand-orange transition-colors">{item.title}</h3>
                    <p className="text-gray-400 text-sm mb-4">{item.desc}</p>
                  </div>
                  <div className="flex items-center justify-end border-t border-gray-800 pt-4 mt-4">
                    {/* Tech text removed as requested */}
                    <ArrowRight className="w-4 h-4 text-white transform -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section ("Reviews") */}
      <section id="reviews" className="py-24 bg-black border-y border-gray-900 relative overflow-hidden">
        <BackgroundBubbles count={8} type="random" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Client <span className="text-brand-blue">Reviews</span></h2>
            <div className="h-1 w-24 bg-brand-orange mx-auto" />
          </motion.div>

          {/* Scroll Reveal Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Mohammad",
                text: "Wow great work! The team at DevYaK delivered beyond expectations with a truly hard and professional design.",
              },
              {
                name: "Hadi",
                text: "Exceptional quality and speed. The attention to detail in the animations and UI is simply world-class.",
              },
              {
                name: "Mustafa",
                text: "Highly recommended! They transformed our vision into a stunning digital reality. Best developers we've worked with.",
              },
            ].map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 100, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.2,
                  ease: "easeOut"
                }}
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.2 }
                }}
                className="bg-black/40 backdrop-blur-md p-10 border border-gray-800 hover:border-brand-orange transition-all duration-300 rounded-xl flex flex-col items-center text-center group"
              >
                <h4 className="font-black text-3xl text-white mb-2 group-hover:text-brand-blue transition-colors">{review.name}</h4>
                <div className="flex text-brand-orange mb-6 text-xl animate-pulse">
                  {"★".repeat(5)}
                </div>
                <p className="text-gray-300 italic text-lg leading-relaxed">
                  "{review.text}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-16">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: false }}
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
            viewport={{ once: false }}
            className="flex-1 relative h-[400px] w-full rounded-2xl overflow-hidden border border-gray-800"
          >
            <div className="absolute inset-0 bg-brand-blue/10 mix-blend-overlay z-10" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/future_architecture_clean.png"
              alt="Future Architecture"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-20" />

            <div className="absolute bottom-8 left-8 right-8 z-30">
              <h3 className="text-3xl md:text-4xl font-black text-white mb-2 leading-tight">
                BUILDING THE <br />
                <span className="text-brand-orange">IMPOSSIBLE</span>
              </h3>
              <p className="text-gray-300 font-mono text-sm tracking-widest uppercase">
                Technology of Tomorrow
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
