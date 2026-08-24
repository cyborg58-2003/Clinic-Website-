const fs = require('fs');
const path = require('path');

const homePath = path.join(__dirname, '../src/pages/HomePage.tsx');
let homeContent = fs.readFileSync(homePath, 'utf8');

const regex = /<div className="hidden md:flex flex-col items-center flex-shrink-0">/;
const replacement = `<div className="flex flex-col items-center flex-shrink-0 mt-8 md:mt-0">`;

homeContent = homeContent.replace(regex, replacement);

fs.writeFileSync(homePath, homeContent);
console.log("Updated CTA logo block to be visible on mobile.");
