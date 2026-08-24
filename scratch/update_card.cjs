const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../src/pages/AboutPage.tsx');
let content = fs.readFileSync(filePath, 'utf8');

const regex = /\{\s*icon:\s*Wand2,\s*title:\s*"Comprehensive Services"[^\}]+\},/;
const replaceStr = `{ icon: Wand2, title: "4 Core Specialties", desc: "Aesthetic & Regenerative Gynecology, Medical Laser, IVF & Fertility, and Obstetrics." },`;

if(regex.test(content)) {
    content = content.replace(regex, replaceStr);
    fs.writeFileSync(filePath, content);
    console.log("Success");
} else {
    console.error("Could not find the target string.");
}
