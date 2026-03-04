"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowLeft, type LucideIcon } from "lucide-react";

export interface ProductItem {
    name: string;
    desc: string;
    icon: LucideIcon;
}

interface ProductDetailProps {
    category: string;
    tagline: string;
    description: string;
    image: string;
    accentClass: string;
    products: ProductItem[];
    features: string[];
}

export default function ProductDetailPage({
    category,
    tagline,
    description,
    image,
    accentClass,
    products,
    features,
}: ProductDetailProps) {
    return (
        <div className="pt-16 bg-white dark:bg-dark-bg">
            {/* Breadcrumb + Hero */}
            <div className="bg-bg-alt dark:bg-dark-bg-alt">
                <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 lg:py-22">
                    {/* Breadcrumb */}
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-xs text-text-secondary dark:text-dark-text-secondary mb-6">
                        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                        <span>/</span>
                        <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
                        <span>/</span>
                        <span className="text-text dark:text-dark-text font-medium">{category}</span>
                    </motion.div>

                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
                        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-5 ${accentClass}`}>
                                {category}
                            </span>
                            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-text dark:text-dark-text leading-[1.15] tracking-tight mb-5">
                                {tagline}
                            </h1>
                            <p className="text-base lg:text-lg text-text-secondary dark:text-dark-text-secondary leading-relaxed max-w-lg mb-6">
                                {description}
                            </p>
                            <Link href="/contact" className="group inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors text-sm">
                                Request Catalog <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                            </Link>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.15 }}>
                            <div className="rounded-2xl overflow-hidden border border-border dark:border-dark-border bg-neutral-50 dark:bg-dark-card">
                                <Image src={image} alt={category} width={600} height={450} className="w-full h-auto object-cover" priority />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Product List */}
            <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 lg:py-20">
                <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                    className="text-2xl sm:text-3xl font-extrabold text-text dark:text-dark-text tracking-tight text-center mb-10">
                    Available <span className="gradient-text">Products</span>
                </motion.h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {products.map((product, i) => {
                        const Icon = product.icon;
                        return (
                            <motion.div key={product.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}
                                className="group p-5 rounded-xl border border-border dark:border-dark-border bg-white dark:bg-dark-card hover:border-primary/30 hover:shadow-md transition-all">
                                <div className="w-12 h-12 rounded-xl bg-primary-light dark:bg-primary/15 flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                                    <Icon size={22} className="text-primary" />
                                </div>
                                <h4 className="font-bold text-text dark:text-dark-text text-sm mb-1.5">{product.name}</h4>
                                <p className="text-xs text-text-secondary dark:text-dark-text-secondary leading-relaxed">{product.desc}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Features */}
            <div className="bg-bg-alt dark:bg-dark-bg-alt py-16 lg:py-20">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">
                    <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                        className="text-2xl sm:text-3xl font-extrabold text-text dark:text-dark-text tracking-tight text-center mb-10">
                        Key <span className="gradient-text">Features</span>
                    </motion.h2>
                    <div className="grid sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
                        {features.map((feat, i) => (
                            <motion.div key={feat} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.05 }}
                                className="flex items-center gap-3 p-3 rounded-lg bg-white dark:bg-dark-card border border-border dark:border-dark-border">
                                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                    <span className="text-primary text-xs font-bold">✓</span>
                                </div>
                                <span className="text-sm text-text dark:text-dark-text">{feat}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Back */}
            <div className="mx-auto max-w-7xl px-5 lg:px-8 py-10">
                <Link href="/products" className="inline-flex items-center gap-2 text-sm text-text-secondary dark:text-dark-text-secondary hover:text-primary transition-colors">
                    <ArrowLeft size={14} /> Back to All Products
                </Link>
            </div>
        </div>
    );
}
