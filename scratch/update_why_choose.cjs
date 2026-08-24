const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../src/pages/AboutPage.tsx');
let content = fs.readFileSync(filePath, 'utf8');

const regex = /\{\[\s*\{\s*icon:\s*Infinity[^\]]+\]/;

const replaceStr = `{[
              { icon: Sparkles, title: "Aesthetic & Regenerative Gynaecology", desc: "Restoring intimate wellness and confidence through advanced, non-surgical regenerative treatments." },
              { icon: Dna, title: "Aesthetic & Regenerative Medicine", desc: "Enhancing natural beauty with state-of-the-art cellular rejuvenation and cosmetic procedures." },
              { icon: Wand2, title: "Medical Laser & Hair Restoration", desc: "Delivering precise, effective laser therapies and advanced solutions for hair loss and skin concerns." },
              { icon: HeartPulse, title: "IVF & Reproductive Medicine", desc: "Providing compassionate, evidence-based fertility care to support you on your journey to parenthood." },
              { icon: Stethoscope, title: "Obstetrics & Gynaecology", desc: "Comprehensive women's health services, from routine care to high-risk pregnancy management." },
            ]`;

if(regex.test(content)) {
    content = content.replace(regex, replaceStr);
    fs.writeFileSync(filePath, content);
    console.log("Success");
} else {
    console.error("Could not find the target string.");
}
