const fs = require('fs');
const path = require('path');

// 1. Update HomePage.tsx
const homePath = path.join(__dirname, '../src/pages/HomePage.tsx');
let homeContent = fs.readFileSync(homePath, 'utf8');

const regexHomeImg = /alt="PMOS Treatment"/g;
const regexHomeText = /PMOS Treatment/g;

homeContent = homeContent.replace(regexHomeImg, 'alt="PMOS / PCOD Management"');
homeContent = homeContent.replace(regexHomeText, 'PMOS / PCOD Management');

fs.writeFileSync(homePath, homeContent);

// 2. Update gynecology.ts
const gynePath = path.join(__dirname, '../src/lib/treatments/gynecology.ts');
let gyneContent = fs.readFileSync(gynePath, 'utf8');

const regexGyneName = /name: "PMOS Treatment",/g;
gyneContent = gyneContent.replace(regexGyneName, 'name: "PMOS / PCOD Management",');

fs.writeFileSync(gynePath, gyneContent);
console.log("Updated to PMOS / PCOD Management successfully.");
