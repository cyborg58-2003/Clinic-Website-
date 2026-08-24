const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../src/pages/AboutPage.tsx');
let content = fs.readFileSync(filePath, 'utf8');

const regexTabs = /const CREDENTIAL_TABS = \[[^\]]+\];/;
const replaceTabs = `const CREDENTIAL_TABS = [
  "Qualifications & Professional Credentials",
  "Core Expertise",
  "Professional Appointments",
  "Leadership",
  "Advanced Training & Professional Certifications",
  "Professional Development"
];`;
content = content.replace(regexTabs, replaceTabs);

const regexTabJsx = /\{tab === "Medical Qualifications" \? \([\s\S]*?\) :\ (\s*tab\s*)\}/;
content = content.replace(regexTabJsx, "{tab}");

const regexQuote = /"Empowering women through expert care,\s*<br \/>\s*advanced treatments, and a personal touch."/;
content = content.replace(regexQuote, `&quot;I believe in treating every patient like family, combining expert care with trust and compassion.<br />My mission is to listen, understand, and support your health journey.&quot;`);

fs.writeFileSync(filePath, content);
console.log("Success with Regex");
