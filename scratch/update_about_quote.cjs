const fs = require('fs');
const path = require('path');

const aboutPath = path.join(__dirname, '../src/pages/AboutPage.tsx');
let aboutContent = fs.readFileSync(aboutPath, 'utf8');

const regex = /&quot;I believe in treating every patient like family, combining expert care with trust and compassion\.<br \/>My mission is to listen, understand, and support your health journey\.&quot;/g;
const replacement = `&quot;I believe true expertise is not simply about knowing more&mdash;it is about continually learning, teaching, and bringing your very best to every patient you treat.&quot;`;

aboutContent = aboutContent.replace(regex, replacement);

fs.writeFileSync(aboutPath, aboutContent);
console.log("Updated the main quote in AboutPage.");
