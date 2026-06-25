const https = require('https');
const fs = require('fs');

function fetchPage(page) {
    return new Promise((resolve, reject) => {
        https.get(`https://oilandaura.bareconnect.com/shop?page=${page}&sort=default`, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                const match = data.match(/window\.initialProducts\s*=\s*(\[.*?\]);/);
                if (match) {
                    resolve(JSON.parse(match[1]));
                } else {
                    resolve([]);
                }
            });
        }).on('error', reject);
    });
}

async function scrapeAll() {
    try {
        const p1 = await fetchPage(1);
        const p2 = await fetchPage(2);
        const p3 = await fetchPage(3);
        const all = [...p1, ...p2, ...p3];
        
        const structuredProducts = all.map(p => {
            const prod = {
                id: p.id.substring(0, 8), // just a short id
                name: p.name,
                price: p.price,
                image: p.image
            };
            
            if (p.variants && p.variants.length > 0) {
                const types = {};
                p.variants.forEach(v => {
                    if (!types[v.type]) types[v.type] = [];
                    // Sometimes the name or value differs, we'll just use value
                    const val = v.value || v.name;
                    if (!types[v.type].includes(val)) {
                        types[v.type].push(val);
                    }
                });
                prod.variants = types;
            }
            return prod;
        });
        
        fs.writeFileSync('scraped_products.json', JSON.stringify(structuredProducts, null, 2));
        console.log("Scraped " + structuredProducts.length + " products");
    } catch (e) {
        console.error(e);
    }
}

scrapeAll();
