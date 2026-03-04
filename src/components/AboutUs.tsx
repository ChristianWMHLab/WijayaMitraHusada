"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Shield, Award, TrendingUp, Users } from "lucide-react";

const features = [
    { icon: Shield, title: "Quality Assurance", desc: "All products are certified and meet international quality standards." },
    { icon: Award, title: "Reputable Brands", desc: "Exclusively distributing from globally recognized orthopedic brands." },
    { icon: TrendingUp, title: "Innovation Driven", desc: "Bringing the latest orthopedic technology to Indonesian healthcare." },
    { icon: Users, title: "Expert Support", desc: "Comprehensive technical support and professional training." },
];

export default function AboutUs() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section id="about" className="py-20 lg:py-28 bg-white dark:bg-dark-bg">
            <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-14 lg:mb-16"
                >
                    <span className="inline-block px-3 py-1 bg-primary-light dark:bg-primary/15 text-primary text-xs font-semibold rounded-full mb-4">
                        About Us
                    </span>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-text dark:text-dark-text tracking-tight mb-4">
                        Your Trusted Partner in{" "}
                        <span className="gradient-text">Orthopedic Solutions</span>
                    </h2>
                    <p className="mx-auto max-w-2xl text-base text-text-secondary dark:text-dark-text-secondary leading-relaxed">
                        Dedicated to distributing world-class orthopedic medical devices,
                        empowering healthcare institutions across Indonesia.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -24 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <div className="rounded-2xl overflow-hidden border border-border dark:border-dark-border">
                            <Image src="/images/about.png" alt="Modern medical facility" width={600} height={420} className="w-full h-auto object-cover" />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 24 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.15 }}
                    >
                        <h3 className="text-xl lg:text-2xl font-bold text-text dark:text-dark-text mb-4 leading-snug">
                            Committed to Advancing Orthopedic Healthcare in Indonesia
                        </h3>
                        <p className="text-text-secondary dark:text-dark-text-secondary leading-relaxed mb-4 text-sm lg:text-base">
                            With over a decade of experience, PT. Wijaya Mitra Husada has
                            established itself as a premier distributor of orthopedic medical
                            devices in Indonesia, distributing high-quality products from
                            well-known brands trusted by healthcare professionals.
                        </p>
                        <p className="text-text-secondary dark:text-dark-text-secondary leading-relaxed text-sm lg:text-base">
                            We serve hospitals, clinics, and medical institutions across the
                            country with comprehensive solutions — from spine and trauma
                            systems to arthroplasty and nail products — backed by dedicated
                            technical support and training.
                        </p>
                    </motion.div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {features.map((f, i) => (
                        <motion.div
                            key={f.title}
                            initial={{ opacity: 0, y: 16 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                            className="p-5 rounded-xl border border-border dark:border-dark-border bg-white dark:bg-dark-card hover:border-primary/30 hover:shadow-sm transition-all duration-200 group"
                        >
                            <div className="w-10 h-10 rounded-lg bg-primary-light dark:bg-primary/15 flex items-center justify-center mb-3 group-hover:bg-primary/10 transition-colors">
                                <f.icon size={20} className="text-primary" />
                            </div>
                            <h4 className="font-semibold text-text dark:text-dark-text text-sm mb-1">{f.title}</h4>
                            <p className="text-xs text-text-secondary dark:text-dark-text-secondary leading-relaxed">{f.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
