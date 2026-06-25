const fs = require('fs');

function extractFromFile(file) {
    const content = fs.readFileSync(file, 'utf8');
    const match = content.match(/window\.initialProducts\s*=\s*(\[.*?\]);/);
    if (match) {
        try {
            const products = JSON.parse(match[1]);
            const variantMap = {};
            products.forEach(p => {
                if (p.variants && p.variants.length > 0) {
                    // Group variants by type (e.g. size, color)
                    const types = {};
                    p.variants.forEach(v => {
                        if (!types[v.type]) types[v.type] = [];
                        if (!types[v.type].includes(v.value)) {
                            types[v.type].push(v.value);
                        }
                    });
                    variantMap[p.name] = types;
                }
            });
            return variantMap;
        } catch (e) { console.error("Error parsing", file, e); }
    }
    return {};
}

const p1 = extractFromFile('/home/demiurge/.gemini/antigravity-ide/brain/8a18340a-8540-4ad8-a7b2-b4350309e422/.system_generated/steps/49/content.md');
const p2 = extractFromFile('/home/demiurge/.gemini/antigravity-ide/brain/8a18340a-8540-4ad8-a7b2-b4350309e422/.system_generated/steps/5/content.md');
const p3 = extractFromFile('/home/demiurge/.gemini/antigravity-ide/brain/8a18340a-8540-4ad8-a7b2-b4350309e422/.system_generated/steps/21/content.md');

console.log(JSON.stringify({ ...p1, ...p2, ...p3 }, null, 2));
