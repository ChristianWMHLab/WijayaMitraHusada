"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const categories = [
    {
        name: "Spine Products",
        desc: "Advanced spinal implant systems including pedicle screws, titanium rods, interbody cages, crosslinks, and cervical plates for comprehensive spinal fixation.",
        image: "/images/spine.png",
        href: "/products/spine",
        accent: "bg-cyan-50 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400",
        count: "6 Product Lines",
    },
    {
        name: "Trauma Products",
        desc: "Complete fracture management — anatomical locking plates, reconstruction plates, DHS systems, compression plates, and small fragment fixation.",
        image: "/images/trauma.png",
        href: "/products/trauma",
        accent: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
        count: "6 Product Lines",
    },
    {
        name: "Nail Products",
        desc: "Intramedullary nail systems for long bone fractures — femoral, tibial, humeral, and proximal femoral nails with precision multi-directional locking.",
        image: "/images/nail.png",
        href: "/products/nail",
        accent: "bg-violet-50 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400",
        count: "6 Product Lines",
    },
    {
        name: "Arthroplasty Products",
        desc: "Joint replacement prosthetics — total knee, total hip, bipolar, unicompartmental, and revision systems crafted from premium materials.",
        image: "/images/arthroplasty.png",
        href: "/products/arthroplasty",
        accent: "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
        count: "6 Product Lines",
    },
];

export default function ProductsPageContent() {
    return (
        <div className="pt-16 bg-white dark:bg-dark-bg">
            {/* Hero */}
            <div className="bg-bg-alt dark:bg-dark-bg-alt">
                <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 lg:py-24">
                    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center max-w-3xl mx-auto">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-light dark:bg-primary/15 text-primary text-xs font-semibold mb-5">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent" /> Product Catalog
                        </span>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text dark:text-dark-text leading-[1.15] tracking-tight mb-5">
                            Premium <span className="gradient-text">Orthopedic</span> Medical Devices
                        </h1>
                        <p className="text-base lg:text-lg text-text-secondary dark:text-dark-text-secondary leading-relaxed mb-6">
                            Explore our complete range of orthopedic medical devices, carefully selected from
                            world-renowned manufacturers and trusted by healthcare professionals across Indonesia.
                        </p>
                        <Link href="/products/gallery" className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors text-sm">
                            📷 Browse Product Gallery <ArrowRight size={14} />
                        </Link>
                    </motion.div>
                </div>
            </div>

            {/* Category Cards */}
            <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 lg:py-20">
                <div className="space-y-6">
                    {categories.map((cat, i) => (
                        <motion.div key={cat.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}>
                            <Link href={cat.href} className="group block rounded-2xl border border-border dark:border-dark-border bg-white dark:bg-dark-card overflow-hidden hover:shadow-md hover:border-primary/20 transition-all duration-300">
                                <div className="grid md:grid-cols-5 gap-0">
                                    <div className="md:col-span-2 relative h-56 md:h-auto bg-neutral-50 dark:bg-dark-bg overflow-hidden">
                                        <Image src={cat.image} alt={cat.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                                    </div>
                                    <div className="md:col-span-3 p-6 lg:p-8 flex flex-col justify-center">
                                        <div className="flex items-center gap-3 mb-3">
                                            <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-semibold ${cat.accent}`}>
                                                {cat.count}
                                            </span>
                                        </div>
                                        <h2 className="text-xl lg:text-2xl font-bold text-text dark:text-dark-text mb-2 group-hover:text-primary transition-colors">
                                            {cat.name}
                                        </h2>
                                        <p className="text-sm text-text-secondary dark:text-dark-text-secondary leading-relaxed mb-4 max-w-lg">{cat.desc}</p>
                                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                                            View Products <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* CTA */}
            <div className="bg-primary/5 dark:bg-primary/10 py-14">
                <div className="mx-auto max-w-7xl px-5 lg:px-8 text-center">
                    <h3 className="text-2xl font-extrabold text-text dark:text-dark-text mb-3">Need a Custom Catalog?</h3>
                    <p className="text-text-secondary dark:text-dark-text-secondary mb-6 max-w-lg mx-auto text-sm">
                        Contact us for a detailed product catalog or request specific product information.
                    </p>
                    <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors text-sm">
                        Request Catalog <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </div>
    );
}
