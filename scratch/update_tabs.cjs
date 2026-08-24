const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../src/pages/AboutPage.tsx');
let content = fs.readFileSync(filePath, 'utf8');
const lines = content.split('\n');

const startIndex = lines.findIndex(line => line.includes('grid grid-cols-1 md:grid-cols-2'));
const endIndex = lines.findIndex((line, idx) => idx > startIndex && line.includes('</motion.div>'));

if (startIndex === -1 || endIndex === -1) {
  console.error('Could not find start or end index');
  process.exit(1);
}

const replacement = `              <div className={\`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-16 gap-y-10\`}>
                {activeTab === "Qualifications & Professional Credentials" && [
                  { title: "MBBS", desc: "University of Health Sciences (UHS)" },
                  { title: "MCPS", desc: "College of Physicians & Surgeons Pakistan (CPSP)" },
                  { title: "Registered Medical Practitioner", desc: "Pakistan Medical & Dental Council (PMDC)" },
                  { title: "American Board-Certified Trainer in Regenerative & Functional Gynaecology", desc: "" },
                  { title: "Professional Diploma in Aesthetic Medicine", desc: "UK" },
                  { title: "American Board-Certified in Regenerative Medicine", desc: "" },
                  { title: "Professional Diploma in Aesthetic Gynaecology", desc: "UK" },
                  { title: "American Board-Certified in Regenerative & Functional Gynaecology", desc: "" },
                  { title: "Master's in IVF & Reproductive Medicine", desc: "with Advanced Training in PCOS Management - University of Kiel, Germany" },
                  { title: "Member", desc: "Association of Aesthetic Physicians of Pakistan" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-5">
                    <div className="w-9 h-9 rounded-full border border-gold flex items-center justify-center text-gold bg-gold/10 shrink-0 mt-0.5">
                        <CheckCircle2 size={18} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-navy text-[16px] leading-[1.3]">{item.title}</h4>
                      {item.desc && <p className="text-navy/60 text-[14px] mt-1.5 leading-[1.5]">{item.desc}</p>}
                    </div>
                  </div>
                ))}

                {activeTab === "Core Expertise" && [
                  { title: "Aesthetic & Regenerative Gynaecology", desc: "" },
                  { title: "Aesthetic & Regenerative Medicine", desc: "" },
                  { title: "Medical Laser Medicine & Hair Restoration", desc: "" },
                  { title: "IVF & Reproductive Medicine", desc: "" },
                  { title: "Obstetrics & Gynaecology", desc: "" },
                  { title: "Metabolic Health & Obesity Management", desc: "" },
                  { title: "PCOS Management", desc: "" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-5">
                    <div className="w-9 h-9 rounded-full border border-gold flex items-center justify-center text-gold bg-gold/10 shrink-0 mt-0.5">
                        <CheckCircle2 size={18} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-navy text-[16px] leading-[1.3]">{item.title}</h4>
                      {item.desc && <p className="text-navy/60 text-[14px] mt-1.5 leading-[1.5]">{item.desc}</p>}
                    </div>
                  </div>
                ))}

                {activeTab === "Professional Appointments" && [
                  { title: "Founder & Chief Executive Officer", desc: "DFJ Clinics | 2023-Present" },
                  { title: "Consultant Aesthetic & Regenerative Gynaecologist", desc: "2018 - Present" },
                  { title: "Consultant Obstetrician & Gynaecologist", desc: "SAH | 2016-Present" },
                  { title: "Consultant Aesthetic Physician", desc: "3D Lifestyle | 2022-2023" },
                  { title: "Senior Registrar in Obstetrics & Gynaecology", desc: "2012-2016" },
                  { title: "Medical Intern in Obstetrics, Gynaecology & Radiology", desc: "2011-2012" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-5">
                    <div className="w-9 h-9 rounded-full border border-gold flex items-center justify-center text-gold bg-gold/10 shrink-0 mt-0.5">
                        <CheckCircle2 size={18} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-navy text-[16px] leading-[1.3]">{item.title}</h4>
                      {item.desc && <p className="text-navy/60 text-[14px] mt-1.5 leading-[1.5]">{item.desc}</p>}
                    </div>
                  </div>
                ))}

                {activeTab === "Leadership" && [
                  { title: "Master Trainer", desc: "IVF, Reproductive Medicine & PCOS, UKSH, Germany" },
                  { title: "American Board-Certified International Speaker & Trainer", desc: "in Regenerative, Functional & Cosmetic Gynaecology, delivering three international hands-on training programs annually for healthcare professionals" },
                  { title: "Faculty Member & Speaker", desc: "AASP × AAWC" },
                  { title: "Speaker & Chairperson", desc: "5th Global Conference on Gynaecology & Obstetrics, Malaysia" },
                  { title: "Invited Speaker", desc: "2nd RAFA Summit" },
                  { title: "Organizer", desc: "Professional Diploma in Facial Aesthetics (AACME)" },
                  { title: "Guest Speaker", desc: "Breast Cancer Awareness Session" },
                  { title: "Member", desc: "PADCON" },
                  { title: "Participant", desc: "Pakistan Menopausal Conference" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-5">
                    <div className="w-9 h-9 rounded-full border border-gold flex items-center justify-center text-gold bg-gold/10 shrink-0 mt-0.5">
                        <CheckCircle2 size={18} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-navy text-[16px] leading-[1.3]">{item.title}</h4>
                      {item.desc && <p className="text-navy/60 text-[14px] mt-1.5 leading-[1.5]">{item.desc}</p>}
                    </div>
                  </div>
                ))}

                {activeTab === "Advanced Training & Professional Certifications" && [
                  { title: "Advanced Dermal Fillers Training (Basic & Advanced)", desc: "UK" },
                  { title: "Certification in Injectable Botulinum Toxin (Botox) & Dermal Fillers", desc: "UK" },
                  { title: "Advanced Thread Lift Training (Basic to Advanced Techniques)", desc: "UK" },
                  { title: "Certification in PRP (Platelet-Rich Plasma), PRGF (Plasma Rich in Growth Factors), Microneedling & Mesotherapy", desc: "UK" },
                  { title: "Advanced Reproductive Health Training (BACME, UK)", desc: "Simulations & Clinical Training", subItems: ["Ovum Pick-Up (OPU) Simulation", "Embryo Transfer (ET) Simulation", "Laparoscopy Simulation"] }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-5">
                    <div className="w-9 h-9 rounded-full border border-gold flex items-center justify-center text-gold bg-gold/10 shrink-0 mt-0.5">
                        <CheckCircle2 size={18} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-navy text-[16px] leading-[1.3]">{item.title}</h4>
                      {item.desc && <p className="text-navy/60 text-[14px] mt-1.5 leading-[1.5]">{item.desc}</p>}
                      {item.subItems && (
                        <ul className="mt-2.5 space-y-1.5">
                          {item.subItems.map((sub, sIdx) => (
                            <li key={sIdx} className="flex items-center gap-2 text-[13px] text-navy/80 font-medium">
                              <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                              <span>{sub}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}

                {activeTab === "Professional Development" && [
                  { title: "Basic Life Support (BLS)", desc: "College of Physicians & Surgeons Pakistan (CPSP)" },
                  { title: "Workshop on Aesthetic Dermatology", desc: "" },
                  { title: "Breast Cancer Symposium", desc: "" },
                  { title: "Seminar on Sexually Transmitted Diseases (STDs)", desc: "" },
                  { title: "Women's Health Awareness Leaflet Competition", desc: "" },
                  { title: "Workshop by the Pakistan Association of Dermatologists (PAD)", desc: "" },
                  { title: "Emergency Obstetric Skills Workshop", desc: "" },
                  { title: "16th Biennial Scientific Conference", desc: "Society of Obstetricians & Gynaecologists of Pakistan (SOGP)" },
                  { title: "Workshop on Advances in the Prognosis & Management of Hepatitis C", desc: "" },
                  { title: "Primary Surgical Skills Workshop", desc: "" },
                  { title: "Communication Skills Workshop", desc: "" },
                  { title: "Introduction to Computer & Internet Skills", desc: "" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-5">
                    <div className="w-9 h-9 rounded-full border border-gold flex items-center justify-center text-gold bg-gold/10 shrink-0 mt-0.5">
                        <CheckCircle2 size={18} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-navy text-[16px] leading-[1.3]">{item.title}</h4>
                      {item.desc && <p className="text-navy/60 text-[14px] mt-1.5 leading-[1.5]">{item.desc}</p>}
                    </div>
                  </div>
                ))}
              </div>`;

lines.splice(startIndex, endIndex - startIndex, replacement);
fs.writeFileSync(filePath, lines.join('\\n'));
console.log('Update successful');
