"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, Loader2, CheckCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";

const contactInfo = [
    { icon: MapPin, title: "Address", detail: "Jl. Lele II No. 25 Kayuringin Jaya, Bekasi Selatan, Jawa Barat, 17144" },
    { icon: Phone, title: "Phone", detail: "021-82747777" },
    { icon: Mail, title: "E-mail", detail: "wijayamitrahusada@gmail.com" },
    { icon: Clock, title: "Business Hours", detail: "Mon – Fri: 08:00 – 17:00 WIB" },
];

export default function Contact() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = () => {
        const e: Record<string, string> = {};
        if (!form.name.trim()) e.name = "Nama wajib diisi";
        if (!form.email.trim()) e.email = "Email wajib diisi";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Format email tidak valid";
        if (!form.message.trim()) e.message = "Pesan wajib diisi";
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
            const { error } = await supabase.from("contact_messages").insert({
                full_name: form.name,
                email: form.email,
                company: form.subject || null,
                interest: null,
                message: form.message,
            });
            if (error) throw error;
            setStatus("success");
            setForm({ name: "", email: "", subject: "", message: "" });
        } catch {
            setStatus("idle");
        }
    };

    return (
        <section id="contact" className="py-20 lg:py-28 bg-bg-alt dark:bg-dark-bg-alt">
            <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <span className="inline-block px-3 py-1 bg-primary-light dark:bg-primary/15 text-primary text-xs font-semibold rounded-full mb-4">
                        Contact Us
                    </span>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-text dark:text-dark-text tracking-tight mb-4">
                        Get in Touch <span className="gradient-text">With Us</span>
                    </h2>
                    <p className="mx-auto max-w-xl text-base text-text-secondary dark:text-dark-text-secondary leading-relaxed">
                        Questions about our products? Reach out — our team will respond promptly.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-5 gap-6 lg:gap-10">
                    {/* Info Cards */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="lg:col-span-2 space-y-3"
                    >
                        {contactInfo.map((item, i) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 12 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.3, delay: 0.15 + i * 0.06 }}
                                className="flex items-start gap-3.5 p-4 bg-white dark:bg-dark-card rounded-xl border border-border dark:border-dark-border"
                            >
                                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary-light dark:bg-primary/15 flex items-center justify-center">
                                    <item.icon size={18} className="text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-text dark:text-dark-text text-sm mb-0.5">{item.title}</h4>
                                    <p className="text-xs text-text-secondary dark:text-dark-text-secondary leading-relaxed">{item.detail}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.15 }}
                        className="lg:col-span-3"
                    >
                        <div className="bg-white dark:bg-dark-card rounded-xl border border-border dark:border-dark-border p-6 lg:p-8">
                            <h3 className="font-bold text-text dark:text-dark-text text-lg mb-5">Send us a message</h3>

                            {status === "success" && (
                                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center gap-3 p-4 mb-5 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                                    <CheckCircle size={18} className="text-green-600 dark:text-green-400 flex-shrink-0" />
                                    <div>
                                        <p className="text-sm font-semibold text-green-800 dark:text-green-300">Pesan Terkirim!</p>
                                        <p className="text-xs text-green-700 dark:text-green-400">Tim kami akan menghubungi Anda dalam 1x24 jam.</p>
                                    </div>
                                </motion.div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="name" className="block text-xs font-medium text-text-secondary dark:text-dark-text-secondary mb-1.5">Full Name *</label>
                                        <input type="text" id="name" value={form.name} onChange={handleChange} placeholder="Your name"
                                            className={`w-full px-3.5 py-2.5 bg-bg-alt dark:bg-dark-bg border rounded-lg text-sm text-text dark:text-dark-text placeholder:text-text-secondary/50 dark:placeholder:text-dark-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all ${errors.name ? "border-red-400 dark:border-red-500" : "border-border dark:border-dark-border"}`} />
                                        {errors.name && <p className="text-[11px] text-red-500 mt-1">{errors.name}</p>}
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-xs font-medium text-text-secondary dark:text-dark-text-secondary mb-1.5">Email Address *</label>
                                        <input type="email" id="email" value={form.email} onChange={handleChange} placeholder="your@email.com"
                                            className={`w-full px-3.5 py-2.5 bg-bg-alt dark:bg-dark-bg border rounded-lg text-sm text-text dark:text-dark-text placeholder:text-text-secondary/50 dark:placeholder:text-dark-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all ${errors.email ? "border-red-400 dark:border-red-500" : "border-border dark:border-dark-border"}`} />
                                        {errors.email && <p className="text-[11px] text-red-500 mt-1">{errors.email}</p>}
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="subject" className="block text-xs font-medium text-text-secondary dark:text-dark-text-secondary mb-1.5">Subject</label>
                                    <input type="text" id="subject" value={form.subject} onChange={handleChange} placeholder="How can we help?"
                                        className="w-full px-3.5 py-2.5 bg-bg-alt dark:bg-dark-bg border border-border dark:border-dark-border rounded-lg text-sm text-text dark:text-dark-text placeholder:text-text-secondary/50 dark:placeholder:text-dark-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all" />
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-xs font-medium text-text-secondary dark:text-dark-text-secondary mb-1.5">Message *</label>
                                    <textarea id="message" rows={4} value={form.message} onChange={handleChange} placeholder="Tell us about your needs..."
                                        className={`w-full px-3.5 py-2.5 bg-bg-alt dark:bg-dark-bg border rounded-lg text-sm text-text dark:text-dark-text placeholder:text-text-secondary/50 dark:placeholder:text-dark-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all resize-none ${errors.message ? "border-red-400 dark:border-red-500" : "border-border dark:border-dark-border"}`} />
                                    {errors.message && <p className="text-[11px] text-red-500 mt-1">{errors.message}</p>}
                                </div>
                                <button
                                    type="submit"
                                    disabled={status === "loading"}
                                    className="group inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    {status === "loading" ? (
                                        <><Loader2 size={14} className="animate-spin" /> Sending...</>
                                    ) : (
                                        <>Send Message <Send size={14} className="group-hover:translate-x-0.5 transition-transform" /></>
                                    )}
                                </button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
