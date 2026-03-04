import PartnersPageContent from "@/components/PartnersPageContent";
import PageTransition from "@/components/PageTransition";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Partners | PT. Wijaya Mitra Husada",
    description: "Our trusted manufacturing partners and 60+ hospital partners across Indonesia.",
};

export default function PartnersPage() {
    return <PageTransition><PartnersPageContent /></PageTransition>;
}
