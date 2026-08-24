const fs = require('fs');
const path = require('path');

const homePath = path.join(__dirname, '../src/pages/HomePage.tsx');
let homeContent = fs.readFileSync(homePath, 'utf8');

const regex = /<div className="w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-white\/10 shadow-2xl mb-4 bg-navy">/;
const replacement = `<div className="hidden md:block w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl mb-4 bg-navy">`;

homeContent = homeContent.replace(regex, replacement);

fs.writeFileSync(homePath, homeContent);
console.log("Updated CTA logo to be hidden on mobile.");
