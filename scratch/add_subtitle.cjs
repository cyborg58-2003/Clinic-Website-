const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../src/pages/AboutPage.tsx');
let content = fs.readFileSync(filePath, 'utf8');

const regex = /(<h2 className="text-\[2\.5rem\] md:text-\[3rem\] font-bold text-navy leading-tight" style=\{display\}>\s*Surgical Training & Procedural Expertise\s*<\/h2>\s*)(<\/div>)/;

const replaceStr = `$1
            <p className="mt-5 text-[15px] md:text-[16px] text-navy/75 leading-[1.6] max-w-2xl mx-auto">
              Our clinical and procedural expertise spans four core categories: <strong className="text-gold font-bold">Aesthetic & Regenerative Gynecology</strong>, <strong className="text-gold font-bold">Medical Laser Therapy</strong>, <strong className="text-gold font-bold">IVF & Reproductive Medicine</strong>, and <strong className="text-gold font-bold">Obstetrics & Gynecology</strong>.
            </p>
          $2`;

if(regex.test(content)) {
    content = content.replace(regex, replaceStr);
    fs.writeFileSync(filePath, content);
    console.log("Success");
} else {
    console.error("Could not find the target string.");
}
