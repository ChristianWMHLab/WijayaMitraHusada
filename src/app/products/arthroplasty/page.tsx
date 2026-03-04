"use client";

import ProductDetailPage from "@/components/ProductDetailPage";
import { CircleDot, Gem, Orbit, PieChart, Cog, Droplets } from "lucide-react";

const products = [
    { name: "Total Knee Replacement (TKR)", desc: "Cemented and cementless knee prosthetics with posterior-stabilized and cruciate-retaining options.", icon: CircleDot },
    { name: "Total Hip Replacement (THR)", desc: "Modular hip stems, acetabular cups, and femoral heads in various bearing surfaces.", icon: Orbit },
    { name: "Bipolar Hip Prosthesis", desc: "Self-centering bipolar heads for hemiarthroplasty in elderly femoral neck fractures.", icon: Gem },
    { name: "Unicompartmental Knee", desc: "Minimally invasive partial knee replacement for single-compartment arthritis.", icon: PieChart },
    { name: "Revision Joint Systems", desc: "Specialized long-stem and augmented components for complex revision arthroplasty cases.", icon: Cog },
    { name: "Bone Cement & Accessories", desc: "Antibiotic-loaded bone cement, mixing systems, and pressurization accessories.", icon: Droplets },
];

const features = [
    "CoCr & Titanium alloy materials",
    "Highly crosslinked polyethylene",
    "Ceramic bearing options",
    "Extensive size range for all patients",
    "Trial components for accurate sizing",
    "Porous coated for biological fixation",
    "Patient-matched instrumentation",
    "Post-operative rehab support",
];

export default function ArthroplastyPage() {
    return (
        <ProductDetailPage
            category="Arthroplasty Products"
            tagline="Advanced Joint Replacement Solutions"
            description="Our arthroplasty product line includes total knee and total hip replacement systems, unicompartmental options, and revision components — all crafted from premium materials for longevity and patient comfort."
            image="/images/arthroplasty.png"
            accentClass="bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
            products={products}
            features={features}
        />
    );
}
