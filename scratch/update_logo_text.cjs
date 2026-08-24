const fs = require('fs');
const path = require('path');

const homePath = path.join(__dirname, '../src/pages/HomePage.tsx');
let homeContent = fs.readFileSync(homePath, 'utf8');

const regex = /<div className="hidden md:block w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-white\/10 shadow-2xl flex-shrink-0">\s*<img src="\/logo\.png\?v=2" alt="Dr\. Farha Javaid" className="w-full h-full object-center" \/>\s*<\/div>/;

const replacement = `<div className="hidden md:flex flex-col items-center flex-shrink-0">
                <div className="w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl mb-4 bg-navy">
                  <img src="/logo.png?v=2" alt="Dr. Farha Javaid" className="w-full h-full object-center" />
                </div>
                <span className="text-gold font-bold tracking-[0.15em] uppercase text-[15px]" style={{ fontFamily: "'Outfit', sans-serif" }}>DFJ Clinics</span>
              </div>`;

homeContent = homeContent.replace(regex, replacement);

fs.writeFileSync(homePath, homeContent);
console.log("Successfully added DFJ Clinics text under the logo.");
