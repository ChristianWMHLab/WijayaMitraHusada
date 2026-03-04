"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Handshake, Globe, TrendingUp, Building2, MapPin } from "lucide-react";

const manufacturers = [
    {
        name: "Aditus Medical",
        logo: "/images/partners/aditus.png",
        desc: "Swiss-based orthopedic company specializing in innovative spine and trauma solutions with a focus on precision engineering and surgeon-friendly designs.",
        country: "Switzerland",
        products: ["Spine Systems", "Trauma Plates"],
    },
    {
        name: "Fule Medical",
        logo: "/images/partners/fule.png",
        desc: "Leading Chinese orthopedic manufacturer known for high-quality trauma fixation and intramedullary nail systems, serving global markets with trusted products.",
        country: "China (Hong Kong)",
        products: ["Nail Systems", "Trauma Fixation"],
    },
    {
        name: "Just Medical",
        logo: "/images/partners/just-medical.png",
        desc: "International medical device company providing comprehensive orthopedic solutions including joint replacement and fracture fixation systems.",
        country: "International",
        products: ["Arthroplasty", "Bone Plates"],
    },
    {
        name: "Better Medical",
        logo: "/images/partners/better.png",
        desc: "Professional medical device manufacturer with expertise in orthopedic implants, focusing on innovation and quality with CE-certified products.",
        country: "International",
        products: ["Implant Systems", "Instruments"],
    },
];

const hospitals = [
    "RS Abdul Radjak Salemba",
    "RS Agung",
    "RS Akademik UGM Yogyakarta",
    "RS Ananda Bekasi",
    "RS Awal Bross Pekanbaru",
    "RS Bhakti Medicare",
    "RS Bunda Margonda",
    "RS Ciremai Cirebon",
    "RS Elisabeth Bekasi",
    "RS Graha Husada Lampung",
    "RS Harapan Bunda",
    "RS Harum Sisma Medika",
    "RS Hermina Bogor",
    "RS Hermina Ciruas",
    "RS Hermina Depok",
    "RS Hermina Kemayoran",
    "RS Islam Harapan Tegal",
    "RS Islam Jakarta Sukapura",
    "RS JIH Yogyakarta",
    "RS Juwita",
    "RS Kartika Cibadak",
    "RS Kramat",
    "RS Meilia",
    "RS Mekar Sari",
    "RS Mitra Jati Asih",
    "RS MRCC Siloam Semanggi",
    "RS Murni Teguh",
    "RS Pelni",
    "RS Permata Keluarga",
    "RS Port Medika",
    "RS Premiere Bintaro",
    "RS Prima Pekanbaru",
    "RS Primaya Evasari",
    "RS Primaya Karawang",
    "RS Primaya Tangerang",
    "RS Ridwan Meuraksa",
    "RS Sari Asih Serang",
    "RS Siaga Raya",
    "RS Siloam Bekasi Timur",
    "RS Siloam Hospitals Lippo Cikarang",
    "RS Siloam Lippo Village",
    "RS Siloam Rawa Lumbu",
    "RS Sumber Waras",
    "RS Sungai Liat",
    "RS Tk II Iskandar Muda Aceh",
    "RS Vania Bogor",
    "RS Zahira",
    "RSAU Dr. Esnawan",
    "RST. Dr. Soedjone Magelang",
    "RSUD Bojonegoro",
    "RSUD Budhi Asih",
    "RSUD Cibinong Bogor",
    "RSUD Depok",
    "RSUD Dr. M.M. Dunda",
    "RSUD Karawang",
    "RSUD Kota Bekasi",
    "RSUD Kota Bogor",
    "RSUD Kota Mataram",
    "RSUD Leuwiliang Bogor",
    "RSUD Prof Dr. Aloe Saboe",
    "RSUD Sekarwangi",
    "RSUD Sungai Liat",
];

const stats = [
    { icon: Handshake, value: "4+", label: "Manufacturer Partners" },
    { icon: Building2, value: "60+", label: "Hospital Partners" },
    { icon: Globe, value: "15+", label: "Cities Covered" },
    { icon: TrendingUp, value: "200+", label: "Products Distributed" },
];

