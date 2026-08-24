const fs = require('fs');
const path = require('path');

const homePath = path.join(__dirname, '../src/pages/HomePage.tsx');
let homeContent = fs.readFileSync(homePath, 'utf8');

const regexLaser = /<Link\s+to="\/treatments\/\$department\/\$slug"\s+params=\{\{\s*department:\s*"aesthetic",\s*slug:\s*"laser-hair-removal"\s*\}\}[\s\S]*?<\/Link>/;

const replaceDelivery = `<Link
              to="/treatments/$department/$slug"
              params={{ department: "obstetrics", slug: "normal-painless-delivery" }}
              className="card-standard reveal-base group relative overflow-hidden h-[300px] md:h-[380px] md:col-span-7 flex flex-col justify-end p-8"
            >
              <img
                src="/treatment-normal-delivery.webp"
                alt="Normal & Painless Vaginal Delivery"
                className="absolute inset-0 w-full h-full object-cover transition-transform ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1828]/90 via-[#0A1828]/30 to-transparent" />
              <div className="absolute top-6 left-6 bg-surface/20 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/30 text-[9px] font-extrabold tracking-widest text-white uppercase">
                OBSTETRICS
              </div>
              <div className="relative z-10">
                <h3
                  className="text-2xl md:text-3xl font-bold text-white mb-2"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Normal & Painless Vaginal Delivery
                </h3>
                <p className="text-white/80 text-[13px] md:text-[14px]">
                  Welcome your newborn safely with gentle labor coaching and epidural options.
                </p>
              </div>
            </Link>`;

homeContent = homeContent.replace(regexLaser, replaceDelivery);

fs.writeFileSync(homePath, homeContent);
console.log("Replaced Laser Hair Removal with Normal & Painless Vaginal Delivery.");
