import ProductsPageContent from "@/components/ProductsPageContent";
import PageTransition from "@/components/PageTransition";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Products | PT. Wijaya Mitra Husada",
    description: "Browse our premium orthopedic medical devices — Spine, Trauma, Nail, and Arthroplasty products from world-renowned manufacturers.",
};

export default function ProductsPage() {
    return <PageTransition><ProductsPageContent /></PageTransition>;
}
