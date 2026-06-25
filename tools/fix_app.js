const fs = require('fs');

let content = fs.readFileSync('app.js', 'utf8');

const variantsMap = {
  "Perfume oils": { "size": ["6ml"] },
  "Ur way": { "size": ["100ml"] },
  "Elysia": { "size": ["100ml"] },
  "Barakkat": { "size": ["100ml"], "color": ["White", "black", "red"] },
  "Body splash": { "size": ["50ml"], "color": ["pink", "Red", "yellow", "blue", "purple"] },
  "Chilly": { "color": ["white&purple", "Green", "Blue", "White&Blue", "purple"] },
  "Tommy Hilfiger": { "size": ["XL", "XXL", "S", "M", "L", "XXXL"] },
  "Romper": { "size": ["large", "Small", "extra large", "medium"], "color": ["brown", "cream", "Green", "black", "blue", "pink"] }
};

const originalPrices = {
  "Perfume oils": 3.11,
  "Ur way": 14.24,
  "Elysia": 14.24,
  "Barakkat": 14.24,
  "Chilly": 7.56,
  "Tomford Noir": 7.56,
  "Black Opium": 7.56,
  "Chloe": 7.56,
  "Lancome paris": 7.56,
  "Versace Eros": 7.56,
  "One Million": 7.56,
  "Creed aventus": 7.56,
  "Ophelia": 14.24,
  "Elysia vanilla": 15.13,
  "After effect (suBlume 50ml)": 8.01,
  "Mousuf": 16.02,
  "Yara": 27.59,
  "Rococo": 12.46,
  "Sublime- Lataffa": 27.59,
  "9pm - Afnan": 42.72,
  "Eclaire Empire-50ml": 7.12,
  "D&G": 7.12,
  "Calvin Klein": 7.12,
  "Tommy Hilfiger": 7.12,
  "50ml- Eclaire pink": 7.12,
  "Barries weekend pink": 14.24,
  "Lataffa Khamrah": 34.71,
  "Matelot": 15.13,
  "Club de nuit intense man": 41.83,
  "Eclaire 50ml": 7.12
};

// Handle duplicate names (Romper)
let romperCount = 0;

content = content.replace(/name: "(.*?)",\s*price: ([\d.]+),/g, (match, name, price) => {
    let newPrice = originalPrices[name];
    if (name === "Romper") {
        newPrice = romperCount === 0 ? 10.68 : 11.57;
        romperCount++;
    }
    if (newPrice === undefined) newPrice = price; // fallback
    
    let rep = `name: "${name}",\n    price: ${newPrice},`;
    
    if (variantsMap[name]) {
        rep += `\n    variants: ${JSON.stringify(variantsMap[name])},`;
    }
    
    return rep;
});

fs.writeFileSync('app.js', content);
console.log("Updated app.js");
