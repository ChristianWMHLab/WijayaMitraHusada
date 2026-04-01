"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import { Briefcase, Heart, TrendingUp, Users, MapPin, Clock, X, Send, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";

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

    const [applyJob, setApplyJob] = useState<string | null>(null);
    const [form, setForm] = useState({ fullName: "", email: "", phone: "", message: "" });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = () => {
        const e: Record<string, string> = {};
        if (!form.fullName.trim()) e.fullName = "Nama wajib diisi";
        if (!form.email.trim()) e.email = "Email wajib diisi";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Format email tidak valid";
        if (!form.phone.trim()) e.phone = "No. telepon wajib diisi";
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setForm((prev) => ({ ...prev, [id]: value }));
        if (errors[id]) setErrors((prev) => ({ ...prev, [id]: "" }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        setStatus("loading");
        try {
            const { error } = await supabase.from("career_applications").insert({
                full_name: form.fullName,
                email: form.email,
                phone: form.phone,
                position: applyJob,
                message: form.message || null,
            });
            if (error) throw error;
            setStatus("success");
            setForm({ fullName: "", email: "", phone: "", message: "" });
        } catch {
            setStatus("error");
        }
    };

    const closeModal = () => {
        setApplyJob(null);
        setStatus("idle");
        setErrors({});
        setForm({ fullName: "", email: "", phone: "", message: "" });
    };

    const inputClass = (field: string) =>
        `w-full px-3.5 py-2.5 bg-bg-alt dark:bg-dark-bg border rounded-lg text-sm text-text dark:text-dark-text placeholder:text-text-secondary/50 dark:placeholder:text-dark-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all ${errors[field] ? "border-red-400 dark:border-red-500" : "border-border dark:border-dark-border"}`;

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
                                <button
                                    onClick={() => setApplyJob(job.title)}
                                    className="flex-shrink-0 inline-flex items-center px-5 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition-colors cursor-pointer"
                                >
                                    Apply Now
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Apply Modal */}
            <AnimatePresence>
                {applyJob && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
                        onClick={closeModal}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ duration: 0.2 }}
                            className="bg-white dark:bg-dark-card rounded-2xl border border-border dark:border-dark-border w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="p-6">
                                {/* Header */}
                                <div className="flex items-center justify-between mb-5">
                                    <div>
                                        <h3 className="font-bold text-text dark:text-dark-text text-lg">Apply for Position</h3>
                                        <p className="text-xs text-primary font-medium mt-0.5">{applyJob}</p>
                                    </div>
                                    <button onClick={closeModal} className="p-1.5 rounded-lg hover:bg-bg-alt dark:hover:bg-dark-bg transition-colors">
                                        <X size={18} className="text-text-secondary" />
                                    </button>
                                </div>

                                {/* Success */}
                                {status === "success" ? (
                                    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                                        className="text-center py-8">
                                        <div className="w-14 h-14 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center mx-auto mb-4">
                                            <CheckCircle size={28} className="text-green-600 dark:text-green-400" />
                                        </div>
                                        <h4 className="font-bold text-text dark:text-dark-text text-lg mb-1">Lamaran Terkirim!</h4>
                                        <p className="text-sm text-text-secondary dark:text-dark-text-secondary mb-5">
                                            Terima kasih! Tim kami akan menghubungi Anda segera.
                                        </p>
                                        <button onClick={closeModal}
                                            className="px-5 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition-colors">
                                            Tutup
                                        </button>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        {status === "error" && (
                                            <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                                                <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
                                                <p className="text-xs text-red-700 dark:text-red-300">Gagal mengirim. Silakan coba lagi.</p>
                                            </div>
                                        )}
                                        <div>
                                            <label htmlFor="fullName" className="block text-xs font-medium text-text-secondary dark:text-dark-text-secondary mb-1.5">Nama Lengkap *</label>
                                            <input type="text" id="fullName" value={form.fullName} onChange={handleChange} placeholder="Nama lengkap Anda" className={inputClass("fullName")} />
                                            {errors.fullName && <p className="text-[11px] text-red-500 mt-1">{errors.fullName}</p>}
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div>
                                                <label htmlFor="email" className="block text-xs font-medium text-text-secondary dark:text-dark-text-secondary mb-1.5">Email *</label>
                                                <input type="email" id="email" value={form.email} onChange={handleChange} placeholder="email@contoh.com" className={inputClass("email")} />
                                                {errors.email && <p className="text-[11px] text-red-500 mt-1">{errors.email}</p>}
                                            </div>
                                            <div>
                                                <label htmlFor="phone" className="block text-xs font-medium text-text-secondary dark:text-dark-text-secondary mb-1.5">No. Telepon *</label>
                                                <input type="tel" id="phone" value={form.phone} onChange={handleChange} placeholder="08xxxxxxxxxx" className={inputClass("phone")} />
                                                {errors.phone && <p className="text-[11px] text-red-500 mt-1">{errors.phone}</p>}
                                            </div>
                                        </div>
                                        <div>
                                            <label htmlFor="message" className="block text-xs font-medium text-text-secondary dark:text-dark-text-secondary mb-1.5">Pesan / Pengalaman (Opsional)</label>
                                            <textarea id="message" rows={3} value={form.message} onChange={handleChange} placeholder="Ceritakan pengalaman Anda..."
                                                className="w-full px-3.5 py-2.5 bg-bg-alt dark:bg-dark-bg border border-border dark:border-dark-border rounded-lg text-sm text-text dark:text-dark-text placeholder:text-text-secondary/50 dark:placeholder:text-dark-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all resize-none" />
                                        </div>
                                        <button type="submit" disabled={status === "loading"}
                                            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
                                            {status === "loading" ? (
                                                <><Loader2 size={14} className="animate-spin" /> Mengirim...</>
                                            ) : (
                                                <><Send size={14} /> Kirim Lamaran</>
                                            )}
                                        </button>
                                    </form>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}

