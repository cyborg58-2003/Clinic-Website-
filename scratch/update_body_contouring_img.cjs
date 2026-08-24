const fs = require('fs');
const path = require('path');

const homePath = path.join(__dirname, '../src/pages/HomePage.tsx');
let homeContent = fs.readFileSync(homePath, 'utf8');

const regexImg = /src="\/treatment-face-body-contouring\.webp"/g;
homeContent = homeContent.replace(regexImg, 'src="/treatment-cryolipolysis.webp"');

fs.writeFileSync(homePath, homeContent);
console.log("Updated Body Contouring image to treatment-cryolipolysis.webp");
