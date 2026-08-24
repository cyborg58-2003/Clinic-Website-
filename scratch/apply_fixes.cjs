const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../src/pages/AboutPage.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// 1. CREDENTIAL_TABS array
content = content.replace(
`const CREDENTIAL_TABS = [
  "Medical Qualifications",
  "Certifications",
  "Clinical Roles",
  "Specialties",
  "Advanced Training",
  "Workshops & Development",
  "Academic & Speaking"
];`,
`const CREDENTIAL_TABS = [
  "Qualifications & Professional Credentials",
  "Core Expertise",
  "Professional Appointments",
  "Leadership",
  "Advanced Training & Professional Certifications",
  "Professional Development"
];`
);

// 2. Tab JSX mapping
content = content.replace(
`                  {tab === "Medical Qualifications" ? (
                    <>
                      <span className="block">Medical</span>
                      <span className="block">Qualifications</span>
                    </>
                  ) : (
                    tab
                  )}`,
`                  {tab}`
);

// 3. New quote in Bio section
content = content.replace(
`"Empowering women through expert care, advanced treatments, and a personal touch."`,
`&quot;I believe in treating every patient like family, combining expert care with trust and compassion.<br />My mission is to listen, understand, and support your health journey.&quot;`
);

// 4. Practice Founded Year
content = content.replace(
`{ year: "2009", title: "Practice Founded", desc: "Started with a vision to provide quality care", img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=253&auto=format&fit=crop" }`,
`{ year: "2013", title: "Practice Founded", desc: "Started with a vision to provide quality care", img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=253&auto=format&fit=crop" }`
);

// 5. Why Choose Us 4 Core Specialties card
content = content.replace(
`{ icon: Wand2, title: "Comprehensive Services", desc: "All women's health and aesthetic solutions under one trusted roof." }`,
`{ icon: Wand2, title: "4 Core Specialties", desc: "Aesthetic & Regenerative Gynecology, Medical Laser, IVF & Fertility, and Obstetrics." }`
);

// 6. Surgical Training Subtitle
const surgicalRegex = /(<h2 className="text-\[2\.5rem\] md:text-\[3rem\] font-bold text-navy leading-tight" style=\{display\}>\s*Surgical Training & Procedural Expertise\s*<\/h2>\s*)(<\/div>)/;
const surgicalReplace = `$1
            <p className="mt-6 text-[15px] md:text-[16px] text-navy/70 leading-[1.6] max-w-3xl mx-auto">
              Our clinical and procedural expertise spans four major categories: <strong className="text-gold">Aesthetic & Regenerative Gynecology</strong>, <strong className="text-gold">Medical Laser</strong>, <strong className="text-gold">IVF & Fertility</strong>, and <strong className="text-gold">Obstetrics</strong>.
            </p>
          $2`;
content = content.replace(surgicalRegex, surgicalReplace);

fs.writeFileSync(filePath, content);
console.log("All manual fixes applied");
