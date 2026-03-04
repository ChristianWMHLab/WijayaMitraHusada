"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Partners", href: "/partners" },
    { name: "Career", href: "/career" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { theme, toggleTheme, mounted } = useTheme();
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [isMobileMenuOpen]);

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "shadow-sm" : ""
                    } bg-white dark:bg-dark-bg border-b border-border dark:border-dark-border`}
            >
                <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 h-16 lg:px-8">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2.5">
                        <Image
                            src="/images/wmh-logo.jpg"
                            alt="WMH Logo"
                            width={40}
                            height={40}
                            className="w-10 h-10 object-contain"
                            priority
                        />
                        <div className="flex flex-col leading-none">
                            <span className="font-bold text-lg text-text dark:text-dark-text tracking-tight">
                                WMH
                            </span>
                            <span className="text-[11px] font-medium text-text-secondary dark:text-dark-text-secondary tracking-widest uppercase">
                                Wijaya Mitra Husada
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${pathname === link.href
                                    ? "text-primary bg-primary-light dark:bg-primary/15"
                                    : "text-text-secondary dark:text-dark-text-secondary hover:text-primary"
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Right actions */}
                    <div className="flex items-center gap-2">
                        {mounted && (
                            <button
                                onClick={toggleTheme}
                                className="p-2 rounded-lg text-text-secondary dark:text-dark-text-secondary hover:text-primary hover:bg-primary-light dark:hover:bg-dark-card transition-colors"
                                aria-label="Toggle theme"
                            >
                                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                            </button>
                        )}

                        <Link
                            href="/contact"
                            className="hidden lg:inline-flex items-center px-5 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition-colors duration-200"
                        >
                            Get in Touch
                        </Link>

                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="lg:hidden p-2 -mr-2 text-text-secondary dark:text-dark-text-secondary hover:text-text dark:hover:text-dark-text rounded-lg"
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </nav>
            </header>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/30 z-40 lg:hidden"
                            onClick={() => setIsMobileMenuOpen(false)}
                        />
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 28, stiffness: 260 }}
                            className="fixed right-0 top-0 bottom-0 w-72 bg-white dark:bg-dark-bg-alt z-50 shadow-xl lg:hidden"
                        >
                            <div className="flex flex-col h-full">
                                <div className="flex items-center justify-between p-5 border-b border-border dark:border-dark-border">
                                    <div className="flex items-center gap-2.5">
                                        <Image
                                            src="/images/wmh-logo.jpg"
                                            alt="WMH"
                                            width={32}
                                            height={32}
                                            className="w-8 h-8 object-contain"
                                        />
                                        <span className="font-bold text-lg text-text dark:text-dark-text">WMH</span>
                                    </div>
                                    <button
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="p-1.5 text-text-secondary dark:text-dark-text-secondary hover:text-text dark:hover:text-dark-text rounded-lg"
                                        aria-label="Close menu"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>
                                <div className="flex-1 py-3 px-3">
                                    {navLinks.map((link, i) => (
                                        <motion.div
                                            key={link.name}
                                            initial={{ opacity: 0, x: 16 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.04 }}
                                        >
                                            <Link
                                                href={link.href}
                                                onClick={() => setIsMobileMenuOpen(false)}
                                                className={`block px-3 py-3 rounded-lg font-medium text-sm transition-colors ${pathname === link.href
                                                    ? "text-primary bg-primary-light dark:bg-primary/15"
                                                    : "text-text-secondary dark:text-dark-text-secondary hover:text-primary hover:bg-primary-light dark:hover:bg-dark-card"
                                                    }`}
                                            >
                                                {link.name}
                                            </Link>
                                        </motion.div>
                                    ))}
                                </div>
                                <div className="p-5 border-t border-border dark:border-dark-border">
                                    <Link
                                        href="/contact"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="block text-center w-full px-5 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors text-sm"
                                    >
                                        Get in Touch
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