export default function PartnersPageContent() {
    return (
        <div className="pt-16 bg-white dark:bg-dark-bg">
            {/* Hero */}
            <div className="bg-bg-alt dark:bg-dark-bg-alt">
                <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 lg:py-24">
                    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center max-w-3xl mx-auto">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-light dark:bg-primary/15 text-primary text-xs font-semibold mb-5">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent" /> Our Partners
                        </span>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text dark:text-dark-text leading-[1.15] tracking-tight mb-5">
                            Trusted <span className="gradient-text">Partnerships</span> Nationwide
                        </h1>
                        <p className="text-base lg:text-lg text-text-secondary dark:text-dark-text-secondary leading-relaxed">
                            We collaborate with world-renowned manufacturers and serve over 60 hospitals
                            across Indonesia, delivering premium orthopedic solutions.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Stats */}
            <div className="mx-auto max-w-7xl px-5 lg:px-8 -mt-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {stats.map((stat, i) => (
                        <motion.div key={stat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                            className="bg-white dark:bg-dark-card rounded-xl p-5 shadow-sm border border-border dark:border-dark-border text-center">
                            <div className="w-10 h-10 rounded-lg bg-primary-light dark:bg-primary/15 flex items-center justify-center mx-auto mb-2">
                                <stat.icon size={18} className="text-primary" />
                            </div>
                            <div className="text-2xl font-extrabold text-primary">{stat.value}</div>
                            <div className="text-xs text-text-secondary dark:text-dark-text-secondary">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Manufacturer Partners */}
            <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 lg:py-20">
                <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                    className="text-2xl sm:text-3xl font-extrabold text-text dark:text-dark-text tracking-tight text-center mb-4">
                    Manufacturing <span className="gradient-text">Partners</span>
                </motion.h2>
                <p className="text-center text-text-secondary dark:text-dark-text-secondary mb-10 max-w-xl mx-auto text-sm">
                    We exclusively distribute products from globally recognized orthopedic manufacturers.
                </p>

                <div className="grid sm:grid-cols-2 gap-5">
                    {manufacturers.map((partner, i) => (
                        <motion.div key={partner.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                            className="rounded-xl border border-border dark:border-dark-border bg-white dark:bg-dark-card overflow-hidden hover:shadow-sm transition-shadow">
                            <div className="flex items-center gap-5 p-5">
                                <div className="flex-shrink-0 w-20 h-16 flex items-center justify-center bg-bg-alt dark:bg-dark-bg rounded-lg border border-border dark:border-dark-border px-3">
                                    <Image src={partner.logo} alt={partner.name} width={120} height={40} className="w-auto h-8 object-contain dark:brightness-90" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="font-bold text-text dark:text-dark-text text-sm truncate">{partner.name}</h3>
                                        <span className="flex-shrink-0 text-[10px] px-2 py-0.5 rounded-full bg-primary-light dark:bg-primary/15 text-primary font-medium">{partner.country}</span>
                                    </div>
                                    <p className="text-xs text-text-secondary dark:text-dark-text-secondary leading-relaxed line-clamp-2">{partner.desc}</p>
                                    <div className="flex flex-wrap gap-1.5 mt-2">
                                        {partner.products.map((prod) => (
                                            <span key={prod} className="text-[10px] px-2 py-0.5 rounded bg-bg-alt dark:bg-dark-bg border border-border dark:border-dark-border text-text-secondary dark:text-dark-text-secondary">
                                                {prod}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Hospital Partners */}
            <div className="bg-bg-alt dark:bg-dark-bg-alt py-16 lg:py-20">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">
                    <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                        className="text-2xl sm:text-3xl font-extrabold text-text dark:text-dark-text tracking-tight text-center mb-4">
                        Hospital <span className="gradient-text">Partners</span>
                    </motion.h2>
                    <p className="text-center text-text-secondary dark:text-dark-text-secondary mb-10 max-w-xl mx-auto text-sm">
                        Trusted by over 60 hospitals and medical institutions across Indonesia.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                        {hospitals.map((hospital, i) => (
                            <motion.div
                                key={hospital + i}
                                initial={{ opacity: 0, y: 8 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-20px" }}
                                transition={{ duration: 0.25, delay: Math.min(i * 0.02, 0.6) }}
                                className="flex items-center gap-3 p-3.5 rounded-lg bg-white dark:bg-dark-card border border-border dark:border-dark-border hover:border-primary/25 hover:shadow-sm transition-all"
                            >
                                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary-light dark:bg-primary/15 flex items-center justify-center">
                                    <Building2 size={14} className="text-primary" />
                                </div>
                                <span className="text-sm text-text dark:text-dark-text font-medium leading-tight">{hospital}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA */}
            <div className="bg-primary/5 dark:bg-primary/10 py-14">
                <div className="mx-auto max-w-7xl px-5 lg:px-8 text-center">
                    <h3 className="text-2xl font-extrabold text-text dark:text-dark-text mb-3">Interested in a Partnership?</h3>
                    <p className="text-text-secondary dark:text-dark-text-secondary mb-6 max-w-lg mx-auto text-sm">
                        Whether you&apos;re a hospital looking for orthopedic solutions or a manufacturer seeking distribution in Indonesia, we&apos;d love to hear from you.
                    </p>
                    <Link href="/contact" className="inline-flex items-center px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors text-sm">
                        Contact Us
                    </Link>
                </div>
            </div>
        </div>
    );
}
