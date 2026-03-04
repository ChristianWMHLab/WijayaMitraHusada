"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Briefcase, Heart, TrendingUp, Users, MapPin, Clock } from "lucide-react";

const benefits = [
    { icon: Heart, title: "Health Insurance", desc: "Comprehensive health coverage for you and your family." },
    { icon: TrendingUp, title: "Career Growth", desc: "Clear career paths with continuous learning opportunities." },
    { icon: Users, title: "Great Team", desc: "Work alongside passionate professionals in healthcare." },
    { icon: Briefcase, title: "Work-Life Balance", desc: "Flexible schedules and supportive work environment." },
];

const openings = [
    {
        title: "Sales Executive – Orthopedic Devices",
        type: "Full-time",
        location: "Jakarta & Bekasi",
        desc: "Drive sales of our orthopedic product portfolio to hospitals and clinics across Java.",
    },
    {
        title: "Product Specialist – Spine",
        type: "Full-time",
        location: "Bekasi",
        desc: "Provide technical support and product training for our spine implant systems.",
    },
    {
        title: "Marketing Coordinator",
        type: "Full-time",
        location: "Bekasi",
        desc: "Plan and execute marketing strategies for our medical device product lines.",
    },
    {
        title: "Warehouse & Logistics Staff",
        type: "Full-time",
        location: "Bekasi",
        desc: "Manage inventory, shipping, and quality inspection of medical device stock.",
    },
];

export default function Career() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section className="pt-16 bg-white dark:bg-dark-bg">
            {/* Hero Banner */}
            <div className="relative bg-bg-alt dark:bg-dark-bg-alt">
                <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 lg:py-24">
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-light dark:bg-primary/15 text-primary text-xs font-semibold mb-5">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                                We&apos;re Hiring
                            </span>
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text dark:text-dark-text leading-[1.15] tracking-tight mb-5">
                                Build Your <span className="gradient-text">Career</span> With Us
                            </h1>
                            <p className="text-base lg:text-lg text-text-secondary dark:text-dark-text-secondary leading-relaxed max-w-lg">
                                Join PT. Wijaya Mitra Husada and be part of a team that&apos;s
                                making a difference in orthopedic healthcare across Indonesia.
                            </p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.15 }}
                        >
                            <div className="rounded-2xl overflow-hidden border border-border dark:border-dark-border">
                                <Image
                                    src="/images/career.png"
                                    alt="WMH team collaborating"
                                    width={600}
                                    height={400}
                                    className="w-full h-auto object-cover"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Benefits */}
            <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-8 py-16 lg:py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-text dark:text-dark-text tracking-tight mb-3">
                        Why Join <span className="gradient-text">WMH?</span>
                    </h2>
                    <p className="text-text-secondary dark:text-dark-text-secondary max-w-xl mx-auto">
                        We offer more than just a job — we offer a purpose-driven career in healthcare.
                    </p>
                </motion.div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16 lg:mb-20">
                    {benefits.map((b, i) => (
                        <motion.div
                            key={b.title}
                            initial={{ opacity: 0, y: 16 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                            className="p-5 rounded-xl border border-border dark:border-dark-border bg-white dark:bg-dark-card hover:border-primary/30 hover:shadow-sm transition-all group"
                        >
                            <div className="w-10 h-10 rounded-lg bg-primary-light dark:bg-primary/15 flex items-center justify-center mb-3 group-hover:bg-primary/10 transition-colors">
                                <b.icon size={20} className="text-primary" />
                            </div>
                            <h4 className="font-semibold text-text dark:text-dark-text text-sm mb-1">{b.title}</h4>
                            <p className="text-xs text-text-secondary dark:text-dark-text-secondary leading-relaxed">{b.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Open Positions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="text-center mb-8"
                >
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-text dark:text-dark-text tracking-tight mb-3">
                        Open <span className="gradient-text">Positions</span>
                    </h2>
                    <p className="text-text-secondary dark:text-dark-text-secondary max-w-xl mx-auto">
                        Explore current opportunities and find your perfect role.
                    </p>
                </motion.div>

                <div className="space-y-3">
                    {openings.map((job, i) => (
                        <motion.div
                            key={job.title}
                            initial={{ opacity: 0, y: 12 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.3, delay: 0.4 + i * 0.06 }}
                            className="group p-5 rounded-xl border border-border dark:border-dark-border bg-white dark:bg-dark-card hover:border-primary/30 hover:shadow-sm transition-all"
                        >
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                <div>
                                    <h3 className="font-bold text-text dark:text-dark-text text-base mb-1 group-hover:text-primary transition-colors">
                                        {job.title}
                                    </h3>
                                    <p className="text-xs text-text-secondary dark:text-dark-text-secondary mb-2">{job.desc}</p>
                                    <div className="flex flex-wrap gap-3">
                                        <span className="inline-flex items-center gap-1 text-xs text-text-secondary dark:text-dark-text-secondary">
                                            <Clock size={12} className="text-primary" /> {job.type}
                                        </span>
                                        <span className="inline-flex items-center gap-1 text-xs text-text-secondary dark:text-dark-text-secondary">
                                            <MapPin size={12} className="text-primary" /> {job.location}
                                        </span>
                                    </div>
                                </div>
                                <a
                                    href="mailto:wijayamitrahusada@gmail.com?subject=Application for: {{job.title}}"
                                    className="flex-shrink-0 inline-flex items-center px-5 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition-colors"
                                >
                                    Apply Now
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
