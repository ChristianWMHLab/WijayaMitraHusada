"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

const contactInfo = [
    { icon: MapPin, title: "Office Address", detail: "Jl. Lele II No. 25 Kayuringin Jaya, Bekasi Selatan, Jawa Barat, 17144", sub: "Indonesia" },
    { icon: Phone, title: "Phone Number", detail: "021-82747777", sub: "Mon–Fri, 08:00–17:00 WIB" },
    { icon: Mail, title: "Email Address", detail: "wijayamitrahusada@gmail.com", sub: "We reply within 24 hours" },
    { icon: Clock, title: "Business Hours", detail: "Monday – Friday", sub: "08:00 – 17:00 WIB" },
];

export default function ContactPageContent() {
    const [form, setForm] = useState({ fullName: "", email: "", company: "", interest: "", message: "" });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = () => {
        const e: Record<string, string> = {};
        if (!form.fullName.trim()) e.fullName = "Nama wajib diisi";
        if (!form.email.trim()) e.email = "Email wajib diisi";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Format email tidak valid";
        if (!form.message.trim()) e.message = "Pesan wajib diisi";
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        setForm((prev) => ({ ...prev, [id]: value }));
        if (errors[id]) setErrors((prev) => ({ ...prev, [id]: "" }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        setStatus("loading");

        try {
            const { error } = await supabase.from("contact_messages").insert({
                full_name: form.fullName,
                email: form.email,
                company: form.company || null,
                interest: form.interest || null,
                message: form.message,
            });

            if (error) throw error;
            setStatus("success");
            setForm({ fullName: "", email: "", company: "", interest: "", message: "" });
        } catch {
            setStatus("error");
        }
    };

    return (
        <div className="pt-16 bg-white dark:bg-dark-bg">
            {/* Hero */}
            <div className="bg-bg-alt dark:bg-dark-bg-alt">
                <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 lg:py-24">
                    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center max-w-3xl mx-auto">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-light dark:bg-primary/15 text-primary text-xs font-semibold mb-5">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent" /> Contact Us
                        </span>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text dark:text-dark-text leading-[1.15] tracking-tight mb-5">
                            Let&apos;s <span className="gradient-text">Connect</span>
                        </h1>
                        <p className="text-base lg:text-lg text-text-secondary dark:text-dark-text-secondary leading-relaxed">
                            Have questions about our products? Want to request a catalog? Our team is ready to assist you.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Contact Info Cards */}
            <div className="mx-auto max-w-7xl px-5 lg:px-8 -mt-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {contactInfo.map((item, i) => (
                        <motion.div key={item.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                            className="p-5 rounded-xl border border-border dark:border-dark-border bg-white dark:bg-dark-card shadow-sm">
                            <div className="w-10 h-10 rounded-lg bg-primary-light dark:bg-primary/15 flex items-center justify-center mb-3">
                                <item.icon size={18} className="text-primary" />
                            </div>
                            <h4 className="font-semibold text-text dark:text-dark-text text-sm mb-0.5">{item.title}</h4>
                            <p className="text-sm text-text dark:text-dark-text font-medium">{item.detail}</p>
                            <p className="text-xs text-text-secondary dark:text-dark-text-secondary mt-0.5">{item.sub}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Form + Map */}
            <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 lg:py-20">
                <div className="grid lg:grid-cols-5 gap-8 lg:gap-10">
                    {/* Form */}
                    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                        transition={{ duration: 0.5 }} className="lg:col-span-3">
                        <div className="bg-white dark:bg-dark-card rounded-2xl border border-border dark:border-dark-border p-6 lg:p-8">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-lg bg-primary-light dark:bg-primary/15 flex items-center justify-center">
                                    <MessageCircle size={18} className="text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-text dark:text-dark-text text-lg">Send a Message</h3>
                                    <p className="text-xs text-text-secondary dark:text-dark-text-secondary">Fill out the form and we&#39;ll get back to you within 24 hours.</p>
                                </div>
                            </div>

                            {/* Success Message */}
                            {status === "success" && (
                                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center gap-3 p-4 mb-6 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                                    <CheckCircle size={18} className="text-green-600 dark:text-green-400 flex-shrink-0" />
                                    <div>
                                        <p className="text-sm font-semibold text-green-800 dark:text-green-300">Pesan Terkirim!</p>
                                        <p className="text-xs text-green-700 dark:text-green-400">Terima kasih, tim kami akan menghubungi Anda dalam 1x24 jam.</p>
                                    </div>
                                </motion.div>
                            )}

                            {status === "error" && (
                                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center gap-3 p-4 mb-6 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                                    <AlertCircle size={18} className="text-red-600 dark:text-red-400 flex-shrink-0" />
                                    <p className="text-sm text-red-800 dark:text-red-300">Gagal mengirim pesan. Silakan coba lagi.</p>
                                </motion.div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="fullName" className="block text-xs font-medium text-text-secondary dark:text-dark-text-secondary mb-1.5">Full Name *</label>
                                        <input type="text" id="fullName" value={form.fullName} onChange={handleChange} placeholder="Your full name"
                                            className={`w-full px-3.5 py-2.5 bg-bg-alt dark:bg-dark-bg border rounded-lg text-sm text-text dark:text-dark-text placeholder:text-text-secondary/50 dark:placeholder:text-dark-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all ${errors.fullName ? "border-red-400 dark:border-red-500" : "border-border dark:border-dark-border"}`} />
                                        {errors.fullName && <p className="text-[11px] text-red-500 mt-1">{errors.fullName}</p>}
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-xs font-medium text-text-secondary dark:text-dark-text-secondary mb-1.5">Email Address *</label>
                                        <input type="email" id="email" value={form.email} onChange={handleChange} placeholder="your@email.com"
                                            className={`w-full px-3.5 py-2.5 bg-bg-alt dark:bg-dark-bg border rounded-lg text-sm text-text dark:text-dark-text placeholder:text-text-secondary/50 dark:placeholder:text-dark-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all ${errors.email ? "border-red-400 dark:border-red-500" : "border-border dark:border-dark-border"}`} />
                                        {errors.email && <p className="text-[11px] text-red-500 mt-1">{errors.email}</p>}
                                    </div>
                                </div>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="company" className="block text-xs font-medium text-text-secondary dark:text-dark-text-secondary mb-1.5">Hospital / Company</label>
                                        <input type="text" id="company" value={form.company} onChange={handleChange} placeholder="Your institution"
                                            className="w-full px-3.5 py-2.5 bg-bg-alt dark:bg-dark-bg border border-border dark:border-dark-border rounded-lg text-sm text-text dark:text-dark-text placeholder:text-text-secondary/50 dark:placeholder:text-dark-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all" />
                                    </div>
                                    <div>
                                        <label htmlFor="interest" className="block text-xs font-medium text-text-secondary dark:text-dark-text-secondary mb-1.5">Product Interest</label>
                                        <select id="interest" value={form.interest} onChange={handleChange}
                                            className="w-full px-3.5 py-2.5 bg-bg-alt dark:bg-dark-bg border border-border dark:border-dark-border rounded-lg text-sm text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all">
                                            <option value="">Select a category</option>
                                            <option value="spine">Spine Products</option>
                                            <option value="trauma">Trauma Products</option>
                                            <option value="nail">Nail Products</option>
                                            <option value="arthroplasty">Arthroplasty Products</option>
                                            <option value="general">General Inquiry</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-xs font-medium text-text-secondary dark:text-dark-text-secondary mb-1.5">Message *</label>
                                    <textarea id="message" rows={5} value={form.message} onChange={handleChange} placeholder="Tell us about your needs..."
                                        className={`w-full px-3.5 py-2.5 bg-bg-alt dark:bg-dark-bg border rounded-lg text-sm text-text dark:text-dark-text placeholder:text-text-secondary/50 dark:placeholder:text-dark-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all resize-none ${errors.message ? "border-red-400 dark:border-red-500" : "border-border dark:border-dark-border"}`} />
                                    {errors.message && <p className="text-[11px] text-red-500 mt-1">{errors.message}</p>}
                                </div>
                                <button
                                    type="submit"
                                    disabled={status === "loading"}
                                    className="group inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors text-sm w-full sm:w-auto justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    {status === "loading" ? (
                                        <><Loader2 size={14} className="animate-spin" /> Sending...</>
                                    ) : (
                                        <><Send size={14} className="group-hover:translate-x-0.5 transition-transform" /> Send Message</>
                                    )}
                                </button>
                            </form>
                        </div>
                    </motion.div>

                    {/* Map / Location */}
                    <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }} className="lg:col-span-2">
                        <div className="bg-white dark:bg-dark-card rounded-2xl border border-border dark:border-dark-border overflow-hidden h-full flex flex-col">
                            <div className="aspect-[4/3] lg:flex-1 relative bg-neutral-100 dark:bg-dark-bg">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1983.1!2d106.9891021083913!3d-6.246553433183101!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTQnNDcuNiJTIDEwNsKwNTknMjAuOCJF!5e0!3m2!1sid!2sid!4v1709000000000"
                                    className="w-full h-full border-0"
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="WMH Office Location"
                                />
                            </div>
                            <div className="p-4 border-t border-border dark:border-dark-border">
                                <p className="text-xs text-text-secondary dark:text-dark-text-secondary">
                                    <strong className="text-text dark:text-dark-text">Office:</strong> Jl. Lele II No. 25, Kayuringin Jaya, Bekasi Selatan, Jawa Barat 17144
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
