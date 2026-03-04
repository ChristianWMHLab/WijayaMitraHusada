"use client";

import ProductDetailPage from "@/components/ProductDetailPage";
import { Disc, Minus, Box, Link2, RectangleHorizontal, Anchor } from "lucide-react";

const products = [
    { name: "Pedicle Screw System", desc: "Polyaxial and monoaxial pedicle screws with optimized locking mechanism for secure spinal fixation.", icon: Disc },
    { name: "Titanium Connecting Rods", desc: "Pre-contoured and straight rods in various lengths for spinal correction and stabilization.", icon: Minus },
    { name: "Interbody Fusion Cages", desc: "PEEK and titanium cages designed for anterior and posterior lumbar interbody fusion.", icon: Box },
    { name: "Crosslink Connectors", desc: "Transverse connecting devices for enhanced construct stability in multi-level fixation.", icon: Link2 },
    { name: "Cervical Plate System", desc: "Low-profile anterior cervical plates with self-drilling and self-tapping screws.", icon: RectangleHorizontal },
    { name: "Spinal Hooks & Clamps", desc: "Laminar and pedicle hooks for supplementary fixation in complex spinal deformity correction.", icon: Anchor },
];

const features = [
    "Titanium alloy (Ti-6Al-4V) construction",
    "CE & ISO 13485 certified",
    "Full range of sizes available",
    "Sterile-packed instruments included",
    "Compatible with MRI imaging",
    "Minimally invasive options",
    "Comprehensive surgical training",
    "24/7 technical support",
];

export default function SpinePage() {
    return (
        <ProductDetailPage
            category="Spine Products"
            tagline="Advanced Spinal Fixation Systems"
            description="Our comprehensive spine product line includes pedicle screw systems, titanium connecting rods, interbody cages, and cervical plates — all designed for maximum stability and optimal patient outcomes."
            image="/images/spine.png"
            accentClass="bg-cyan-50 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400"
            products={products}
            features={features}
        />
    );
}
