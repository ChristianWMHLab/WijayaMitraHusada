"use client";

import ProductDetailPage from "@/components/ProductDetailPage";
import { RectangleHorizontal, Wrench, CircleDot, Layers, GitMerge, Grid2x2 } from "lucide-react";

const products = [
    { name: "Anatomical Locking Plates", desc: "Pre-contoured plates designed for specific fracture locations — distal radius, proximal humerus, and more.", icon: RectangleHorizontal },
    { name: "Reconstruction Plates", desc: "Malleable plates for complex fracture patterns requiring intraoperative contouring.", icon: Layers },
    { name: "Cortical & Cancellous Screws", desc: "Self-tapping screws in various sizes for cortical and cancellous bone fixation.", icon: CircleDot },
    { name: "Locking Compression Plates (LCP)", desc: "Combination holes allowing both conventional and locking screw placement.", icon: GitMerge },
    { name: "Dynamic Hip Screws (DHS)", desc: "Sliding hip screw system for intertrochanteric and basicervical fractures.", icon: Wrench },
    { name: "Small Fragment Systems", desc: "Mini plates and screws for hand, foot, and facial fracture fixation.", icon: Grid2x2 },
];

const features = [
    "Anatomically pre-contoured designs",
    "Stainless steel & titanium options",
    "Low-profile plate designs",
    "Color-coded instrument sets",
    "Comprehensive size ranges",
    "Self-drilling/self-tapping screws",
    "Sterile-packed delivery available",
    "Surgical technique guides included",
];

export default function TraumaPage() {
    return (
        <ProductDetailPage
            category="Trauma Products"
            tagline="Comprehensive Fracture Fixation Solutions"
            description="Our trauma product range covers the full spectrum of orthopedic fracture management — from anatomical locking plates and compression systems to reconstruction plates and small fragment fixation."
            image="/images/trauma.png"
            accentClass="bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
            products={products}
            features={features}
        />
    );
}
