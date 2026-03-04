import Career from "@/components/Career";
import PageTransition from "@/components/PageTransition";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Career | PT. Wijaya Mitra Husada",
    description: "Join our team — explore career opportunities at PT. Wijaya Mitra Husada, Indonesia's leading orthopedic medical device distributor.",
};

export default function CareerPage() {
    return <PageTransition><Career /></PageTransition>;
}
