"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const products = [
    {
        name: "Spine Products",
        desc: "Advanced spinal implant systems including pedicle screws, rods, and interbody cages.",
        image: "/images/spine.png",
        accent: "bg-cyan-50 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400",
        href: "/products/spine",
    },
    {
        name: "Trauma Products",
        desc: "Comprehensive trauma fixation including bone plates, locking screws, and fixation systems.",
        image: "/images/trauma.png",
        accent: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
        href: "/products/trauma",
    },
    {
        name: "Nail Products",
        desc: "Intramedullary nail systems with precision locking mechanisms for fracture fixation.",
        image: "/images/nail.png",
        accent: "bg-violet-50 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400",
        href: "/products/nail",
    },
    {
        name: "Arthroplasty Products",
        desc: "Joint replacement prosthetics for hip and knee, crafted from premium materials.",
        image: "/images/arthroplasty.png",
        accent: "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
        href: "/products/arthroplasty",
    },
];

export default function ProductDirectory() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section className="py-20 lg:py-28 bg-bg-alt dark:bg-dark-bg-alt">
            <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12 lg:mb-14"
                >
                    <span className="inline-block px-3 py-1 bg-primary-light dark:bg-primary/15 text-primary text-xs font-semibold rounded-full mb-4">Our Products</span>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-text dark:text-dark-text tracking-tight mb-4">
                        Premium <span className="gradient-text">Orthopedic Solutions</span>
                    </h2>
                    <p className="mx-auto max-w-2xl text-base text-text-secondary dark:text-dark-text-secondary leading-relaxed">
                        Carefully selected from world-renowned manufacturers to deliver excellence in orthopedic care.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {products.map((product, i) => (
                        <motion.div
                            key={product.name}
                            initial={{ opacity: 0, y: 24 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                        >
                            <Link href={product.href} className="group block bg-white dark:bg-dark-card rounded-xl border border-border dark:border-dark-border overflow-hidden hover:shadow-md hover:border-primary/20 transition-all duration-300">
                                <div className="relative h-48 sm:h-44 bg-neutral-50 dark:bg-dark-bg overflow-hidden">
                                    <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                                </div>
                                <div className="p-5">
                                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold mb-2.5 ${product.accent}`}>Category</span>
                                    <h3 className="font-bold text-text dark:text-dark-text text-sm mb-1.5 group-hover:text-primary transition-colors">{product.name}</h3>
                                    <p className="text-xs text-text-secondary dark:text-dark-text-secondary leading-relaxed mb-3 line-clamp-2">{product.desc}</p>
                                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                                        Learn More <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                                    </span>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
