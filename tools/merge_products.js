const fs = require('fs');

let appContent = fs.readFileSync('app.js', 'utf8');
const match = appContent.match(/const PRODUCTS = (\[[\s\S]*?\]);\n\n\/\/ ── Categories/);

if (!match) {
    console.error("Could not find PRODUCTS array in app.js");
    process.exit(1);
}

// Safely evaluate the array
const productsStr = match[1];
const PRODUCTS = eval(productsStr);

const scrapedStr = fs.readFileSync('scraped_products.json', 'utf8');
const scrapedProducts = JSON.parse(scrapedStr);

PRODUCTS.forEach(p => {
    // Find matching product in scraped by ID (first 8 chars)
    const scraped = scrapedProducts.find(sp => sp.id === p.id);
    if (scraped) {
        p.price = scraped.price;
        if (scraped.variants) {
            p.variants = scraped.variants;
        } else {
            delete p.variants;
        }
    } else {
        // match by name if id fails
        const scrapedByName = scrapedProducts.find(sp => sp.name.trim() === p.name.trim());
        if (scrapedByName) {
            p.price = scrapedByName.price;
            if (scrapedByName.variants) {
                p.variants = scrapedByName.variants;
            } else {
                delete p.variants;
            }
        }
    }
});

const newProductsStr = 'const PRODUCTS = ' + JSON.stringify(PRODUCTS, null, 2) + ';\n\n// ── Categories';
const newAppContent = appContent.replace(/const PRODUCTS = \[[\s\S]*?\];\n\n\/\/ ── Categories/, newProductsStr);

fs.writeFileSync('app.js', newAppContent);
console.log("Successfully merged prices and variants into app.js");
