const fs = require('fs');
const path = require('path');

// 1. Update HomePage.tsx
const homePath = path.join(__dirname, '../src/pages/HomePage.tsx');
let homeContent = fs.readFileSync(homePath, 'utf8');

const regexHomeImg = /alt="PCOS \/ PCOD Management"/g;
const regexHomeText = /PCOS \/ PCOD Management/g;

homeContent = homeContent.replace(regexHomeImg, 'alt="PMOS Treatment"');
homeContent = homeContent.replace(regexHomeText, 'PMOS Treatment');

fs.writeFileSync(homePath, homeContent);

// 2. Update gynecology.ts
const gynePath = path.join(__dirname, '../src/lib/treatments/gynecology.ts');
let gyneContent = fs.readFileSync(gynePath, 'utf8');

const regexGyneName = /name: "PCOS \/ PCOD Management",/g;
gyneContent = gyneContent.replace(regexGyneName, 'name: "PMOS Treatment",');
const regexGyneSlug = /slug: "pcos",/g;
gyneContent = gyneContent.replace(regexGyneSlug, 'slug: "pmos",');

fs.writeFileSync(gynePath, gyneContent);
console.log("Updated to PMOS Treatment successfully.");
