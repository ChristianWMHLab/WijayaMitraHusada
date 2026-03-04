"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const partners = [
    { name: "Aditus Medical", logo: "/images/partners/aditus.png" },
    { name: "Fule Medical", logo: "/images/partners/fule.png" },
    { name: "Just Medical", logo: "/images/partners/just-medical.png" },
    { name: "Better Medical", logo: "/images/partners/better.png" },
];

export default function Partners() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    // Quadruple for seamless marquee
    const allPartners = [...partners, ...partners, ...partners, ...partners];

    return (
        <section id="partners" className="py-20 lg:py-28 bg-white dark:bg-dark-bg">
            <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <span className="inline-block px-3 py-1 bg-primary-light dark:bg-primary/15 text-primary text-xs font-semibold rounded-full mb-4">
                        Our Partners
                    </span>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-text dark:text-dark-text tracking-tight mb-4">
                        Trusted by <span className="gradient-text">Leading Brands</span>
                    </h2>
                    <p className="mx-auto max-w-xl text-base text-text-secondary dark:text-dark-text-secondary leading-relaxed">
                        Collaborating with world-renowned orthopedic manufacturers.
                    </p>
                </motion.div>

                {/* Marquee only — auto sliding */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="relative"
                >
                    {/* Edge fades */}
                    <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-white dark:from-dark-bg to-transparent z-10 pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-white dark:from-dark-bg to-transparent z-10 pointer-events-none" />

                    <div className="overflow-hidden">
                        <div className="animate-marquee flex items-center gap-10 w-max">
                            {allPartners.map((partner, i) => (
                                <div
                                    key={`${partner.name}-${i}`}
                                    className="flex-shrink-0 flex items-center justify-center h-28 w-64 px-8 bg-bg-alt dark:bg-dark-card rounded-xl border border-border dark:border-dark-border hover:border-primary/25 transition-colors cursor-default"
                                >
                                    <Image
                                        src={partner.logo}
                                        alt={partner.name}
                                        width={200}
                                        height={64}
                                        className="w-auto h-16 object-contain dark:brightness-90 dark:contrast-110"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
