"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, ArrowUp } from "lucide-react";

const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Partners", href: "/partners" },
    { name: "Career", href: "/career" },
    { name: "Contact", href: "/contact" },
];

const productLinks = [
    { name: "Spine Products", href: "/products" },
    { name: "Trauma Products", href: "/products" },
    { name: "Nail Products", href: "/products" },
    { name: "Arthroplasty Products", href: "/products" },
];

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="bg-bg-alt dark:bg-dark-bg-alt border-t border-border dark:border-dark-border">
            <div className="mx-auto max-w-7xl px-5 lg:px-8 pt-14 pb-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
                    {/* Company */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <div className="flex items-center gap-2.5 mb-4">
                            <Image
                                src="/images/wmh-logo.jpg"
                                alt="WMH Logo"
                                width={36}
                                height={36}
                                className="w-9 h-9 object-contain"
                            />
                            <div className="leading-none">
                                <div className="font-bold text-lg text-text dark:text-dark-text">WMH</div>
                                <div className="text-[11px] font-medium text-text-secondary dark:text-dark-text-secondary tracking-widest uppercase">
                                    Wijaya Mitra Husada
                                </div>
                            </div>
                        </div>
                        <p className="text-sm text-text-secondary dark:text-dark-text-secondary leading-relaxed max-w-xs">
                            Leading distributor of high-quality orthopedic medical devices from
                            well-known brands, serving healthcare across Indonesia.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-text dark:text-dark-text mb-4">
                            Quick Links
                        </h4>
                        <ul className="space-y-2.5">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-sm text-text-secondary dark:text-dark-text-secondary hover:text-primary transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Products */}
                    <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-text dark:text-dark-text mb-4">
                            Products
                        </h4>
                        <ul className="space-y-2.5">
                            {productLinks.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-sm text-text-secondary dark:text-dark-text-secondary hover:text-primary transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-text dark:text-dark-text mb-4">
                            Contact
                        </h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-2.5">
                                <MapPin size={14} className="text-primary flex-shrink-0 mt-0.5" />
                                <span className="text-sm text-text-secondary dark:text-dark-text-secondary leading-relaxed">
                                    Jl. Lele II No. 25, Bekasi Selatan, Jawa Barat 17144
                                </span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Phone size={14} className="text-primary flex-shrink-0" />
                                <span className="text-sm text-text-secondary dark:text-dark-text-secondary">021-82747777</span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Mail size={14} className="text-primary flex-shrink-0" />
                                <span className="text-sm text-text-secondary dark:text-dark-text-secondary">wijayamitrahusada@gmail.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-border dark:border-dark-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-xs text-text-secondary dark:text-dark-text-secondary">
                        Copyright © 2023 PT Wijaya Mitra Husada. All rights reserved.
                    </p>
                    <button
                        onClick={scrollToTop}
                        className="group flex items-center gap-1.5 text-xs text-text-secondary dark:text-dark-text-secondary hover:text-primary transition-colors"
                    >
                        Back to top
                        <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                </div>
            </div>
        </footer>
    );
}
