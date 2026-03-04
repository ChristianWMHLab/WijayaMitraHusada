"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Shield, Award, TrendingUp, Users, Target, Eye, CheckCircle } from "lucide-react";

const timeline = [
    { year: "2013", title: "Company Founded", desc: "PT. Wijaya Mitra Husada was established in Bekasi, Jawa Barat." },
    { year: "2015", title: "First Hospital Partners", desc: "Secured partnerships with major hospitals across Jakarta & West Java." },
    { year: "2017", title: "Expanded Product Lines", desc: "Added trauma and arthroplasty products to our catalog." },
    { year: "2019", title: "50+ Hospital Network", desc: "Reached a milestone of serving over 50 healthcare institutions." },
    { year: "2021", title: "International Partnerships", desc: "Partnered with globally renowned orthopedic manufacturers." },
    { year: "2024", title: "200+ Products", desc: "Our product portfolio grew to over 200 advanced orthopedic devices." },
];

const values = [
    { icon: Shield, title: "Quality First", desc: "Every product undergoes rigorous quality checks and carries international certifications." },
    { icon: Award, title: "Trusted Brands", desc: "We exclusively partner with reputable manufacturers known worldwide." },
    { icon: TrendingUp, title: "Innovation", desc: "Staying at the forefront of orthopedic technology and surgical techniques." },
    { icon: Users, title: "Customer Focus", desc: "Dedicated support teams ensuring seamless service from consultation to delivery." },
];

export default function AboutPageContent() {
    return (
        <div className="pt-16 bg-white dark:bg-dark-bg">
            {/* Hero */}
            <div className="bg-bg-alt dark:bg-dark-bg-alt">
                <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 lg:py-24">
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
                        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-light dark:bg-primary/15 text-primary text-xs font-semibold mb-5">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent" /> About Our Company
                            </span>
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text dark:text-dark-text leading-[1.15] tracking-tight mb-5">
                                A Decade of <span className="gradient-text">Orthopedic</span> Excellence
                            </h1>
                            <p className="text-base lg:text-lg text-text-secondary dark:text-dark-text-secondary leading-relaxed max-w-lg">
                                Since 2013, PT. Wijaya Mitra Husada has been committed to improving orthopedic healthcare
                                across Indonesia by providing world-class medical devices and unparalleled service.
                            </p>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.15 }}>
                            <div className="rounded-2xl overflow-hidden border border-border dark:border-dark-border">
                                <Image src="/images/about.png" alt="Modern medical facility" width={600} height={400} className="w-full h-auto object-cover" priority />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Mission & Vision */}
            <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 lg:py-20">
                <div className="grid md:grid-cols-2 gap-6">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
                        className="p-6 lg:p-8 rounded-xl border border-border dark:border-dark-border bg-white dark:bg-dark-card">
                        <div className="w-10 h-10 rounded-lg bg-primary-light dark:bg-primary/15 flex items-center justify-center mb-4">
                            <Target size={20} className="text-primary" />
                        </div>
                        <h3 className="text-xl font-bold text-text dark:text-dark-text mb-3">Our Mission</h3>
                        <p className="text-text-secondary dark:text-dark-text-secondary leading-relaxed text-sm">
                            To be the most reliable distributor of orthopedic medical devices in Indonesia, providing
                            high-quality products from reputable brands while delivering exceptional service and
                            support to healthcare institutions and professionals.
                        </p>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
                        className="p-6 lg:p-8 rounded-xl border border-border dark:border-dark-border bg-white dark:bg-dark-card">
                        <div className="w-10 h-10 rounded-lg bg-accent-light dark:bg-accent/15 flex items-center justify-center mb-4">
                            <Eye size={20} className="text-accent" />
                        </div>
                        <h3 className="text-xl font-bold text-text dark:text-dark-text mb-3">Our Vision</h3>
                        <p className="text-text-secondary dark:text-dark-text-secondary leading-relaxed text-sm">
                            To become a leading force in advancing orthopedic care across Southeast Asia, driving
                            innovation and accessibility in medical devices that improve patient outcomes and
                            quality of life.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Core Values */}
            <div className="bg-bg-alt dark:bg-dark-bg-alt py-16 lg:py-20">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">
                    <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                        className="text-2xl sm:text-3xl font-extrabold text-text dark:text-dark-text tracking-tight text-center mb-10">
                        Our Core <span className="gradient-text">Values</span>
                    </motion.h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {values.map((v, i) => (
                            <motion.div key={v.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.08 }}
                                className="p-5 rounded-xl border border-border dark:border-dark-border bg-white dark:bg-dark-card group hover:border-primary/30 hover:shadow-sm transition-all">
                                <div className="w-10 h-10 rounded-lg bg-primary-light dark:bg-primary/15 flex items-center justify-center mb-3">
                                    <v.icon size={20} className="text-primary" />
                                </div>
                                <h4 className="font-semibold text-text dark:text-dark-text text-sm mb-1">{v.title}</h4>
                                <p className="text-xs text-text-secondary dark:text-dark-text-secondary leading-relaxed">{v.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Timeline */}
            <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 lg:py-20">
                <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                    className="text-2xl sm:text-3xl font-extrabold text-text dark:text-dark-text tracking-tight text-center mb-12">
                    Our <span className="gradient-text">Journey</span>
                </motion.h2>
                <div className="relative">
                    <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-border dark:bg-dark-border" />
                    <div className="space-y-8">
                        {timeline.map((item, i) => (
                            <motion.div key={item.year} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.06 }}
                                className={`relative flex items-start gap-6 ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                                <div className={`flex-1 ${i % 2 === 0 ? "lg:text-right" : "lg:text-left"} hidden lg:block`} />
                                <div className="relative z-10 flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                                    <CheckCircle size={16} className="text-white" />
                                </div>
                                <div className="flex-1 pb-2">
                                    <span className="text-xs font-bold text-primary">{item.year}</span>
                                    <h4 className="font-bold text-text dark:text-dark-text text-sm mt-1">{item.title}</h4>
                                    <p className="text-xs text-text-secondary dark:text-dark-text-secondary mt-1 leading-relaxed">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA */}
            <div className="bg-primary/5 dark:bg-primary/10 py-14">
                <div className="mx-auto max-w-7xl px-5 lg:px-8 text-center">
                    <h3 className="text-2xl font-extrabold text-text dark:text-dark-text mb-3">
                        Ready to Partner With Us?
                    </h3>
                    <p className="text-text-secondary dark:text-dark-text-secondary mb-6 max-w-lg mx-auto text-sm">
                        Discover how our orthopedic solutions can benefit your healthcare institution.
                    </p>
                    <Link href="/contact" className="inline-flex items-center px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors text-sm">
                        Get in Touch
                    </Link>
                </div>
            </div>
        </div>
    );
}
