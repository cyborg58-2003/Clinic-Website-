const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../src/pages/AboutPage.tsx');
let content = fs.readFileSync(filePath, 'utf8');

const regex = /\{\[\s*\{\s*icon:\s*Sparkles[^\]]+\]/;

const replaceStr = `{[
              { icon: Infinity, title: "Proven Expertise", desc: "Years of clinical experience in gynecology, fertility, and aesthetics." },
              { icon: Crown, title: "International Standards", desc: "Globally recognized training and certifications ensure world-class care." },
              { icon: Star, title: "Personalized Care", desc: "Every patient receives individual attention and a customized plan." },
              { icon: Wand2, title: "Comprehensive Services", desc: "All women's health and aesthetic solutions under one trusted roof." },
              { icon: Building2, title: "Trusted Flagship Center", desc: "A modern, patient-friendly clinic built on trust, excellence, and results." },
            ]`;

if(regex.test(content)) {
    content = content.replace(regex, replaceStr);
    fs.writeFileSync(filePath, content);
    console.log("Revert successful");
} else {
    console.error("Could not find the target string.");
}
