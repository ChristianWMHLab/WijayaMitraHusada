"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn, Loader2 } from "lucide-react";

interface GalleryImage {
    name: string;
    src: string;
    brand: string;
    subfolder: string;
}

interface BrandTab {
    id: string;
    label: string;
}

export default function GalleryPageContent() {
    const [brands, setBrands] = useState<BrandTab[]>([{ id: "all", label: "Semua" }]);
    const [images, setImages] = useState<GalleryImage[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeBrand, setActiveBrand] = useState("all");
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
    const [imgErrors, setImgErrors] = useState<Set<string>>(new Set());

    useEffect(() => {
        fetch("/api/gallery")
            .then((r) => r.json())
            .then((data) => {
                setImages(data.images || []);
                setBrands(data.brands || [{ id: "all", label: "Semua" }]);
            })
            .catch(() => { })
            .finally(() => setLoading(false));
    }, []);

    const filtered = activeBrand === "all"
        ? images
        : images.filter((item) => item.brand === activeBrand);

    const openLightbox = useCallback((index: number) => setLightboxIndex(index), []);
    const closeLightbox = useCallback(() => setLightboxIndex(null), []);

    const navigate = useCallback((dir: number) => {
        if (lightboxIndex === null) return;
        const next = lightboxIndex + dir;
        if (next >= 0 && next < filtered.length) setLightboxIndex(next);
    }, [lightboxIndex, filtered.length]);

    const handleImgError = (src: string) => {
        setImgErrors((prev) => new Set(prev).add(src));
    };

    // Keyboard navigation for lightbox
    useEffect(() => {
        if (lightboxIndex === null) return;
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowLeft") navigate(-1);
            if (e.key === "ArrowRight") navigate(1);
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [lightboxIndex, closeLightbox, navigate]);

    return (
        <div className="pt-16 bg-white dark:bg-dark-bg">
            {/* Hero */}
            <div className="bg-bg-alt dark:bg-dark-bg-alt">
                <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 lg:py-24">
                    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center max-w-3xl mx-auto">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-light dark:bg-primary/15 text-primary text-xs font-semibold mb-5">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent" /> Product Gallery
                        </span>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text dark:text-dark-text leading-[1.15] tracking-tight mb-5">
                            Galeri <span className="gradient-text">Produk</span>
                        </h1>
                        <p className="text-base lg:text-lg text-text-secondary dark:text-dark-text-secondary leading-relaxed">
                            Jelajahi koleksi lengkap produk alat kesehatan ortopedi kami dari berbagai brand partner terpercaya.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="sticky top-16 z-20 bg-white/90 dark:bg-dark-bg/90 backdrop-blur-md border-b border-border dark:border-dark-border">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">
                    <div className="flex items-center gap-2 py-3 overflow-x-auto no-scrollbar">
                        {brands.map((brand) => {
                            const count = brand.id === "all" ? images.length : images.filter(i => i.brand === brand.id).length;
                            return (
                                <button
                                    key={brand.id}
                                    onClick={() => { setActiveBrand(brand.id); setLightboxIndex(null); }}
                                    className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeBrand === brand.id
                                            ? "bg-primary text-white shadow-sm"
                                            : "bg-bg-alt dark:bg-dark-card text-text-secondary dark:text-dark-text-secondary hover:text-primary hover:bg-primary-light dark:hover:bg-primary/15"
                                        }`}
                                >
                                    {brand.label}
                                    <span className="ml-1.5 text-xs opacity-70">({count})</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="mx-auto max-w-7xl px-5 lg:px-8 py-10 lg:py-14">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <Loader2 size={32} className="text-primary animate-spin mb-3" />
                        <p className="text-sm text-text-secondary dark:text-dark-text-secondary">Memuat galeri...</p>
                    </div>
                ) : (
                    <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                        <AnimatePresence mode="popLayout">
                            {filtered.map((item, i) => (
                                <motion.div
                                    key={item.src}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3, delay: Math.min(i * 0.02, 0.4) }}
                                    className="group relative rounded-xl overflow-hidden border border-border dark:border-dark-border bg-neutral-50 dark:bg-dark-card cursor-pointer hover:shadow-md hover:border-primary/25 transition-all"
                                    onClick={() => openLightbox(i)}
                                >
                                    <div className="aspect-square relative">
                                        {imgErrors.has(item.src) ? (
                                            <div className="w-full h-full flex flex-col items-center justify-center bg-bg-alt dark:bg-dark-bg p-4">
                                                <ZoomIn size={28} className="text-text-secondary/30 dark:text-dark-text-secondary/30 mb-2" />
                                                <span className="text-xs text-text-secondary dark:text-dark-text-secondary text-center leading-tight">{item.name}</span>
                                            </div>
                                        ) : (
                                            <Image
                                                src={item.src}
                                                alt={item.name}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                                onError={() => handleImgError(item.src)}
                                            />
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                                            <ZoomIn size={14} className="text-white/80 mb-1" />
                                            <p className="text-xs text-white font-semibold leading-tight">{item.name}</p>
                                        </div>
                                    </div>
                                    <div className="p-3">
                                        <p className="text-xs font-semibold text-text dark:text-dark-text truncate">{item.name}</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary-light dark:bg-primary/15 text-primary font-medium">
                                                {brands.find((b) => b.id === item.brand)?.label || item.brand}
                                            </span>
                                            <span className="text-[10px] text-text-secondary dark:text-dark-text-secondary capitalize">{item.subfolder.replace(/-/g, " ")}</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                )}

                {!loading && filtered.length === 0 && (
                    <div className="text-center py-16">
                        <p className="text-text-secondary dark:text-dark-text-secondary">Tidak ada produk untuk filter ini.</p>
                    </div>
                )}
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {lightboxIndex !== null && filtered[lightboxIndex] && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
                        onClick={closeLightbox}
                    >
                        <button onClick={closeLightbox} className="absolute top-4 right-4 text-white/70 hover:text-white p-2 z-10">
                            <X size={24} />
                        </button>

                        {lightboxIndex > 0 && (
                            <button onClick={(e) => { e.stopPropagation(); navigate(-1); }}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-2 z-10">
                                <ChevronLeft size={32} />
                            </button>
                        )}

                        {lightboxIndex < filtered.length - 1 && (
                            <button onClick={(e) => { e.stopPropagation(); navigate(1); }}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-2 z-10">
                                <ChevronRight size={32} />
                            </button>
                        )}

                        <motion.div
                            key={filtered[lightboxIndex].src}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.2 }}
                            className="relative max-w-4xl w-full max-h-[80vh]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="relative w-full h-[70vh]">
                                {imgErrors.has(filtered[lightboxIndex].src) ? (
                                    <div className="w-full h-full flex flex-col items-center justify-center">
                                        <ZoomIn size={48} className="text-white/30 mb-3" />
                                        <span className="text-white/60 text-lg">{filtered[lightboxIndex].name}</span>
                                        <span className="text-white/40 text-sm mt-1">Gambar belum tersedia</span>
                                    </div>
                                ) : (
                                    <Image
                                        src={filtered[lightboxIndex].src}
                                        alt={filtered[lightboxIndex].name}
                                        fill
                                        className="object-contain"
                                        sizes="100vw"
                                        onError={() => handleImgError(filtered[lightboxIndex].src)}
                                    />
                                )}
                            </div>
                            <div className="text-center mt-4">
                                <p className="text-white font-semibold">{filtered[lightboxIndex].name}</p>
                                <p className="text-white/50 text-sm">
                                    {brands.find((b) => b.id === filtered[lightboxIndex].brand)?.label}
                                    {" • "}{filtered[lightboxIndex].subfolder.replace(/-/g, " ")}
                                </p>
                                <p className="text-white/30 text-xs mt-1">{lightboxIndex + 1} / {filtered.length}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
