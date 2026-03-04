import GalleryPageContent from "@/components/GalleryPageContent";
import PageTransition from "@/components/PageTransition";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Product Gallery | PT. Wijaya Mitra Husada",
    description: "Explore our complete collection of orthopedic medical devices from leading brands — Just Medical, Fule, Youbetter, MJ, and more.",
};

export default function GalleryPage() {
    return <PageTransition><GalleryPageContent /></PageTransition>;
}
