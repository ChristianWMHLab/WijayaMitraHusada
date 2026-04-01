import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const GALLERY_DIR = path.join(process.cwd(), "public", "images", "gallery");
const ALLOWED_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);

interface GalleryImage {
    name: string;
    src: string;
    brand: string;
    subfolder: string;
}

function scanGallery(): GalleryImage[] {
    const images: GalleryImage[] = [];

    if (!fs.existsSync(GALLERY_DIR)) return images;

    const brands = fs.readdirSync(GALLERY_DIR, { withFileTypes: true });

    for (const brandEntry of brands) {
        if (!brandEntry.isDirectory()) continue;
        const brand = brandEntry.name;
        const brandPath = path.join(GALLERY_DIR, brand);

        // Check for files directly in brand folder
        const brandContents = fs.readdirSync(brandPath, { withFileTypes: true });

        for (const item of brandContents) {
            if (item.isFile() && ALLOWED_EXT.has(path.extname(item.name).toLowerCase())) {
                const nameWithoutExt = path.parse(item.name).name;
                images.push({
                    name: nameWithoutExt,
                    src: `/images/gallery/${brand}/${encodeURIComponent(item.name)}`,
                    brand,
                    subfolder: "",
                });
            } else if (item.isDirectory()) {
                // Scan subfolder
                const subfolder = item.name;
                const subfolderPath = path.join(brandPath, subfolder);
                const subContents = fs.readdirSync(subfolderPath, { withFileTypes: true });

                for (const file of subContents) {
                    if (file.isFile() && ALLOWED_EXT.has(path.extname(file.name).toLowerCase())) {
                        const nameWithoutExt = path.parse(file.name).name;
                        images.push({
                            name: nameWithoutExt,
                            src: `/images/gallery/${brand}/${encodeURIComponent(subfolder)}/${encodeURIComponent(file.name)}`,
                            brand,
                            subfolder,
                        });
                    }
                }
            }
        }
    }

    // Sort by brand, subfolder, name
    images.sort((a, b) =>
        a.brand.localeCompare(b.brand) ||
        a.subfolder.localeCompare(b.subfolder) ||
        a.name.localeCompare(b.name)
    );

    return images;
}

export async function GET() {
    try {
        const images = scanGallery();

        // Auto-generate brand tabs from data
        const brandSet = new Set(images.map((i) => i.brand));
        const brands = [
            { id: "all", label: "Semua" },
            ...Array.from(brandSet).map((b) => ({
                id: b,
                label: b
                    .split("-")
                    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                    .join(" "),
            })),
        ];

        return NextResponse.json({ images, brands });
    } catch {
        return NextResponse.json({ images: [], brands: [] }, { status: 500 });
    }
}
