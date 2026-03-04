const fs = require('fs');
const path = require('path');

const galleryRoot = path.join(__dirname, '..', 'public', 'images', 'gallery');

function cleanName(filename) {
    return filename
        .replace(/\.(jpg|jpeg|png|webp)$/i, '')
        .replace(/^gambar[_ ]/i, '')
        .replace(/^Gambar_page-\s*/i, '')
        .replace(/_pages?-to-jpg-\d+\s*/i, '')
        .replace(/_page-\d+\s*/i, '')
        .replace(/^\d+\s+/, '')
        .replace(/[_-]/g, ' ')
        .trim();
}

function scanDir(dir, brand, subfolder) {
    const results = [];
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            results.push(...scanDir(fullPath, brand, entry.name));
        } else if (/\.(jpg|jpeg|png|webp)$/i.test(entry.name)) {
            const enc = encodeURIComponent;
            const src = subfolder
                ? `/images/gallery/${enc(brand)}/${enc(subfolder)}/${enc(entry.name)}`
                : `/images/gallery/${enc(brand)}/${enc(entry.name)}`;
            results.push({
                name: cleanName(entry.name),
                src,
                brand,
                subfolder: subfolder || brand,
            });
        }
    }
    return results;
}

const brands = fs.readdirSync(galleryRoot, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name);

const allImages = [];
for (const brand of brands) {
    allImages.push(...scanDir(path.join(galleryRoot, brand), brand, ''));
}

let sql = `-- Gallery Images Table
CREATE TABLE IF NOT EXISTS gallery_images (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  src TEXT NOT NULL,
  brand TEXT NOT NULL,
  subfolder TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read" ON gallery_images
  FOR SELECT TO anon USING (true);

-- Seed data (${allImages.length} images)
INSERT INTO gallery_images (name, src, brand, subfolder) VALUES
`;

const values = allImages.map(img => {
    const n = img.name.replace(/'/g, "''");
    const s = img.src.replace(/'/g, "''");
    return `  ('${n}', '${s}', '${img.brand}', '${img.subfolder}')`;
});

sql += values.join(',\n') + ';\n';

const outPath = path.join(__dirname, '..', 'gallery_seed.sql');
fs.writeFileSync(outPath, sql);
console.log(`Generated SQL with ${allImages.length} images -> ${outPath}`);
