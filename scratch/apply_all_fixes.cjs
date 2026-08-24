const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../src/pages/AboutPage.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Add trainer line to bio
const bioRegex = /Known for her <span className="font-bold text-\[\#1B3A5C\]">commitment to excellence<\/span> and <span className="font-bold text-\[\#1B3A5C\]">compassionate care<\/span>, Dr\. Farha is dedicated to enhancing <span className="font-bold text-\[\#1B3A5C\]">health, confidence, and overall well-being<\/span> through ethical, personalized, and evidence-based medical care\./;
const bioReplace = `Known for her <span className="font-bold text-[#1B3A5C]">commitment to excellence</span> and <span className="font-bold text-[#1B3A5C]">compassionate care</span>, Dr. Farha is dedicated to enhancing <span className="font-bold text-[#1B3A5C]">health, confidence, and overall well-being</span> through ethical, personalized, and evidence-based medical care. Beyond her clinical practice, she is a respected <span className="font-bold text-[#1B3A5C]">international master trainer</span> who has educated and trained numerous doctors worldwide in advanced regenerative and aesthetic procedures.`;
if(bioRegex.test(content)) {
    content = content.replace(bioRegex, bioReplace);
}

// 2. Add subtitle to Surgical Training section
const surgicalRegex = /(<h2 className="text-\[2\.5rem\] md:text-\[3rem\] font-bold text-navy leading-tight" style=\{display\}>\s*Surgical Training & Procedural Expertise\s*<\/h2>\s*)(<\/div>)/;
const surgicalReplace = `$1
            <p className="mt-6 text-[15px] md:text-[16px] text-navy/70 leading-[1.6] max-w-3xl mx-auto">
              Our clinical and procedural expertise spans four major categories: <strong className="text-gold">Aesthetic & Regenerative Gynecology</strong>, <strong className="text-gold">Medical Laser</strong>, <strong className="text-gold">IVF & Fertility</strong>, and <strong className="text-gold">Obstetrics</strong>.
            </p>
          $2`;
if(surgicalRegex.test(content)) {
    content = content.replace(surgicalRegex, surgicalReplace);
}

// 3. Fix 2013 year
const yearRegex = /\{ year: "2009", title: "Practice Founded"/;
if (yearRegex.test(content)) {
    content = content.replace(yearRegex, `{ year: "2013", title: "Practice Founded"`);
}

// 4. Hero padding fix (max-w-[1400px] to max-w-[1200px] px-6)
const heroRegex = /<div className="w-full max-w-\[1400px\] mx-auto px-\[24px\] py-\[40px\] lg:px-\[60px\] lg:py-\[80px\]">/;
if (heroRegex.test(content)) {
    content = content.replace(heroRegex, `<div className="w-full max-w-[1200px] mx-auto px-6 py-[40px] lg:py-[80px]">`);
}

fs.writeFileSync(filePath, content);
console.log("All scripts applied successfully");
