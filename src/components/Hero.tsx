"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const stats = [
    { value: "10+", label: "Years Experience" },
    { value: "200+", label: "Medical Products" },
    { value: "50+", label: "Hospital Partners" },
    { value: "4", label: "Product Lines" },
];

export default function Hero() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <section id="home" className="pt-16 bg-white dark:bg-dark-bg">
            <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-8 py-16 sm:py-20 lg:py-28">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left - Text */}
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-light dark:bg-primary/15 text-primary text-xs font-semibold mb-5">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                            Trusted Orthopedic Distributor
                        </span>

                        <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl font-extrabold text-text dark:text-dark-text leading-[1.15] tracking-tight mb-5">
                            Advancing{" "}
                            <span className="gradient-text">Orthopedic</span>{" "}
                            Excellence in Healthcare
                        </h1>

                        <p className="text-base lg:text-lg text-text-secondary dark:text-dark-text-secondary leading-relaxed mb-8 max-w-lg">
                            PT. Wijaya Mitra Husada focuses on distributing high-quality
                            orthopedic medical devices from well-known brands, empowering
                            healthcare professionals with trusted solutions.
                        </p>

                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="/contact"
                                className="group inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors duration-200 text-sm"
                            >
                                Get in Touch
                                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform duration-200" />
                            </Link>
                            <Link
                                href="/products"
                                className="inline-flex items-center px-6 py-3 border border-border dark:border-dark-border text-text dark:text-dark-text font-semibold rounded-lg hover:border-primary hover:text-primary transition-colors duration-200 text-sm"
                            >
                                Our Products
                            </Link>
                        </div>
                    </motion.div>

                    {/* Right - Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="relative flex items-center justify-center"
                    >
                        <div className="relative w-full max-w-md mx-auto lg:max-w-none">
                            <Image
                                src="/images/hero-device.png"
                                alt="Orthopedic medical implants and devices"
                                width={560}
                                height={480}
                                className="w-full h-auto object-contain"
                                priority
                            />
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Floating Stats Cards */}
            <div className="border-t border-border dark:border-dark-border bg-bg-alt dark:bg-dark-bg-alt">
                <div className="mx-auto max-w-7xl px-5 lg:px-8 py-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 16 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                                className="bg-white dark:bg-dark-card rounded-xl p-5 shadow-sm border border-border dark:border-dark-border text-center"
                            >
                                <div className="text-2xl sm:text-3xl font-extrabold text-primary mb-1">
                                    {stat.value}
                                </div>
                                <div className="text-xs sm:text-sm text-text-secondary dark:text-dark-text-secondary font-medium">
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
