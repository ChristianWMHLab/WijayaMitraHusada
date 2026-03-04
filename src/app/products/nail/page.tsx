"use client";

import ProductDetailPage from "@/components/ProductDetailPage";
import { Cylinder, ArrowDownUp, Bone, MoveVertical, ArrowDown, Crosshair } from "lucide-react";

const products = [
    { name: "Femoral Nail System", desc: "Antegrade and retrograde femoral nails for diaphyseal and distal femur fractures.", icon: Cylinder },
    { name: "Tibial Nail System", desc: "Solid and cannulated tibial nails with multi-directional locking options.", icon: ArrowDownUp },
    { name: "Proximal Femoral Nail (PFN)", desc: "Cephalomedullary nails for intertrochanteric and subtrochanteric fractures.", icon: Bone },
    { name: "Humeral Nail System", desc: "Straight and curved humeral nails for diaphyseal fracture stabilization.", icon: MoveVertical },
    { name: "Supracondylar Nail", desc: "Retrograde nails designed for distal femoral fractures with articular involvement.", icon: ArrowDown },
    { name: "Expert Nail Systems", desc: "Advanced nails with angular stability locking for complex fracture patterns.", icon: Crosshair },
];

const features = [
    "Solid & cannulated options",
    "Multi-directional locking",
    "Titanium alloy construction",
    "Minimally invasive insertion",
    "Comprehensive length & diameter range",
    "Radiographic targeting guides",
    "Single-use sterile instruments",
    "Detailed surgical technique guides",
];

export default function NailPage() {
    return (
        <ProductDetailPage
            category="Nail Products"
            tagline="Precision Intramedullary Nail Systems"
            description="Our intramedullary nail product line offers advanced fixation solutions for long bone fractures — featuring multi-directional locking, minimally invasive insertion techniques, and a comprehensive range of sizes."
            image="/images/nail.png"
            accentClass="bg-violet-50 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400"
            products={products}
            features={features}
        />
    );
}
