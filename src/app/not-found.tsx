"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Home, Search, ArrowLeft } from "lucide-react";

export default function NotFound() {
    return (
        <div className="pt-16 bg-white dark:bg-dark-bg min-h-screen flex items-center justify-center">
            <div className="mx-auto max-w-lg px-5 text-center py-20">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="text-[120px] sm:text-[160px] font-extrabold gradient-text leading-none mb-2">
                        404
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-text dark:text-dark-text mb-3">
                        Halaman Tidak Ditemukan
                    </h1>
                    <p className="text-text-secondary dark:text-dark-text-secondary mb-8 text-sm leading-relaxed">
                        Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan.
                        Silakan kembali ke beranda atau cari halaman yang Anda butuhkan.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <Link
                            href="/"
                            className="group inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors text-sm"
                        >
                            <Home size={16} /> Kembali ke Beranda
                        </Link>
                        <Link
                            href="/products"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-border dark:border-dark-border text-text dark:text-dark-text font-semibold rounded-lg hover:border-primary hover:text-primary transition-colors text-sm"
                        >
                            <Search size={16} /> Lihat Produk
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
