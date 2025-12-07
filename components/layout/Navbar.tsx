"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/#services" },
    { name: "About", href: "/#about" },
    { name: "Contact", href: "/?contact=true" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("Home");
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            setScrolled(scrollY > 20);

            // Scroll Spy Logic
            const servicesSection = document.getElementById("services");
            const aboutSection = document.getElementById("about");
            const heroSectionHeight = window.innerHeight * 0.5; // Approximate hero trigger point

            if (aboutSection && scrollY >= aboutSection.offsetTop - 100) {
                setActiveSection("About");
            } else if (servicesSection && scrollY >= servicesSection.offsetTop - 100) {
                setActiveSection("Services");
            } else {
                setActiveSection("Home");
            }
        };

        window.addEventListener("scroll", handleScroll);
        // Initial check
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed w-full z-50 transition-all duration-300 border-b border-transparent",
                scrolled ? "bg-black/80 backdrop-blur-md border-brand-blue/20" : "bg-transparent"
            )}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex-shrink-0 flex items-center gap-2 group">
                        <div className="relative w-10 h-10 overflow-hidden rounded-lg border border-brand-blue/50 group-hover:border-brand-orange/50 transition-colors">
                            <Image src="/logo.png" alt="DevYaK Logo" fill className="object-cover" />
                        </div>
                        <span className="text-2xl font-bold text-brand-blue">
                            Dev<span className="text-brand-orange">YaK</span>
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            {navItems.map((item) => {
                                const isActive = activeSection === item.name && item.name !== "Contact";
                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className={cn(
                                            "text-gray-300 hover:text-brand-blue transition-colors px-3 py-2 rounded-md text-sm font-medium relative group",
                                            isActive && "text-brand-blue"
                                        )}
                                        onClick={() => setActiveSection(item.name)}
                                    >
                                        {item.name}
                                        <span className={cn(
                                            "absolute bottom-0 left-0 h-0.5 bg-brand-orange transition-all duration-300",
                                            isActive ? "w-full" : "w-0 group-hover:w-full"
                                        )} />
                                    </Link>
                                );
                            })}
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-300 hover:text-white focus:outline-none"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-black/95 backdrop-blur-lg border-b border-brand-blue/20 overflow-hidden"
                    >
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            {navItems.map((item) => {
                                const isActive = activeSection === item.name && item.name !== "Contact";
                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        onClick={() => {
                                            setIsOpen(false);
                                            setActiveSection(item.name);
                                        }}
                                        className={cn(
                                            "text-gray-300 hover:text-brand-blue block px-3 py-2 rounded-md text-base font-medium",
                                            isActive && "text-brand-blue"
                                        )}
                                    >
                                        {item.name}
                                    </Link>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
