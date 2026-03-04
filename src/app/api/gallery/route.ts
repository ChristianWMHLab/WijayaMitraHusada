import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
    const { data: images, error } = await supabase
        .from("gallery_images")
        .select("name, src, brand, subfolder")
        .order("brand")
        .order("subfolder")
        .order("name");

    if (error) {
        return NextResponse.json({ images: [], brands: [] }, { status: 500 });
    }

    // Auto-generate brand tabs from data
    const brandSet = new Set(images.map((i: { brand: string }) => i.brand));
    const brands = [
        { id: "all", label: "Semua" },
        ...Array.from(brandSet).map((b: string) => ({
            id: b,
            label: b.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
        })),
    ];

    return NextResponse.json({ images, brands });
}
