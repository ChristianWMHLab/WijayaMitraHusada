const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const SUPABASE_URL = 'https://efaabhewzvghkwlsthue.supabase.co';
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || 'YOUR_SERVICE_ROLE_KEY_HERE';
const BUCKET = 'gallery';

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);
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

function collectFiles(dir, brand, subfolder) {
    const results = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (entry.isDirectory()) {
            results.push(...collectFiles(path.join(dir, entry.name), brand, entry.name));
        } else if (/\.(jpg|jpeg|png|webp)$/i.test(entry.name)) {
            const storagePath = subfolder
                ? `${brand}/${subfolder}/${entry.name}`
                : `${brand}/${entry.name}`;
            results.push({
                localPath: path.join(dir, entry.name),
                storagePath,
                name: cleanName(entry.name),
                brand,
                subfolder: subfolder || brand,
            });
        }
    }
    return results;
}

async function main() {
    console.log('=== Supabase Gallery Upload ===\n');

    // Step 1: Create bucket if needed
    console.log('1. Checking bucket...');
    const { data: buckets } = await supabase.storage.listBuckets();
    const exists = buckets?.some(b => b.name === BUCKET);

    if (!exists) {
        console.log('   Creating public bucket "gallery"...');
        const { error } = await supabase.storage.createBucket(BUCKET, { public: true });
        if (error) {
            console.error('   Error creating bucket:', error.message);
            console.log('   Please create the bucket manually in Supabase Dashboard > Storage');
            return;
        }
        console.log('   Bucket created!');
    } else {
        console.log('   Bucket already exists!');
    }

    // Step 2: Collect files
    const brands = fs.readdirSync(galleryRoot, { withFileTypes: true })
        .filter(d => d.isDirectory())
        .map(d => d.name);

    const allFiles = [];
    for (const brand of brands) {
        allFiles.push(...collectFiles(path.join(galleryRoot, brand), brand, ''));
    }
    console.log(`\n2. Found ${allFiles.length} images to upload\n`);

    // Step 3: Upload
    let success = 0, failed = 0;
    for (let i = 0; i < allFiles.length; i++) {
        const file = allFiles[i];
        const fileBuffer = fs.readFileSync(file.localPath);
        const ext = path.extname(file.localPath).toLowerCase();
        const contentType = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';

        const { error } = await supabase.storage
            .from(BUCKET)
            .upload(file.storagePath, fileBuffer, {
                contentType,
                upsert: true,
            });

        if (error) {
            console.log(`   [FAIL] ${file.storagePath}: ${error.message}`);
            failed++;
        } else {
            success++;
        }

        // Progress
        if ((i + 1) % 10 === 0 || i === allFiles.length - 1) {
            console.log(`   Progress: ${i + 1}/${allFiles.length} (${success} ok, ${failed} fail)`);
        }
    }

    console.log(`\n3. Upload complete: ${success} success, ${failed} failed\n`);

    // Step 4: Generate DB seed with Supabase Storage URLs
    const baseUrl = `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}`;

    // Clear existing data and insert fresh
    let sql = `-- Clear old data\nDELETE FROM gallery_images;\n\n-- Insert with Supabase Storage URLs (${allFiles.length} images)\nINSERT INTO gallery_images (name, src, brand, subfolder) VALUES\n`;

    const values = allFiles.map(f => {
        const url = `${baseUrl}/${encodeURIComponent(f.brand)}/${f.subfolder !== f.brand ? encodeURIComponent(f.subfolder) + '/' : ''}${encodeURIComponent(path.basename(f.localPath))}`;
        const n = f.name.replace(/'/g, "''");
        return `  ('${n}', '${url}', '${f.brand}', '${f.subfolder}')`;
    });

    sql += values.join(',\n') + ';\n';

    const sqlPath = path.join(__dirname, '..', 'gallery_seed_storage.sql');
    fs.writeFileSync(sqlPath, sql);
    console.log(`4. Generated SQL seed -> ${sqlPath}`);
    console.log(`\n   Base URL: ${baseUrl}/`);
    console.log('\n=== Done! Run gallery_seed_storage.sql in Supabase SQL Editor ===');
}

main().catch(console.error);
