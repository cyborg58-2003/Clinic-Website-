const fs = require('fs');
const path = require('path');

const gynePath = path.join(__dirname, '../src/lib/treatments/gynecology.ts');
let gyneContent = fs.readFileSync(gynePath, 'utf8');

const regexRelated = /"pcos"/g;
gyneContent = gyneContent.replace(regexRelated, '"pmos"');

fs.writeFileSync(gynePath, gyneContent);
console.log("Updated relatedSlugs to pmos");
