import ContactPageContent from "@/components/ContactPageContent";
import PageTransition from "@/components/PageTransition";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact | PT. Wijaya Mitra Husada",
    description: "Get in touch with PT. Wijaya Mitra Husada — our team is ready to help with your orthopedic medical device needs.",
};

export default function ContactPage() {
    return <PageTransition><ContactPageContent /></PageTransition>;
}
