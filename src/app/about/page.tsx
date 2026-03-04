import AboutPageContent from "@/components/AboutPageContent";
import PageTransition from "@/components/PageTransition";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Us | PT. Wijaya Mitra Husada",
    description: "Learn about PT. Wijaya Mitra Husada — Indonesia's leading orthopedic medical device distributor with over 10 years of experience.",
};

export default function AboutPage() {
    return <PageTransition><AboutPageContent /></PageTransition>;
}
