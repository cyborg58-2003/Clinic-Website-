export interface FAQ {
  question: string;
  answer: string;
}

export interface SubTreatment {
  title: string;
  description?: string;
}

export interface Treatment {
  slug: string;
  department: "aesthetic" | "gynecology" | "obstetrics" | "aesthetic-gynecology" | "dermatology";
  category?:
    | "Face & Body Procedures"
    | "Advanced Aesthetic Treatments"
    | "Hair Treatments"
    | "Advanced Hair Treatments";
  name: string;
  typeTag?: string;
  hasDedicatedPage: boolean;
  shortDescription: string;
  heroSubtitle?: string;
  duration?: string;
  downtime?: string;
  resultsLast?: string;
  overview?: string;
  benefits?: string[];
  candidates?: string;
  procedureSteps?: string[];
  recovery?: string;
  faqs?: FAQ[];
  relatedSlugs?: string[];
  showBeforeAfter?: boolean;
  subTreatments?: (string | SubTreatment)[];
  concerns?: string[];
  highlights?: string[];
}

export const departments = [
  { id: "aesthetic", label: "Aesthetic Treatments" },
  { id: "gynecology", label: "Gynecological Concerns" },
  { id: "obstetrics", label: "Obstetrics Care" },
  { id: "aesthetic-gynecology", label: "Aesthetic Gynecology" },
  { id: "dermatology", label: "Dermatology Treatments" },
] as const;

export const treatmentsData: Treatment[] = [
  // ==========================================
  // AESTHETIC TREATMENTS (4 Categories - 37 Treatments)
  // ==========================================

  // --- Category 1: Face & Body Procedures (20 Treatments) ---
  {
    slug: "dfj-medical-grade-facials",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "DFJ Medical Grade Facials",
    typeTag: "NON-SURGICAL",
    hasDedicatedPage: true,
    shortDescription:
      "Physician-formulated clinical facial therapies combining deep vortex cleansing, physical exfoliation, and targeted bio-serums.",
    heroSubtitle:
      "Rejuvenate your skin with medical-grade facials tailored to your unique cutaneous needs.",
    duration: "45–60 mins",
    downtime: "None",
    resultsLast: "3–4 weeks",
    overview:
      "Our medical-grade facial protocols combine hydro-dermabrasion, diamond micro-crystal exfoliation, clinical peel solutions, and targeted LED light activation to purge pores, stimulate cellular turnover, and infuse skin with bioactive hyaluronic acid and growth factors.",
    subTreatments: [
      { title: "Signature HydraFacial", description: "3-step vortex extraction, chemical peeling, and deep antioxidant hydration fusion." },
      { title: "Hydra Fresh Facial", description: "Oxygenating hydration infusion ideal for instant skin revival." },
      { title: "Radiant Glow Facial", description: "Targeted Vitamin C and Niacinamide brightening therapy for luminous complexion." },
      { title: "Collagen Booster Facial", description: "Peptide and radiofrequency thermal stimulation for skin elasticity." },
      { title: "Black Diamond Facial", description: "Activated carbon laser peel purging deep follicular impactions and sebum." },
      { title: "Micro Crystal Facial", description: "Medical-grade micro-dermabrasion buffing away dull superficial stratum corneum." },
      { title: "Skin Rejuvenation Facial", description: "Cellular rejuvenation protocol accelerating dermal repair." },
      { title: "Skin Booster Facial", description: "Micro-infusion of non-crosslinked hyaluronic acid for deep cutaneous water retention." },
    ],
    concerns: ["Anti-Aging", "Acne Removal", "Pigmentation"],
    benefits: [
      "Deep pore extraction and detoxification without tissue trauma",
      "Immediate noticeable skin radiance and velvet-smooth texture",
      "Customized clinical serum infusion for acne, pigmentation, or aging",
    ],
    candidates: "Suitable for all skin phototypes seeking skin health restoration.",
    procedureSteps: [
      "Cutaneous analysis and double cleansing",
      "Vortex-extraction and chemical exfoliation",
      "Customized bio-serum electroporation infusion",
      "LED phototherapy light mask session",
    ],
    recovery: "Zero downtime. Immediate radiant skin glow.",
    faqs: [
      { question: "How often should I get a medical facial?", answer: "We recommend monthly treatments to align with natural 28-day epidermal cell turnover cycles." }
    ],
    relatedSlugs: ["chemical-peels", "mesotherapy", "bb-glow"],
        highlights: ["Signature HydraFacial","Hydra Fresh Facial","Radiant Glow Facial","Collagen Booster Facial","Black Diamond Facial","Micro Crystal Facial","Skin Rejuvenation Facial","Skin Booster Facial"],
    showBeforeAfter: true,
  },
  {
    slug: "laser-hair-removal",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "Laser Hair Removal",
    typeTag: "ADVANCED TECH",
    hasDedicatedPage: true,
    shortDescription:
      "Advanced medical-grade multi-wavelength laser technology for permanent, painless hair reduction on all skin types.",
    heroSubtitle:
      "Achieve smooth, hair-free skin with state-of-the-art contact cooling laser technology.",
    duration: "15–60 mins",
    downtime: "None",
    resultsLast: "Permanent reduction",
    overview:
      "Our medical-grade Laser Hair Removal uses selective photothermolysis to target melanin inside hair follicles. By converting laser light into thermal energy, the hair germinal matrix is destroyed while leaving surrounding skin unharmed.",
    benefits: [
      "Permanent reduction in unwanted facial and body hair",
      "Eliminates painful ingrown hairs, razor bumps, and folliculitis",
      "Integrated contact cooling tip ensures maximum patient comfort",
    ],
    candidates: "Men and women looking for long-term hair reduction on face, body, or intimate areas.",
    procedureSteps: [
      "Skin patch testing and parameter customization",
      "Application of clear cooling gel",
      "High-speed laser light passes across target zone",
      "Soothing aloe gel and SPF application",
    ],
    recovery: "Mild transient perifollicular erythema (pinkness) subsides within 2 hours.",
    faqs: [
      { question: "How many laser sessions are required?", answer: "Typically 6 to 8 sessions spaced 4-6 weeks apart are needed for optimal permanent clearance." }
    ],
    relatedSlugs: ["q-switch-laser", "nd-yag-laser"],
        highlights: ["Permanent Hair Reduction","Painless Cooling","All Skin Phototypes"],
    showBeforeAfter: true,
  },
  {
    slug: "q-switch-laser",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "Q-Switch Laser",
    typeTag: "ADVANCED TECH",
    hasDedicatedPage: true,
    shortDescription:
      "High-peak nanosecond Nd:YAG laser for hyperpigmentation, melasma, freckles, and skin bleaching/toning.",
    heroSubtitle:
      "Shatter stubborn epidermal melanin, sun spots, and melasma with high-precision Q-Switched laser energy.",
    duration: "30 mins",
    downtime: "None to 1 day",
    resultsLast: "Long-lasting clarity",
    overview:
      "The Q-Switched Nd:YAG Laser delivers giant laser pulses in nanoseconds. The photo-acoustic effect shatters microscopic melanin clusters into tiny particles that are naturally phagocytosed and eliminated by your lymphatic system.",
    concerns: ["Pigmentation"],
    benefits: [
      "Effectively targets deep dermal melasma and stubborn sun freckles",
      "Promotes skin toning and brightens uneven skin discolouration",
      "Painless non-ablative laser technology with zero skin tearing",
    ],
    candidates: "Patients suffering from hyperpigmentation, age spots, melasma, or uneven skin tone.",
    procedureSteps: [
      "Skin cleansing and eye shield placement",
      "Toning pass across entire face or spot treatment",
      "Post-laser cooling serum and physical sunblock",
    ],
    recovery: "Minor temporary warmth or pinkness resolves within hours.",
    faqs: [
      { question: "Does Q-Switch laser help melasma?", answer: "Yes, its photo-acoustic low-fluence technique shatters melasma pigment without inducing inflammatory heat rebound." }
    ],
    relatedSlugs: ["nd-yag-laser", "tattoo-removal", "chemical-peels"],
        highlights: ["Melasma & Sun Spots","Hyperpigmentation","Skin Toning"],
    showBeforeAfter: true,
  },
  {
    slug: "nd-yag-laser",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "ND: YAG Laser",
    typeTag: "ADVANCED TECH",
    hasDedicatedPage: true,
    shortDescription:
      "Deeply penetrating 1064nm laser targeting facial spider veins, vascular lesions, and deep dermal collagen.",
    heroSubtitle:
      "Collapse facial spider veins and rebuild deep dermal collagen with 1064nm Nd:YAG energy.",
    duration: "30–45 mins",
    downtime: "None to 1 day",
    resultsLast: "Long-lasting results",
    overview:
      "The 1064nm long-pulsed Nd:YAG Laser penetrates deeply into skin tissues, making it ideal for treating vascular anomalies, spider veins, telangiectasias, and stimulating deep dermal collagen remodelling in darker skin phototypes.",
    concerns: ["Pigmentation", "Anti-Aging"],
    benefits: [
      "Selectively coagulates broken facial capillary veins and leg spider veins",
      "Safe and highly effective for dark skin phototypes (Fitzpatrick IV-VI)",
      "Stimulates deep collagen tightening and dermal remodeling",
    ],
    candidates: "Individuals with visible facial veins, rosacea vascularity, or deep skin texture concerns.",
    procedureSteps: [
      "Vascular evaluation and skin prep",
      "Targeted laser pulse delivery along vein pathways",
      "Cooling compress application",
    ],
    recovery: "Minor redness or mild bruising over treated veins resolves in 2–3 days.",
    faqs: [
      { question: "Will treated facial veins disappear immediately?", answer: "Smaller vessels collapse instantly; larger veins fade over 2 to 3 weeks as the body reabsorbs them." }
    ],
    relatedSlugs: ["q-switch-laser", "laser-hair-removal"],
        highlights: ["Facial Spider Veins","Vascular Lesions","Deep Collagen"],
    showBeforeAfter: true,
  },
  {
    slug: "tattoo-removal",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "Tattoo Removal",
    typeTag: "NON-SURGICAL",
    hasDedicatedPage: true,
    shortDescription:
      "Advanced laser photo-acoustic shattering of dark and colored tattoo ink particles.",
    heroSubtitle:
      "Safely fade and eliminate unwanted professional and amateur body tattoos.",
    duration: "30–45 mins",
    downtime: "2–4 days",
    resultsLast: "Permanent removal",
    overview:
      "Our medical Laser Tattoo Removal utilizes ultra-short laser pulses to fragment encapsulated tattoo ink deposits beneath the dermis into microscopic particles, allowing your macrophages to flush them out naturally.",
    concerns: ["Pigmentation"],
    benefits: [
      "Breaks down stubborn black, blue, and dark tattoo pigments",
      "Preserves surrounding healthy skin tissue without scarring",
      "Customized wavelength selection based on ink color depth",
    ],
    candidates: "Anyone wanting to fade or completely erase an unwanted tattoo.",
    procedureSteps: [
      "Topical or local numbing application",
      "Laser pulse pass over tattoo area",
      "Application of antibiotic ointment and sterile dressing",
    ],
    recovery: "Temporary frosting, mild swelling, or light scabbing resolves in 4–7 days.",
    faqs: [
      { question: "How many sessions to remove a tattoo?", answer: "Average tattoos require 5 to 8 sessions spaced 6-8 weeks apart depending on ink density." }
    ],
    relatedSlugs: ["q-switch-laser", "nd-yag-laser"],
        highlights: ["Ink Shattering","Multi-Color Tattoo Fade","Laser Photo-Acoustic"],
    showBeforeAfter: true,
  },
  {
    slug: "led-phototherapy",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "LED Phototherapy",
    typeTag: "ADVANCED TECH",
    hasDedicatedPage: true,
    shortDescription:
      "Non-invasive Medical Light Emitting Diode therapy for acne clearance, wound healing, and collagen repair.",
    heroSubtitle:
      "Harness pure light wavelengths to eliminate acne bacteria and accelerate cellular tissue repair.",
    duration: "20–30 mins",
    downtime: "None",
    resultsLast: "Ongoing benefit",
    overview:
      "LED Phototherapy uses clinical narrow-band light (Blue 415nm for P.acnes destruction; Red 633nm for collagen synthesis; Near-Infrared 830nm for deep cellular repair) to bio-stimulate cellular mitochondria without heat or UV rays.",
    concerns: ["Acne Removal", "Anti-Aging"],
    benefits: [
      "Destroys acne-causing P.acnes bacteria without oral medication",
      "Reduces post-procedure inflammation, swelling, and redness",
      "Stimulates ATP cellular energy for boosted collagen production",
    ],
    candidates: "Patients with active acne, sensitive skin, or recovering from invasive aesthetic treatments.",
    procedureSteps: [
      "Facial cleansing",
      "Placement of protective eye goggles",
      "Positioning LED canopy over target area for 20 minutes",
      "Moisturizer and sunscreen application",
    ],
    recovery: "Immediate return to daily activities.",
    faqs: [
      { question: "Is LED phototherapy safe?", answer: "Yes, 100% UV-free, thermal-free, and FDA cleared for all skin types." }
    ],
    relatedSlugs: ["dfj-medical-grade-facials", "chemical-peels"],
        highlights: ["Blue 415nm (Acne)","Red 633nm (Collagen)","Near-Infrared Repair"],
    showBeforeAfter: true,
  },
  {
    slug: "hifu-face-body",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "Hifu Face & Body",
    typeTag: "ADVANCED TECH",
    hasDedicatedPage: true,
    shortDescription:
      "High-Intensity Focused Ultrasound targeting SMAS and deep dermal layers for non-surgical face & body lifting.",
    heroSubtitle:
      "Lift sagging jawline, neck, cheeks, and tighten body skin without surgery or downtime.",
    duration: "45–90 mins",
    downtime: "None",
    resultsLast: "12–18 months",
    overview:
      "HIFU (High-Intensity Focused Ultrasound) delivers micro-focused ultrasound energy to exact tissue depths (1.5mm, 3.0mm, 4.5mm SMAS, and body depth cartridges). The localized thermal coagulation points contract lax tissue and trigger long-term structural collagen remodeling.",
    concerns: ["Wrinkle Removal", "Anti-Aging"],
    benefits: [
      "Reaches the deep SMAS layer previously accessible only via surgical facelift",
      "Lifts sagging jowls, tightens double chin, and sharpens jawline angle",
      "Smooths skin laxity on arms, abdomen, and thighs",
    ],
    candidates: "Men and women with mild-to-moderate skin sagging seeking non-surgical face or body tightening.",
    procedureSteps: [
      "Treatment area mapping and ultrasound gel application",
      "Precision cartridge selection (1.5mm to 13mm)",
      "Controlled delivery of focused ultrasound thermal points",
      "Post-treatment soothing gel",
    ],
    recovery: "Zero downtime. Slight deep tissue tenderness subsides in a few days.",
    faqs: [
      { question: "When are HIFU results visible?", answer: "Initial contraction is visible immediately; peak tightening develops progressively over 2 to 3 months." }
    ],
    relatedSlugs: ["non-surgical-thread-lift", "rf-microneedling", "body-contouring"],
        highlights: ["SMAS Layer Lift","Jawline & Neck Tightening","Non-Surgical Lifting"],
    showBeforeAfter: true,
  },
  {
    slug: "body-contouring",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "Body Contouring",
    typeTag: "NON-SURGICAL",
    hasDedicatedPage: true,
    shortDescription:
      "Comprehensive multi-modality body sculpting integrating Cryolipolysis, Ultrasonic Cavitation, Body RF, and EMSculpt.",
    heroSubtitle:
      "Target stubborn fat pockets, destroy fat cells, tighten lax skin, and build muscle tone.",
    duration: "45–60 mins",
    downtime: "None",
    resultsLast: "Long-lasting with stable weight",
    overview:
      "Our medical Body Contouring clinic combines 4 synergistic technology platforms to customize body transformation plans: Cryolipolysis for fat freezing, Cavitation for fat liquefaction, Radiofrequency for skin tightening, and EMSculpt for high-intensity muscle building.",
    subTreatments: [
      { title: "Cryolipolysis - Fat Freezing", description: "Targeted sub-zero fat cell apoptosis for Belly Fat, Double Chin, Love Handles, Bingo Wings, Man Boobs, and Thigh Gap reduction." },
      { title: "Cavitation - Fat Melting", description: "Ultrasonic low-frequency soundwaves to liquefy localized subcutaneous fat deposits." },
      { title: "Body RF", description: "Thermal radiofrequency skin tightening to smooth cellulitic skin and firm laxity." },
      { title: "EMSculpt", description: "High-Intensity Focused Electromagnetic (HIFEM) field inducing 20,000 supramaximal muscle contractions per session." },
    ],
    benefits: [
      "Permanent reduction of stubborn subcutaneous fat pockets",
      "Smooths stubborn cellulite and firms loose body skin",
      "Builds abdominal muscle definition and lifts gluteal contours",
    ],
    candidates: "Individuals close to their ideal weight looking to sculpt specific stubborn fat or muscle areas.",
    procedureSteps: [
      "Body composition and pinch-test assessment",
      "Applying targeted device applicator (Freeze cup, Cavitation head, or EMS pad)",
      "Treatment session delivery (30 to 45 mins)",
      "Post-treatment lymphatic drainage guidance",
    ],
    recovery: "Zero downtime. Mild numbness or tenderness in frozen areas resolves in days.",
    faqs: [
      { question: "Are fat freezing results permanent?", answer: "Yes, frozen fat cells undergo apoptosis and are permanently eliminated by the lymphatic system." }
    ],
    relatedSlugs: ["weight-loss", "hifu-face-body"],
    highlights: [
      "Cryolipolysis - Fat Freezing",
      "Cavitation - Fat Melting",
      "Body RF",
      "EMSculpt",
      "Belly Fat",
      "Double Chin",
      "Love Handles",
      "Bingo Wings",
      "Man Boobs",
      "Thigh Gap",
    ],
    showBeforeAfter: true,
  },
  {
    slug: "weight-loss",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "Weight Loss",
    typeTag: "NON-SURGICAL",
    hasDedicatedPage: true,
    shortDescription:
      "Physician-supervised weight reduction programs combining lipotropic drips, FDA injections, and localized fat dissolving.",
    heroSubtitle:
      "Achieve sustainable weight reduction under expert medical supervision and metabolic optimization.",
    duration: "30 mins",
    downtime: "None",
    resultsLast: "Sustained lifestyle result",
    overview:
      "Our Medical Weight Loss department offers evidence-based interventions tailored to your metabolic profile. Protocols include Intravenous metabolic drips, FDA-approved GLP-1 receptor agonist therapies for appetite control, and lipolytic injections for stubborn localized fat deposits.",
    subTreatments: [
      { title: "Weight Reduction Drips", description: "Metabolic lipotropic IV infusions featuring L-Carnitine, B-Complex, and MIC." },
      { title: "FDA Approved Weight Loss Injection", description: "GLP-1 receptor agonist therapies prescribed for appetite regulation and metabolic reset." },
      { title: "Lipolytic Injection for Targeted Area", description: "Mesotherapy deoxycholate injections to dissolve persistent stubborn localized fat pockets." },
    ],
    benefits: [
      "Physician-monitored safe and rapid weight loss",
      "Reduces systemic appetite, visceral fat, and cravings",
      "Targets localized stubborn fat pockets while boosting energy levels",
    ],
    candidates: "Individuals struggling with weight management, metabolic sluggishness, or stubborn fat areas.",
    procedureSteps: [
      "Comprehensive medical baseline & lab screening",
      "Custom program design (IV Drip, GLP-1 prescription, or Lipolytic injection)",
      "Ongoing medical progress monitoring",
    ],
    recovery: "Immediate return to daily routine.",
    faqs: [
      { question: "How do GLP-1 weight loss injections work?", answer: "They mimic natural satiety hormones, slowing gastric emptying and dramatically reducing hunger." }
    ],
    relatedSlugs: ["body-contouring", "detox-therapy", "skin-lightening-drips"],
        highlights: ["Weight Reduction Drips","FDA Approved Weight Loss Injection","Lipolytic Injection for Targeted Area"],
    showBeforeAfter: true,
  },
  {
    slug: "chemical-peels",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "Chemical Peel",
    typeTag: "NON-SURGICAL",
    hasDedicatedPage: true,
    shortDescription:
      "Medical-grade chemical exfoliations to purge pores, lighten pigmentation, and smooth skin texture.",
    heroSubtitle:
      "Reveal fresh, clear, luminous skin with customized physician-strength chemical peeling solutions.",
    duration: "30 mins",
    downtime: "None to 3 days",
    resultsLast: "Long-lasting clarity",
    overview:
      "Medical Chemical Peels utilize controlled concentrations of alpha-hydroxy (AHA), beta-hydroxy (BHA), trichloroacetic acid (TCA), or natural organic spicules to exfoliate damaged skin layers and stimulate cellular renewal.",
    subTreatments: [
      { title: "Glow Peel", description: "Brightening AHA lactic/glycolic acid peel for event-ready skin radiance." },
      { title: "Acne Peel", description: "Deep pore Salicylic Acid (BHA) peel to dissolve comedones and clear active acne breakouts." },
      { title: "Combination Peel", description: "Customized multi-acid TCA and AHA/BHA blend targeting mixed skin concerns." },
      { title: "Green Sea Peel", description: "100% natural spicule algae peel stimulating cell turnover without harsh synthetic chemicals." },
      { title: "Intimate Peel", description: "Specialized gentle lightening formulation designed for delicate intimate areas." },
    ],
    concerns: ["Acne Removal", "Pigmentation"],
    benefits: [
      "Eliminates active acne, blackheads, and post-inflammatory hyperpigmentation",
      "Smooths rough skin texture, enlarged pores, and fine lines",
      "Formulations available for event glow, acne clearance, or intimate area brightening",
    ],
    candidates: "Patients with dull skin, active acne, dark spots, or uneven skin texture.",
    procedureSteps: [
      "Skin cleansing and degreasing prep",
      "Application of customized chemical peel solution",
      "Controlled timing and neutralization pass",
      "Soothing post-peel balm and physical SPF",
    ],
    recovery: "Flaking varies from 0 to 3 days depending on peel depth.",
    faqs: [
      { question: "Will my skin peel heavily?", answer: "Glow and Intimate peels have zero visible peeling; Acne and Combination peels produce light, manageable flaking." }
    ],
    relatedSlugs: ["dfj-medical-grade-facials", "q-switch-laser", "microneedling"],
        highlights: ["Glow Peel","Acne Peel","Combination Peel","Green Sea Peel","Intimate Peel"],
    showBeforeAfter: true,
  },
  {
    slug: "face-prp-prgf",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "Face PRP / PRGF",
    typeTag: "MINIMALLY INVASIVE",
    hasDedicatedPage: true,
    shortDescription:
      "Autologous Platelet-Rich Plasma & Plasma Rich in Growth Factors for intense facial skin rejuvenation.",
    heroSubtitle:
      "Rebuild skin elasticity and restore youthful glow using your body's pure growth factors.",
    duration: "45–60 mins",
    downtime: "1 day",
    resultsLast: "6–12 months",
    overview:
      "Facial PRP and PRGF utilize concentrated platelets drawn from your own blood sample. Rich in PDGF, VEGF, and EGF growth factors, micro-injections trigger deep dermal fibroblast proliferation, collagen production, and tissue repair.",
    concerns: ["Anti-Aging", "Dark Circle Removal", "Wrinkle Removal"],
    benefits: [
      "100% natural bio-rejuvenation using your autologous blood components",
      "Smooths fine wrinkles, improves under-eye dark circles, and firms skin",
      "Eliminates risk of allergic reactions or synthetic rejection",
    ],
    candidates: "Anyone seeking natural anti-aging, under-eye brightening, or skin quality repair.",
    procedureSteps: [
      "Blood collection and centrifugal separation",
      "Topical numbing application to face",
      "Micro-papule injections across face and periorbital zones",
      "Soothing plasma gel application",
    ],
    recovery: "Minor redness subsides within 24 hours.",
    faqs: [
      { question: "What is the difference between PRP and PRGF?", answer: "PRGF removes pro-inflammatory white cells, delivering a purer growth factor concentration with zero post-treatment swelling." }
    ],
    relatedSlugs: ["vampire-facial", "polynucleotides-peptides", "mesotherapy"],
        highlights: ["Growth Factor Plasma","Autologous Bio-Rejuvenation","Skin Elasticity"],
    showBeforeAfter: true,
  },
  {
    slug: "mesotherapy",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "Mesotherapy",
    typeTag: "MINIMALLY INVASIVE",
    hasDedicatedPage: true,
    shortDescription:
      "Targeted micro-injections of pharmaceutical-grade vitamins, hyaluronic acid, and peptides.",
    heroSubtitle:
      "Deliver active medical ingredients directly into the middle layer of skin for instant correction.",
    duration: "30–45 mins",
    downtime: "None to 1 day",
    resultsLast: "4–6 months",
    overview:
      "Mesotherapy involves micro-injections into the mesoderm layer of skin. Specialized pharmaceutical cocktails are tailored to address pigmentation, active acne, scar remodeling, under-eye dark circles, glass-skin glow, or hand rejuvenation.",
    subTreatments: [
      { title: "Pigmentation", description: "Targeted whitening cocktail with Tranexamic Acid and Glutathione to fade dark spots." },
      { title: "Acne", description: "Anti-inflammatory botanical and zinc infusion to suppress acne flare-ups." },
      { title: "Scars", description: "Cell-regenerative peptide micro-injections to remodel depressed post-acne scars." },
      { title: "Under Eye Dark Circles", description: "Micro-vascular circulation boosters to lighten periorbital dark circles." },
      { title: "Meso for Glow", description: "Hyaluronic acid and poly-vitamin cocktail for instant glass-skin radiance." },
      { title: "Hands Rejuvenation", description: "Restorative hydration and collagen micro-droplets for aging hands." },
    ],
    concerns: ["Pigmentation", "Acne Removal", "Scar Removal", "Dark Circle Removal"],
    benefits: [
      "Direct intradermal delivery achieves 90% higher nutrient absorption than topical creams",
      "Targeted formulations for dark circles, acne, pigmentation, or scar repair",
      "Instantly restores deep skin hydration and radiance",
    ],
    candidates: "Patients needing targeted correction for dark circles, scars, pigmentation, or dull skin.",
    procedureSteps: [
      "Skin preparation and topical numbing",
      "Micro-injection pass using ultra-fine nano needles",
      "Cooling hydration mask",
    ],
    recovery: "Tiny micro-papules absorb within 12–24 hours.",
    faqs: [
      { question: "How many mesotherapy sessions do I need?", answer: "A series of 3 to 5 sessions spaced 2 weeks apart yields optimal clinical results." }
    ],
    relatedSlugs: ["polynucleotides-peptides", "face-prp-prgf", "microneedling"],
        highlights: ["Pigmentation","Acne & Scars","Under Eye Dark Circles","Meso for Glow","Hands Rejuvenation"],
    showBeforeAfter: true,
  },
  {
    slug: "microneedling",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "Microneedling",
    typeTag: "MINIMALLY INVASIVE",
    hasDedicatedPage: true,
    shortDescription:
      "Automated medical micro-perforation triggering collagen induction therapy and skin remodeling.",
    heroSubtitle:
      "Smooth acne scars, enlarge pores, and fine lines with automated micro-needle collagen stimulation.",
    duration: "45 mins",
    downtime: "1–2 days",
    resultsLast: "6–12 months",
    overview:
      "Medical Microneedling uses an automated motorized device with sterile micro-needles to create thousands of precision micro-channels. This activates the body's natural wound healing cascade, releasing growth factors to synthesize new Type I and III collagen.",
    concerns: ["Acne Removal", "Scar Removal", "Anti-Aging"],
    benefits: [
      "Smooths pitted acne scars, surgical scars, and fine lines",
      "Reduces enlarged pore size and evens rough skin texture",
      "Enhances topical serum absorption by over 80%",
    ],
    candidates: "Anyone with acne scarring, enlarged pores, texture irregularities, or fine lines.",
    procedureSteps: [
      "Topical numbing application for 30 minutes",
      "Application of hyaluronic acid glide serum",
      "Motorized microneedling passes across target areas",
      "Cooling peptide mask and physical SPF",
    ],
    recovery: "Skin mild pinkness (like light sunburn) subsides in 24 to 36 hours.",
    faqs: [
      { question: "Is microneedling painful?", answer: "Topical numbing cream ensures the procedure is comfortable with minimal sensation." }
    ],
    relatedSlugs: ["rf-microneedling", "vampire-facial", "subcision-scars"],
        highlights: ["Collagen Induction Therapy","Acne Scar Smoothing","Pore Size Reduction"],
    showBeforeAfter: true,
  },
  {
    slug: "mole-removal",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "Mole Removal",
    typeTag: "SURGICAL PROCEDURE",
    hasDedicatedPage: true,
    shortDescription:
      "Painless radiofrequency ablation or excision of benign skin moles, warts, and skin tags.",
    heroSubtitle:
      "Safely eliminate unwanted facial and body moles or skin tags with precise RF ablation.",
    duration: "20–30 mins",
    downtime: "3–5 days (small scab)",
    resultsLast: "Permanent removal",
    overview:
      "Our clinical Mole Removal procedure uses fine radiofrequency micro-electrocautery to vaporize benign moles, seborrheic keratoses, or skin tags flush with the skin surface under local anesthesia, minimizing scarring risk.",
    benefits: [
      "Instant, permanent removal of raised or flat benign moles",
      "Minimal scar formation due to precise radiofrequency thermal control",
      "Painless procedure under localized anesthetic block",
    ],
    candidates: "Patients with cosmetically bothersome or snagging moles, warts, or skin tags.",
    procedureSteps: [
      "Clinical dermatological mole inspection",
      "Local anesthetic micro-injection",
      "Precision radiofrequency vaporization of mole tissue",
      "Antiseptic healing ointment application",
    ],
    recovery: "A small pinpoint scab forms and drops off naturally in 5 to 7 days.",
    faqs: [
      { question: "Will mole removal leave a scar?", answer: "Radiofrequency ablation minimizes thermal damage, leaving a tiny flat mark that fades to match surrounding skin." }
    ],
    relatedSlugs: ["dfj-medical-grade-facials", "q-switch-laser"],
        highlights: ["RF Ablation","Warts & Skin Tags","Scarless Removal"],
    showBeforeAfter: true,
  },
  {
    slug: "botox",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "Botox",
    typeTag: "MINIMALLY INVASIVE",
    hasDedicatedPage: true,
    shortDescription:
      "FDA-approved Botulinum Toxin micro-injections for anti-wrinkle smoothing, hyperhidrosis, and migraine relief.",
    heroSubtitle:
      "Smooth dynamic facial lines, halt excessive sweating, and relieve chronic migraines safely.",
    duration: "15–30 mins",
    downtime: "None",
    resultsLast: "4–6 months",
    overview:
      "Botox (Botulinum Toxin Type A) blocks acetylcholine release at neuromuscular junctions. Injected by experienced medical doctors, it relaxes targeted hyperactive facial muscles to erase dynamic wrinkles, halts hyperhidrosis sweat glands, or relieves chronic tension migraines.",
    subTreatments: [
      { title: "Hyperhidrosis", description: "Targeted sweat gland denervation to eliminate excessive axillary, palmar, or plantar sweating." },
      { title: "Migraine", description: "Protocol-guided nerve point relaxation to alleviate chronic tension and migraine headaches." },
      { title: "Anti-wrinkle", description: "Precision micro-injections relaxing hyperactive facial expression muscles to smooth forehead, frown, and crow's feet lines." },
    ],
    concerns: ["Wrinkle Removal", "Anti-Aging"],
    benefits: [
      "Erases forehead lines, glabella frown lines, and crow's feet wrinkles",
      "Provides 85%+ reduction in excessive underarm or palm sweating",
      "Quick 15-minute lunchtime procedure with zero downtime",
    ],
    candidates: "Adults seeking dynamic wrinkle prevention, facial smoothing, sweat control, or migraine relief.",
    procedureSteps: [
      "Facial muscle mapping and movement evaluation",
      "Micro-needle injection into precise muscle bellies",
      "Aftercare instructions pass",
    ],
    recovery: "Zero downtime. Avoid rubbing face or lying flat for 4 hours.",
    faqs: [
      { question: "Will Botox make my face look frozen?", answer: "No, our conservative physician dosing retains natural expression while softening unwanted lines." }
    ],
    relatedSlugs: ["filler", "profhilo", "non-surgical-thread-lift"],
        highlights: ["Hyperhidrosis","Migraine","Anti-Wrinkle"],
    showBeforeAfter: true,
  },
  {
    slug: "filler",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "Filler",
    typeTag: "MINIMALLY INVASIVE",
    hasDedicatedPage: true,
    shortDescription:
      "Premium cross-linked Hyaluronic Acid fillers to restore lost volume, define features, and enhance contours.",
    heroSubtitle:
      "Sculpt facial symmetry, restore youthful volume, and define lips, chin, jawline, or body contours.",
    duration: "30–60 mins",
    downtime: "1–2 days",
    resultsLast: "9–24 months",
    overview:
      "Dermal & Body Fillers utilize bio-compatible cross-linked Hyaluronic Acid gel to restore structural volume loss, refine facial symmetry, smooth deep smile folds, or contour body areas safely.",
    subTreatments: [
      { title: "Under Eye Filler", description: "Fills tear trough hollows to eliminate tired under-eye shadows." },
      { title: "Chin Filler", description: "Elongates and projects weak chin profiles for facial balance." },
      { title: "Lip Filler", description: "Restores lip volume, defines lip borders, and corrects lip asymmetry." },
      { title: "Liquid Rhinoplasty / Nose Filler", description: "Smooths nasal bumps and lifts nose tip non-surgically." },
      { title: "Jawline Filler", description: "Creates a crisp, sculpted jawline angle." },
      { title: "Breast Filler", description: "Non-surgical breast volume sculpting using high-density body fillers." },
      { title: "Glute Enhancement", description: "Non-surgical gluteal volume sculpting." },
    ],
    concerns: ["Dark Circle Removal", "Anti-Aging"],
    benefits: [
      "Instant volume restoration and structural contouring",
      "Customized micro-droplet placement for natural anatomical proportions",
      "Fully reversible with hyaluronidase enzyme if ever desired",
    ],
    candidates: "Patients seeking facial feature enhancement, hollow correction, or non-surgical body sculpting.",
    procedureSteps: [
      "Facial mapping and aesthetic evaluation",
      "Topical numbing application",
      "Precision filler placement via ultra-fine needle or safety cannula",
      "Symmetry check and gentle sculpting",
    ],
    recovery: "Minor temporary swelling or mild bruising resolves in 24–48 hours.",
    faqs: [
      { question: "How long do dermal fillers last?", answer: "Facial HA fillers last 9–18 months; specialized body contour fillers can last up to 24 months." }
    ],
    relatedSlugs: ["botox", "lip-boosters", "sculptra"],
        highlights: ["Under Eye Filler","Chin Filler","Lip Filler","Liquid Rhinoplasty / Nose Filler","Jawline Filler","Breast Filler","Glute Enhancement"],
    showBeforeAfter: true,
  },
  {
    slug: "non-surgical-thread-lift",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "Non-Surgical Thread Lift",
    typeTag: "MINIMALLY INVASIVE",
    hasDedicatedPage: true,
    shortDescription:
      "Absorbable PDO/PLLA barbed thread vectors to mechanically elevate sagging cheeks, jowls, and neck skin.",
    heroSubtitle:
      "Instantly lift sagging cheeks, jowls, and neck tissues while stimulating natural collagen support.",
    duration: "45–60 mins",
    downtime: "3–5 days",
    resultsLast: "12–24 months",
    overview:
      "Non-Surgical Thread Lifting involves inserting micro-barbed absorbable PDO/PLLA threads beneath the skin via blunt cannulas. The thread barbs anchor into lax sub-dermal tissues, providing an immediate mechanical lift while building a long-term collagen framework as they dissolve.",
    concerns: ["Wrinkle Removal", "Anti-Aging"],
    benefits: [
      "Immediate visible elevation of mid-face, marionette lines, jowls, and neck",
      "Promotes long-term natural collagen synthesis along thread vectors",
      "Painless non-surgical alternative to a traditional invasive facelift",
    ],
    candidates: "Patients with mild-to-moderate skin sagging looking for immediate tissue elevation.",
    procedureSteps: [
      "Mapping thread vector lines",
      "Local anesthetic infiltration at entry points",
      "Atraumatic cannula thread insertion and tensioning",
      "Trimming thread ends flush under skin",
    ],
    recovery: "Mild swelling, tenderness, or minor dimpling resolves in 3 to 5 days.",
    faqs: [
      { question: "Do the threads dissolve naturally?", answer: "Yes, PDO threads dissolve safely in 6 to 8 months, leaving behind newly formed collagen scaffolding." }
    ],
    relatedSlugs: ["hifu-face-body", "botox", "filler"],
        highlights: ["PDO Barbed Threads","Instant Jowl Elevation","Sub-dermal Vector Lift"],
    showBeforeAfter: true,
  },
  {
    slug: "bb-glow",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "BB-Glow",
    typeTag: "NON-SURGICAL",
    hasDedicatedPage: true,
    shortDescription:
      "Micro-needling infusion of nutrient serum and natural mineral pigments for semi-permanent radiant skin tone.",
    heroSubtitle:
      "Achieve an even, semi-permanent radiant foundation glow and camouflage dark spots.",
    duration: "45 mins",
    downtime: "None",
    resultsLast: "3–4 months (after course)",
    overview:
      "BB-Glow combines automated microneedling with botanical nutrient serums and natural tinted mineral pigments to even out skin tone discolouration, camouflage dark circles, and provide a radiant base.",
    concerns: ["Pigmentation"],
    benefits: [
      "Evens out skin discolouration, redness, and dark eye shadows",
      "Provides a subtle semi-permanent natural foundation glow",
      "Infuses antioxidants, peptides, and niacinamide into skin",
    ],
    candidates: "Anyone wanting a luminous, wake-up-with-makeup complexion.",
    procedureSteps: [
      "Deep facial cleansing and mild exfoliation",
      "Microneedling infusion of BB Glow serum",
      "LED phototherapy activation pass",
      "Hydrating sheet mask application",
    ],
    recovery: "Zero downtime. Avoid heavy sweat for 24 hours.",
    faqs: [
      { question: "Is BB Glow safe for pores?", answer: "Yes, our serums are non-comedogenic and contain natural mineral pigments." }
    ],
    relatedSlugs: ["dfj-medical-grade-facials", "chemical-peels"],
        highlights: ["Semi-Permanent Glow","Tone Discolouration","Niacinamide Infusion"],
    showBeforeAfter: true,
  },
  {
    slug: "vampire-facial",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "Vampire Facial (Anti-Aging Treatment)",
    typeTag: "NON-SURGICAL",
    hasDedicatedPage: true,
    shortDescription:
      "Synergistic clinical therapy combining medical microneedling with concentrated autologous PRP growth factors.",
    heroSubtitle:
      "Supercharge skin regeneration by driving autologous PRP deep into microneedled channels.",
    duration: "60 mins",
    downtime: "1–2 days",
    resultsLast: "9–12 months",
    overview:
      "The Vampire Facial pairs automated microneedling with your own concentrated Platelet-Rich Plasma (PRP). Microneedling micro-channels allow autologous growth factors to penetrate deep into dermal stem cell layers.",
    concerns: ["Anti-Aging", "Scar Removal", "Wrinkle Removal"],
    benefits: [
      "Supercharged collagen synthesis for firm, youthful skin",
      "Fades deep acne scars, stretch marks, and fine lines",
      "Improves under-eye skin density and overall texture",
    ],
    candidates: "Patients seeking powerful anti-aging, scar remodeling, and skin renewal.",
    procedureSteps: [
      "Blood collection and centrifugation to extract concentrated PRP",
      "Topical numbing application for 30 minutes",
      "Microneedling pass while bathing skin in concentrated PRP serum",
      "Soothing PRP mask application",
    ],
    recovery: "Facial redness similar to mild sunburn resolves in 24-36 hours.",
    faqs: [
      { question: "Why pair PRP with microneedling?", answer: "Microneedling creates pathways so PRP growth factors penetrate 80% deeper into active dermal layers." }
    ],
    relatedSlugs: ["face-prp-prgf", "microneedling", "exosomes"],
        highlights: ["PRP + Microneedling","Anti-Aging Regeneration","Stem Cell Activation"],
    showBeforeAfter: true,
  },
  {
    slug: "skin-lightening-drips",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "Skin Lightening Drips / Glutathione Drips",
    typeTag: "NON-SURGICAL",
    hasDedicatedPage: true,
    shortDescription:
      "Intravenous master antioxidant Glutathione and high-dose Vitamin C infusions for systemic skin brightening.",
    heroSubtitle:
      "Detoxify from within and achieve an even, radiant complexion with medical Glutathione IV therapy.",
    duration: "30–45 mins",
    downtime: "None",
    resultsLast: "Ongoing with maintenance",
    overview:
      "High-dose Glutathione IV therapy delivers the body's master antioxidant directly into the bloodstream to inhibit melanin enzyme production, clear systemic free radicals, and brighten skin tone across the entire body.",
    concerns: ["Pigmentation"],
    benefits: [
      "Inhibits tyrosinase enzyme to promote lighter pheomelanin production",
      "Fades dark spots, hyperpigmentation, and sun damage across the entire body",
      "Potent liver detoxification and cellular immune boost",
    ],
    candidates: "Individuals seeking whole-body skin brightening, detox, and hyperpigmentation reduction.",
    procedureSteps: [
      "Medical assessment and vital check",
      "Preparation of fresh sterile Glutathione + Vitamin C IV drip",
      "Relaxing 30-minute IV infusion session",
    ],
    recovery: "Immediate return to daily activities.",
    faqs: [
      { question: "How many Glutathione drips are needed?", answer: "Usually 6 to 10 weekly sessions are recommended to achieve initial skin brightening goals." }
    ],
    relatedSlugs: ["detox-therapy", "advance-nad-therapy"],
        highlights: ["IV Glutathione","High-Dose Vitamin C","Whole-Body Brightening"],
    showBeforeAfter: true,
  },

  // --- Category 2: Advanced Aesthetic Treatments (10 Treatments) ---
  {
    slug: "rf-microneedling",
    department: "aesthetic",
    category: "Advanced Aesthetic Treatments",
    name: "RF Microneedling",
    typeTag: "MINIMALLY INVASIVE",
    hasDedicatedPage: true,
    shortDescription:
      "Advanced fractional technology delivering thermal radiofrequency energy into subdermal layers.",
    heroSubtitle:
      "Remodel deep acne scars, tighten lax skin, and contour submental fat with RF microneedling heat.",
    duration: "45–60 mins",
    downtime: "2–3 days",
    resultsLast: "12–18 months",
    overview:
      "Radiofrequency Microneedling combines insulated gold-plated micro-needles with thermal RF energy to heat subdermal fat and fibrotic scar tissue, achieving deep tissue remodeling without surface epidermal damage.",
    concerns: ["Wrinkle Removal", "Anti-Aging", "Acne Removal", "Scar Removal"],
    benefits: [
      "Dramatically improves deep pitted acne scars and surgical scars",
      "Tightens sagging skin along jawline, neck, and lower face",
      "Reduces enlarged pores and smooths deep crepiness",
    ],
    candidates: "Patients with acne scarring, skin laxity, or deep textural irregularities.",
    procedureSteps: [
      "Topical numbing application for 45 minutes",
      "Setting customized needle depth (1.0mm–4.0mm) and RF power",
      "Systematic passes across face and neck areas",
      "Cooling peptide gel application",
    ],
    recovery: "Mild grid redness and warmth for 48 hours.",
    faqs: [
      { question: "How does RF microneedling differ from standard microneedling?", answer: "RF microneedling adds thermal heat energy deep into tissues, yielding 3x stronger collagen remodeling." }
    ],
    relatedSlugs: ["microneedling", "subcision-scars", "exosomes"],
        highlights: ["Fractional Thermal RF","Deep Scar Remodeling","Subdermal Tightening"],
    showBeforeAfter: true,
  },
  {
    slug: "exosomes",
    department: "aesthetic",
    category: "Advanced Aesthetic Treatments",
    name: "Exosomes",
    typeTag: "REGENERATIVE MEDICAL",
    hasDedicatedPage: true,
    shortDescription:
      "Cutting-edge nanovesicle therapy containing billions of growth factors, mRNA, and microRNA for cellular repair.",
    heroSubtitle:
      "Re-code aging skin cells and accelerate tissue healing with next-generation Exosome biotechnology.",
    duration: "45 mins",
    downtime: "1 day",
    resultsLast: "12+ months",
    overview:
      "Exosomes are potent stem-cell derived nanoparticles carrying growth factors, peptides, and co-enzymes. Delivered via microneedling, they reboot damaged skin cells, suppress inflammation, and cut recovery time in half.",
    concerns: ["Anti-Aging", "Scar Removal"],
    benefits: [
      "Contains 100x higher concentration of growth factors than standard PRP",
      "Dramatically speeds up cellular regeneration and scar recovery",
      "Reduces skin inflammation, redness, and hyperpigmentation",
    ],
    candidates: "Patients looking for state-of-the-art cellular anti-aging and rapid scar healing.",
    procedureSteps: [
      "Topical numbing application",
      "Microneedling micro-channel creation",
      "Topical application of concentrated bio-exosome solution",
      "Cooling LED phototherapy light activation",
    ],
    recovery: "Redness subsides within 12–24 hours.",
    faqs: [
      { question: "Are Exosomes better than PRP?", answer: "Exosomes deliver billions of standardized cell signals without relying on patient blood quality, making them significantly more potent." }
    ],
    relatedSlugs: ["rf-microneedling", "vampire-facial", "polynucleotides-peptides"],
        highlights: ["Billion Stem Nanovesicles","Cellular DNA Repair","Rapid Scar Healing"],
    showBeforeAfter: true,
  },
  {
    slug: "plla-biostimulator",
    department: "aesthetic",
    category: "Advanced Aesthetic Treatments",
    name: "PLLA / Biostimulator",
    typeTag: "NON-SURGICAL",
    hasDedicatedPage: true,
    shortDescription:
      "Poly-L-Lactic Acid micro-particles that stimulate your own tissue to build natural structural collagen.",
    heroSubtitle:
      "Rebuild lost facial foundation and restore youthful volume gradually with PLLA biostimulators.",
    duration: "45 mins",
    downtime: "1–2 days",
    resultsLast: "24+ months",
    overview:
      "PLLA biostimulators trigger deep neocollagenesis. Unlike instant hyaluronic fillers, PLLA works gradually beneath the skin surface to rebuild your body's own structural collagen framework over several weeks.",
    concerns: ["Wrinkle Removal", "Anti-Aging"],
    benefits: [
      "Long-lasting natural volume restoration for up to 2 years",
      "Restores hollow cheeks, temples, and jawline sagging naturally",
      "Gradual, discreet improvement without looking artificial",
    ],
    candidates: "Patients with generalized facial volume loss seeking long-term collagen reconstruction.",
    procedureSteps: [
      "Reconstitution of PLLA micro-particles",
      "Facial mapping and nerve block or numbing",
      "Canula injection into deep sub-dermal planes",
      "Post-injection facial massage",
    ],
    recovery: "Mild swelling. Massage 5 minutes, 5 times a day for 5 days.",
    faqs: [
      { question: "When do PLLA results show?", answer: "Results build progressively over 4 to 8 weeks as your body synthesizes new collagen." }
    ],
    relatedSlugs: ["profhilo", "sculptra", "filler"],
        highlights: ["Poly-L-Lactic Acid","2-Year Collagen Build","Foundation Volume"],
    showBeforeAfter: true,
  },
  {
    slug: "profhilo",
    department: "aesthetic",
    category: "Advanced Aesthetic Treatments",
    name: "Profhilo",
    typeTag: "REGENERATIVE MEDICAL",
    hasDedicatedPage: true,
    shortDescription:
      "Ultra-pure high concentration hyaluronic acid injection to remodel lax skin on face & neck across 5 BAP points.",
    heroSubtitle:
      "Bio-remodel crepey, lax skin with the highest concentration of pure Hyaluronic Acid.",
    duration: "20 mins",
    downtime: "None (small bumps for 12 hours)",
    resultsLast: "6–9 months",
    overview:
      "Profhilo is an injectable bio-remodeler with one of the highest concentrations of HA on the market. It spreads under the skin to hydrate, lift, and remodel crepey skin on the face, neck, and hands via 5 Bio-Aesthetic Points (BAP).",
    concerns: ["Wrinkle Removal", "Anti-Aging"],
    benefits: [
      "Stimulates 4 different types of collagen and elastin fibers",
      "Tightens crepey skin on face, neck, decolletage, and hands",
      "Injects into only 5 strategic Bio-Aesthetic Points (BAP) per side",
    ],
    candidates: "Patients experiencing skin crepiness, dullness, or early skin laxity.",
    procedureSteps: [
      "Marking the 5 BAP injection points on face or neck",
      "Disinfecting skin",
      "Inoculating 0.2ml Profhilo at each strategic point",
    ],
    recovery: "Small localized raised bumps subside in 6–12 hours.",
    faqs: [
      { question: "Is Profhilo a dermal filler?", answer: "No, Profhilo does not create artificial volume; it bio-remodels skin quality and firmness." }
    ],
    relatedSlugs: ["polynucleotides-peptides", "plla-biostimulator", "dfj-medical-grade-facials"],
        highlights: ["5 BAP Injection Points","High Concentration HA Bio-Remodeling","Crepey Skin Tightening"],
    showBeforeAfter: true,
  },
  {
    slug: "polynucleotides-peptides",
    department: "aesthetic",
    category: "Advanced Aesthetic Treatments",
    name: "Polynucleotides (Peptides)",
    typeTag: "REGENERATIVE MEDICAL",
    hasDedicatedPage: true,
    shortDescription:
      "Bio-rejuvenating DNA polynucleotide chains to repair cellular DNA in delicate face, neck, hands, and under-eye zones.",
    heroSubtitle:
      "Repair damaged skin cells and eliminate periorbital dark circles with Polynucleotide peptides.",
    duration: "30 mins",
    downtime: "1 day",
    resultsLast: "6–12 months",
    overview:
      "Polynucleotides are purified DNA fractions that bind to cell receptors, boosting hydration, scavenging free radicals, and stimulating fibroblast regeneration specifically in delicate skin zones.",
    subTreatments: [
      { title: "Face", description: "Rejuvenates facial skin density and repairs sun damage." },
      { title: "Neck", description: "Smooths horizontal necklace lines and improves skin elasticity." },
      { title: "Hands", description: "Bio-rejuvenates thinning skin and prominent veins on hands." },
      { title: "Under Eye", description: "Thickens periorbital skin and eliminates dark circles without water retention." },
    ],
    concerns: ["Wrinkle Removal", "Anti-Aging", "Dark Circle Removal"],
    benefits: [
      "Exceptional treatment for delicate under-eye hollows and dark circles",
      "Repairs cellular damage and improves skin elasticity",
      "Anti-inflammatory action suitable for sensitive skin",
    ],
    candidates: "Patients with dark under-eye circles, thin periorbital skin, or neck crepiness.",
    procedureSteps: [
      "Topical numbing application",
      "Micro-papule injections in target delicate area",
      "Gentle post-procedure massage",
    ],
    recovery: "Small micro-papules absorb within 24 hours.",
    faqs: [
      { question: "Why use Polynucleotides for under-eyes?", answer: "Unlike tear trough fillers, polynucleotides don't absorb water, avoiding puffy under-eye bags." }
    ],
    relatedSlugs: ["profhilo", "mesotherapy", "exosomes"],
        highlights: ["Face","Neck","Hands","Under Eye"],
    showBeforeAfter: true,
  },
  {
    slug: "lip-boosters",
    department: "aesthetic",
    category: "Advanced Aesthetic Treatments",
    name: "Lip Boosters",
    typeTag: "NON-SURGICAL",
    hasDedicatedPage: true,
    shortDescription:
      "Lightweight micro-droplet HA hydration injections to smooth lip lines without adding heavy volume.",
    heroSubtitle:
      "Hydrate dry lips and smooth fine lip lines naturally without unnatural artificial bulk.",
    duration: "20 mins",
    downtime: "None to 1 day",
    resultsLast: "4–6 months",
    overview:
      "Lip Boosters utilize ultra-lightweight hyaluronic acid to deeply hydrate lip tissue, smooth vertical lip wrinkles, and restore soft natural shine without creating oversized projection.",
    concerns: ["Anti-Aging"],
    benefits: [
      "Deeply hydrates dry, chapped lips from within",
      "Smooths fine smoker's lines and vertical lip creases",
      "Provides natural, soft, pillowy lip texture",
    ],
    candidates: "Patients who want lip hydration and line smoothing without looking plumped.",
    procedureSteps: [
      "Topical numbing cream application",
      "Micro-droplet injections into lip mucosa",
      "Soothing lip balm application",
    ],
    recovery: "Minimal swelling resolves in 24 hours.",
    faqs: [
      { question: "Is this different from lip fillers?", answer: "Yes, lip boosters focus 90% on hydration and line smoothing rather than adding structural volume." }
    ],
    relatedSlugs: ["filler", "dfj-medical-grade-facials"],
        highlights: ["Lightweight HA Hydration","Smooth Lip Lines","Non-Plumping Soft Shine"],
    showBeforeAfter: true,
  },
  {
    slug: "advance-nad-therapy",
    department: "aesthetic",
    category: "Advanced Aesthetic Treatments",
    name: "Advance NAD Therapy",
    typeTag: "REGENERATIVE MEDICAL",
    hasDedicatedPage: true,
    shortDescription:
      "Intravenous Coenzyme NAD+ infusions to repair mitochondrial DNA, reverse cellular aging, and boost brain clarity.",
    heroSubtitle:
      "Re-charge cellular energy and reverse biological aging with advanced NAD+ IV coenzyme therapy.",
    duration: "90–120 mins",
    downtime: "None",
    resultsLast: "Cumulative longevity benefits",
    overview:
      "Nicotinamide Adenine Dinucleotide (NAD+) is an essential coenzyme present in every living cell. IV NAD+ directly fuels mitochondria, repairs DNA damage, and turns on longevity sirtuin enzymes.",
    concerns: ["Anti-Aging"],
    benefits: [
      "Reverses cellular aging markers and promotes sirtuin activation",
      "Enhances mental clarity, focus, and memory function",
      "Dramatically improves physical energy and fatigue recovery",
    ],
    candidates: "Individuals seeking anti-aging, longevity optimization, or recovery from chronic fatigue.",
    procedureSteps: [
      "Medical screening and vital signs check",
      "Preparation of cold-formulated high-purity NAD+ IV infusion",
      "Slow controlled IV drip administration over 90 minutes",
    ],
    recovery: "Immediate post-drip mental energy clarity.",
    faqs: [
      { question: "Why is NAD+ infused slowly?", answer: "Slow administration prevents transient chest tightness or stomach warmth during infusion." }
    ],
    relatedSlugs: ["detox-therapy", "skin-lightening-drips"],
        highlights: ["NAD+ Coenzyme IV","Sirtuin Longevity Activation","Mental Clarity & Energy"],
    showBeforeAfter: true,
  },
  {
    slug: "detox-therapy",
    department: "aesthetic",
    category: "Advanced Aesthetic Treatments",
    name: "Detox Therapy",
    typeTag: "NON-SURGICAL",
    hasDedicatedPage: true,
    shortDescription:
      "Comprehensive systemic IV detox cocktail featuring alpha lipoic acid, amino acids, and minerals.",
    heroSubtitle:
      "Flush heavy metals, metabolic waste, and free radicals with specialized detox infusions.",
    duration: "45 mins",
    downtime: "None",
    resultsLast: "Immediate wellness",
    overview:
      "DFJ Detox Therapy combines powerful free-radical scavengers (ALA, Glutathione, Selenium, Vitamin C) to support liver phase I/II detoxification and restore cellular vitality.",
    benefits: [
      "Flushes accumulated environmental toxins and free radicals",
      "Restores liver function and clears dull skin complexions",
      "Improves metabolic energy and immune resilience",
    ],
    candidates: "Anyone experiencing sluggishness, dull skin, or recovering from stress and illness.",
    procedureSteps: [
      "Wellness consultation",
      "Intravenous drip administration",
      "Hydration protocol guidance",
    ],
    recovery: "Zero downtime.",
    faqs: [
      { question: "How often should I get detox therapy?", answer: "Once a month or as a quarterly reset protocol." }
    ],
    relatedSlugs: ["advance-nad-therapy", "skin-lightening-drips"],
        highlights: ["Heavy Metal & Toxin Flush","Alpha Lipoic Acid","Liver & Cellular Reset"],
    showBeforeAfter: true,
  },
  {
    slug: "sculptra",
    department: "aesthetic",
    category: "Advanced Aesthetic Treatments",
    name: "Sculptra",
    typeTag: "REGENERATIVE MEDICAL",
    hasDedicatedPage: true,
    shortDescription:
      "FDA-approved poly-L-lactic acid collagen stimulator to restore deep facial structural volume.",
    heroSubtitle:
      "Restore your facial structural foundation and smooth deep folds with authentic Sculptra PLLA.",
    duration: "45 mins",
    downtime: "1–2 days",
    resultsLast: "2+ years",
    overview:
      "Sculptra Aesthetic is an FDA-approved biostimulatory injectable that gradually replaces lost collagen, helping restore facial volume and firm deep nasolabial folds over time.",
    concerns: ["Wrinkle Removal", "Anti-Aging"],
    benefits: [
      "Re-builds natural collagen matrix for over 2 years",
      "Restores facial skeletal hollows and deep smile folds",
      "Produces gradual, elegant, non-artificial enhancement",
    ],
    candidates: "Patients with age-related deep volume loss seeking long-term collagen reconstruction.",
    procedureSteps: [
      "Facial mapping and topical/local numbing",
      "Canula injection into deep sub-dermal structural planes",
      "Post-treatment injection site massage",
    ],
    recovery: "Mild swelling resolves in 2 days. Perform 5-5-5 daily massage.",
    faqs: [
      { question: "How many Sculptra sessions do I need?", answer: "Usually 2 to 3 sessions spaced 6 weeks apart." }
    ],
    relatedSlugs: ["plla-biostimulator", "filler", "profhilo"],
        highlights: ["FDA Approved PLLA","Facial Skeletal Volume","Deep Nasolabial Smooth"],
    showBeforeAfter: true,
  },
  {
    slug: "subcision-scars",
    department: "aesthetic",
    category: "Advanced Aesthetic Treatments",
    name: "Subcision for Scars",
    typeTag: "MINIMALLY INVASIVE",
    hasDedicatedPage: true,
    shortDescription:
      "Minor surgical release of tethered fibrotic bands underneath tethered acne scars.",
    heroSubtitle:
      "Release tethered acne scars from deep tissues to permanently elevate depressed scars.",
    duration: "30–45 mins",
    downtime: "3–5 days (mild bruising)",
    resultsLast: "Permanent scar release",
    overview:
      "Subcision uses a specialized sharp needle or micro-cannula inserted under tethered acne scars (rolling/boxcar) to cut underlying fibrotic bands, releasing the depressed scar to rise flush with surrounding skin.",
    concerns: ["Scar Removal", "Acne Removal"],
    benefits: [
      "Permanently releases tethered, depressed acne scars",
      "Stimulates new collagen pooling in the released void",
      "Often combined with PRP or cross-linked filler for maximum scar elevation",
    ],
    candidates: "Patients with tethered rolling acne scars or deep surgical scars.",
    procedureSteps: [
      "Scar marking under direct overhead lighting",
      "Local anesthetic infiltration",
      "Sub-dermal insertion of subcision needle to sever fibrotic bands",
      "Hemostasis pressure and dressing application",
    ],
    recovery: "Mild swelling and bruising subsides within a few days.",
    faqs: [
      { question: "Can subcision be combined with microneedling?", answer: "Yes! Subcision releases deep tethered bands while microneedling smooths surface scar boundaries." }
    ],
    relatedSlugs: ["rf-microneedling", "microneedling", "face-prp-prgf"],
        highlights: ["Severing Tethered Bands","Permanent Scar Release","Depressed Scar Elevation"],
    showBeforeAfter: true,
  },

  // --- Category 3: Hair Treatments (3 Treatments) ---
  {
    slug: "hair-prp",
    department: "aesthetic",
    category: "Hair Treatments",
    name: "PRP",
    typeTag: "MINIMALLY INVASIVE",
    hasDedicatedPage: true,
    shortDescription:
      "Platelet-Rich Plasma scalp injections to arrest hair fall, awaken follicles, and promote growth.",
    heroSubtitle:
      "Arrest hair fall and thicken thinning hair follicles using autologous PRP platelet growth factors.",
    duration: "45 mins",
    downtime: "1 day",
    resultsLast: "6–12 months",
    overview:
      "Hair PRP concentrates active growth factors from your blood sample and injects them into dormant scalp follicles, stimulating blood micro-circulation and prolonging the anagen hair growth phase.",
    benefits: [
      "Arrests active hair fall and strengthens weak hair roots",
      "Increases hair shaft thickness and scalp coverage density",
      "100% natural therapy using your body's autologous growth factors",
    ],
    candidates: "Men and women experiencing early-to-moderate hair thinning or telogen effluvium.",
    procedureSteps: [
      "Blood collection and centrifugal platelet separation",
      "Scalp cleansing and nerve block / numbing spray",
      "Micro-injection pass across scalp thinning zones",
      "Post-procedure scalp soothing lotion",
    ],
    recovery: "Avoid washing hair or strenuous workouts for 12 hours.",
    faqs: [
      { question: "How many hair PRP sessions are required?", answer: "Initial course of 4 sessions spaced 4 weeks apart, followed by maintenance twice a year." }
    ],
    relatedSlugs: ["hair-prgf", "hair-exosomes", "hair-transplant"],
        highlights: ["Autologous Platelets","Arrests Hair Fall","Follicle Revival"],
    showBeforeAfter: true,
  },
  {
    slug: "hair-prgf",
    department: "aesthetic",
    category: "Hair Treatments",
    name: "PRGF",
    typeTag: "MINIMALLY INVASIVE",
    hasDedicatedPage: true,
    shortDescription:
      "Advanced Plasma Rich in Growth Factors specifically isolated for anti-inflammatory scalp hair regeneration.",
    heroSubtitle:
      "Supercharge scalp hair regeneration with leukocyte-free PRGF growth factor therapy.",
    duration: "45 mins",
    downtime: "None",
    resultsLast: "6–12 months",
    overview:
      "PRGF is a refined plasma protocol that isolates specific growth factors while removing pro-inflammatory white blood cells, delivering superior scalp rejuvenation with zero post-injection swelling.",
    benefits: [
      "Higher growth factor purity with zero inflammatory reaction",
      "Accelerates follicle cellular division and stem cell recruitment",
      "Dramatically reduces scalp sensitivity post-procedure",
    ],
    candidates: "Patients with sensitive scalps or androgenetic alopecia looking for refined plasma therapy.",
    procedureSteps: [
      "Blood draw and PRGF fractionation",
      "Scalp preparation",
      "Micro-injection into target thinning zones",
    ],
    recovery: "Immediate zero downtime.",
    faqs: [
      { question: "How is PRGF different from traditional PRP?", answer: "PRGF eliminates pro-inflammatory leukocytes, yielding pure anti-inflammatory tissue repair." }
    ],
    relatedSlugs: ["hair-prp", "hair-exosomes"],
        highlights: ["Leukocyte-Free Plasma","Zero Inflammation","Pure Growth Factors"],
    showBeforeAfter: true,
  },
  {
    slug: "hair-microneedling",
    department: "aesthetic",
    category: "Hair Treatments",
    name: "Microneedling",
    typeTag: "MINIMALLY INVASIVE",
    hasDedicatedPage: true,
    shortDescription:
      "Automated scalp microneedling to stimulate hair growth factors and enhance peptide absorption.",
    heroSubtitle:
      "Re-activate dormant hair follicles and boost scalp serum penetration with microneedling.",
    duration: "30 mins",
    downtime: "1 day",
    resultsLast: "Cumulative boost",
    overview:
      "Scalp microneedling uses fine medical needles to create controlled micro-injuries in the scalp skin. This triggers Wnt/beta-catenin signaling, stimulating stem cells in the hair bulge and increasing hair growth serum absorption by 5x.",
    benefits: [
      "Stimulates hair follicle stem cells naturally",
      "Increases topical minoxidil or peptide absorption by up to 5x",
      "Improves scalp blood circulation and collagen support",
    ],
    candidates: "Anyone experiencing hair thinning or looking to maximize topical hair serum efficacy.",
    procedureSteps: [
      "Scalp disinfection and topical numbing",
      "Systematic microneedling pass across scalp zones",
      "Infusion of active scalp growth peptides",
    ],
    recovery: "Slight scalp pinkness for 12–24 hours.",
    faqs: [
      { question: "Does scalp microneedling damage existing hair?", answer: "No, automated vertical needles pass cleanly between hair shafts without pulling or damaging follicles." }
    ],
    relatedSlugs: ["hair-prp", "hair-filler"],
        highlights: ["Scalp Wnt Signaling","5x Serum Absorption","Stem Cell Activation"],
    showBeforeAfter: true,
  },

  // --- Category 4: Advanced Hair Treatments (4 Treatments) ---
  {
    slug: "hair-exosomes",
    department: "aesthetic",
    category: "Advanced Hair Treatments",
    name: "Exosomes",
    typeTag: "REGENERATIVE MEDICAL",
    hasDedicatedPage: true,
    shortDescription:
      "Biotech stem-cell nanovesicle scalp therapy containing thousands of hair growth signals.",
    heroSubtitle:
      "Re-ignite miniaturized hair follicles with billions of purified regenerative Exosomes.",
    duration: "45 mins",
    downtime: "None",
    resultsLast: "12+ months",
    overview:
      "Hair Exosomes deliver billions of nano-packets containing miRNA, growth factors, and proteins directly to hair papilla cells, turning miniaturized fine hairs back into thick terminal hair shafts.",
    benefits: [
      "Highest concentration of follicle-regenerating signals available in modern medicine",
      "Reverses follicle miniaturization in genetic pattern hair loss",
      "Does not require blood draw or centrifugation",
    ],
    candidates: "Patients with stubborn hair thinning or pattern hair loss seeking maximum non-surgical results.",
    procedureSteps: [
      "Scalp cleansing and topical numbing",
      "Microneedling micro-channel delivery",
      "Infusion of lyophilized pure bio-exosomes",
    ],
    recovery: "Immediate return to regular routine.",
    faqs: [
      { question: "How quickly do Hair Exosomes work?", answer: "Reduction in hair shed is often noticed within 2–4 weeks; new density visible at 2–3 months." }
    ],
    relatedSlugs: ["exosomes", "hair-prp", "hair-transplant"],
        highlights: ["miRNA Signal Nanoparticles","Reverses Miniaturization","Dense Hair Growth"],
    showBeforeAfter: true,
  },
  {
    slug: "hair-filler",
    department: "aesthetic",
    category: "Advanced Hair Treatments",
    name: "Hair Filler",
    typeTag: "MINIMALLY INVASIVE",
    hasDedicatedPage: true,
    shortDescription:
      "Peptide-infused Hyaluronic Acid complex injected into scalp to revitalize weak hair follicles.",
    heroSubtitle:
      "Sustainably release growth peptides directly into scalp tissues with specialized Hair Fillers.",
    duration: "30 mins",
    downtime: "None",
    resultsLast: "6–9 months",
    overview:
      "Hair Filler is a specialized injectable formula combining cross-linked hyaluronic acid with 7 targeted hair-growth peptides. It provides sustained release of nutrients into scalp tissue over 2 weeks.",
    benefits: [
      "Sustained 14-day slow release of growth peptides into scalp",
      "Improves scalp micro-circulation and follicle hydration",
      "Inhibits hair-loss hormone DHT locally",
    ],
    candidates: "Patients with diffuse scalp thinning or weak, brittle hair shafts.",
    procedureSteps: [
      "Scalp mapping and disinfection",
      "Micro-injection pass of hair filler complex",
      "Gentle scalp massage",
    ],
    recovery: "Zero downtime.",
    faqs: [
      { question: "How many hair filler sessions are needed?", answer: "A protocol of 4 sessions spaced 2 weeks apart yields optimal hair density improvement." }
    ],
    relatedSlugs: ["hair-prp", "hair-exosomes"],
        highlights: ["7 Peptide Complex","Sustained 14-Day Release","DHT Inhibition"],
    showBeforeAfter: true,
  },
  {
    slug: "hair-rf-microneedling",
    department: "aesthetic",
    category: "Advanced Hair Treatments",
    name: "RF Microneedling",
    typeTag: "MINIMALLY INVASIVE",
    hasDedicatedPage: true,
    shortDescription:
      "Thermal radiofrequency microneedling to stimulate deep dermal collagen and scalp circulation.",
    heroSubtitle:
      "Re-model scalp dermal matrix and trigger deep follicle growth with RF energy.",
    duration: "45 mins",
    downtime: "1 day",
    resultsLast: "12+ months",
    overview:
      "Hair RF Microneedling delivers thermal heat into the sub-dermal scalp matrix. Heat stress proteins activate dermal papilla cells, increasing vascularization around hair bulbs.",
    benefits: [
      "Deep thermal stimulation of scalp dermal papilla cells",
      "Tightens scalp tissue and increases micro-vascular blood supply",
      "Synergizes exceptionally well with topical exosomes or PRP",
    ],
    candidates: "Patients seeking deep scalp tissue stimulation for resistant hair thinning.",
    procedureSteps: [
      "Topical scalp numbing",
      "Adjusting RF microneedling depth to scalp parameters",
      "Systematic pass across target scalp zones",
    ],
    recovery: "Mild scalp redness for 24 hours.",
    faqs: [
      { question: "Is scalp RF safe?", answer: "Yes, specialized scalp settings ensure heat is safely contained in dermal layers without damaging bulbs." }
    ],
    relatedSlugs: ["rf-microneedling", "hair-exosomes"],
        highlights: ["Thermal Scalp Remodeling","Dermal Papilla Heat","Micro-Vascular Flow"],
    showBeforeAfter: true,
  },
  {
    slug: "hair-transplant",
    department: "aesthetic",
    category: "Advanced Hair Treatments",
    name: "Hair Transplant",
    typeTag: "SURGICAL PROCEDURE",
    hasDedicatedPage: true,
    shortDescription:
      "Permanent surgical hair restoration using microscopic Follicular Unit Extraction.",
    heroSubtitle:
      "Permanently restore your hairline and crown density with natural FUE hair transplantation.",
    duration: "4–8 hours",
    downtime: "5–7 days",
    resultsLast: "Permanent",
    overview:
      "Follicular Unit Extraction (FUE) individual hair follicles are harvested from the donor back scalp zone and meticulously transplanted into hairline or crown thinning areas at natural growth angles.",
    benefits: [
      "Permanent, natural hair restoration using your own healthy donor follicles",
      "Impeccable natural hairline design by experienced transplant surgeons",
      "Minimally invasive FUE technique leaves no linear scar",
    ],
    candidates: "Men and women with permanent hairline recession, crown balding, or stable donor hair.",
    procedureSteps: [
      "Hairline design and donor zone trimming",
      "Local anesthesia block administration",
      "Micro-punch extraction of individual follicular units",
      "Precision recipient channel creation and graft implantation",
    ],
    recovery: "Crusts form around grafts and shed in 7–10 days. Full growth develops at 9–12 months.",
    faqs: [
      { question: "Is hair transplant permanent?", answer: "Yes, donor hair from the back of the scalp is genetically resistant to balding hormones and grows permanently." }
    ],
    relatedSlugs: ["hair-prp", "hair-exosomes"],
        highlights: ["FUE Follicular Unit Extraction","Permanent Hairline Restoration","Natural Hair Density"],
    showBeforeAfter: true,
  },

  // ==========================================
  // GYNECOLOGICAL CONCERNS (17 Treatments)
  // ==========================================
  {
    slug: "infertility",
    department: "gynecology",
    name: "Infertility Evaluation & Treatment",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription: "Comprehensive fertility diagnostics, ovulation induction, IUI, and coordination for IVF pathways.",
    heroSubtitle: "Compassionate, scientific fertility diagnostics and treatment plans to help you build your family.",
    duration: "Consultation based",
    downtime: "None",
    resultsLast: "Targeted pathway",
    overview: "Infertility can stem from ovarian, tubal, uterine, or male factors. Dr. Farha Javaid provides thorough diagnostic workups (hormonal panels, ultrasound follicle tracking, HSG tube test) and delivers evidence-based treatments ranging from Ovulation Induction and IUI to IVF referral preparation.",
    subTreatments: [
      { title: "Ovulation Induction", description: "Targeted oral or injectable medications with follicle tracking to trigger healthy egg release." },
      { title: "IUI (Intrauterine Insemination)", description: "Placing washed, highly motile sperm directly into the uterus at exact ovulation timing." },
      { title: "IVF (In Vitro Fertilization)", description: "Complete preparation, ovarian stimulation monitoring, and IVF cycle management." }
    ],
    benefits: [
      "Identifies exact fertility barriers for both partners through systematic testing",
      "Offers gentle, step-wise options starting with non-invasive ovulation induction",
      "High success rate for IUI with precise ultrasound follicle tracking",
      "Seamless coordination for IVF cycles with senior embryology partners"
    ],
    candidates: "Couples unable to conceive after 12 months (or 6 months if female partner is over 35).",
    procedureSteps: [
      "Initial couple consultation and detailed reproductive history review",
      "Day 2/3 hormone panels, semen analysis, and pelvic ultrasound",
      "HSG tube test to confirm fallopian tube patency",
      "Execution of Ovulation Induction, IUI cycle, or IVF pathway"
    ],
    recovery: "No downtime for diagnostic or IUI procedures.",
    faqs: [
      { question: "What is the difference between IUI and IVF?", answer: "IUI places prepared sperm inside the uterus around natural ovulation. IVF fertilizes eggs with sperm in a specialized lab before placing the embryo in the uterus." },
      { question: "Is ovulation induction painful?", answer: "No, it simply involves taking oral medication or tiny subcutaneous injections combined with quick ultrasound scans." }
    ],
    relatedSlugs: ["pcos", "hsg-tube-test", "endometriosis-adenomyosis"],
    highlights: ["IVF (In Vitro Fertilization)", "IUI (Intrauterine Insemination)", "Ovulation Induction"],
    concerns: ["Infertility", "Fertility Options"],
    showBeforeAfter: false
  },
  {
    slug: "pcos",
    department: "gynecology",
    name: "PCOS / PCOD Management",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription: "Specialized hormonal, metabolic, and lifestyle management to regulate cycles, treat acne/hirsutism, and restore ovulation.",
    heroSubtitle: "Regain hormonal balance, normalize menstrual cycles, and manage PCOS symptoms with expert clinical plans.",
    duration: "Ongoing",
    downtime: "None",
    resultsLast: "Managed long-term",
    overview: "Polycystic Ovary Syndrome (PCOS/PCOD) affects ovulation, insulin sensitivity, and skin health. Our evidence-based protocol focuses on balancing luteinizing and androgenic hormones, improving insulin resistance, restoring predictable cycles, and facilitating conception.",
    benefits: [
      "Restores predictable monthly menstrual cycles naturally",
      "Controls hormonal acne, scalp thinning, and excess unwanted body hair (hirsutism)",
      "Improves metabolic health, weight management, and insulin sensitivity",
      "Stimulates natural ovulation to enhance pregnancy chances"
    ],
    candidates: "Women experiencing irregular or missed periods, cystic ovaries on ultrasound, facial hair growth, or fertility delays.",
    procedureSteps: [
      "Comprehensive hormonal panel (FSH, LH, Testosterone, AMH, Fasting Insulin)",
      "Pelvic ultrasound to evaluate ovarian follicle patterns",
      "Formulation of personalized medical therapy (metformin, anti-androgens, or cycle regulators)",
      "Dietary and metabolic coaching with regular progress monitoring"
    ],
    recovery: "No downtime. Ongoing long-term symptom regulation.",
    faqs: [
      { question: "Can PCOS be completely cured?", answer: "While PCOS is a genetic metabolic tendency, its symptoms can be 100% controlled so you live a healthy, symptom-free life." },
      { question: "Can I get pregnant if I have PCOS?", answer: "Yes! With targeted ovulation induction and insulin management, the vast majority of women with PCOS conceive successfully." }
    ],
    relatedSlugs: ["menstrual-hormonal-disorders", "infertility", "ovarian-cysts"],
    highlights: ["Hormonal Balancing", "Ovulation Restoration", "Metabolic & Acne Management"],
    concerns: ["PCOS", "Irregular Periods", "Hormonal Imbalance"],
    showBeforeAfter: false
  },
  {
    slug: "menstrual-hormonal-disorders",
    department: "gynecology",
    name: "Menstrual & Hormonal Disorders",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription: "Expert diagnosis and therapy for irregular periods, heavy bleeding (menorrhagia), severe cramps (dysmenorrhea), and PMS.",
    heroSubtitle: "Restore regular, painless periods and hormonal balance with expert gynecological care.",
    duration: "Consultation based",
    downtime: "None",
    resultsLast: "Stabilized long-term",
    overview: "Abnormal menstrual cycles—whether heavy bleeding, painful cramping, or irregular timing—can severely impact daily life. We perform targeted diagnostic evaluations to identify uterine polyps, thyroid dysfunction, or hormonal deficiencies, restoring painless, predictable menstrual cycles.",
    benefits: [
      "Relieves heavy menstrual bleeding (menorrhagia) and dangerous anemia risk",
      "Eliminates severe incapacitating period pain and pelvic cramping (dysmenorrhea)",
      "Brings mathematical regularity to unpredictable menstrual cycles",
      "Treats underlying hormonal triggers (thyroid, progesterone, prolactin)"
    ],
    candidates: "Women experiencing periods lasting over 7 days, passing large clots, missing cycles, or suffering severe pelvic pain.",
    procedureSteps: [
      "Detailed cycle history and heavy bleeding assessment (PBAC scoring)",
      "Full endocrine blood panel and pelvic ultrasound",
      "Endometrial lining assessment or office hysteroscopy if indicated",
      "Initiation of targeted medical therapy (Mirena IUD, tranexamic acid, or oral hormones)"
    ],
    recovery: "No downtime. Rapid symptom relief within 1 to 2 cycles.",
    faqs: [
      { question: "What is considered heavy menstrual bleeding?", answer: "Needing to change pads every 1–2 hours, passing large blood clots, or periods lasting longer than 7 days." },
      { question: "How does the Mirena IUD help heavy periods?", answer: "Mirena releases a microscopic local progesterone dose that thins the uterine lining, reducing bleeding by up to 90%." }
    ],
    relatedSlugs: ["pcos", "fibroids", "endometriosis-adenomyosis"],
    highlights: ["Irregular Periods", "Heavy Bleeding (Menorrhagia)", "Painful Periods (Dysmenorrhea)"],
    concerns: ["Menstrual Pain", "Heavy Bleeding", "Cycle Irregularity"],
    showBeforeAfter: false
  },
  {
    slug: "ovarian-cysts",
    department: "gynecology",
    name: "Ovarian Cysts Management",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription: "High-resolution ultrasound monitoring, hormonal control, and laparoscopic cystectomy for simple and complex ovarian cysts.",
    heroSubtitle: "Safe diagnosis, monitoring, and minimally invasive removal of painful ovarian cysts.",
    duration: "Consultation / Surgical",
    downtime: "None to 5 days",
    resultsLast: "Permanent removal",
    overview: "Ovarian cysts (fluid-filled sacs on the ovary) can cause sharp pelvic pain, bloating, or menstrual disruption. Dr. Farha Javaid provides specialized ultrasound characterization to distinguish functional cysts from endometriomas or dermoid cysts, offering conservative monitoring or laparoscopic cystectomy.",
    benefits: [
      "Precise ultrasound classification (simple, complex, endometrioma, dermoid)",
      "Relieves dull or sharp pelvic pain, bloating, and intercourse discomfort",
      "Preserves healthy ovarian tissue and egg reserve during laparoscopic removal",
      "Minimally invasive keyhole surgery leaves tiny 5mm hidden scars"
    ],
    candidates: "Women diagnosed with persistent ovarian cysts over 5cm, severe pelvic pain, or suspected cyst rupture.",
    procedureSteps: [
      "Pelvic ultrasound mapping and tumor marker (CA-125) blood check",
      "Decision pathway: Conservative 6-week ultrasound observation vs surgery",
      "If surgical: Laparoscopic keyhole cystectomy preserving surrounding ovary",
      "Histopathology analysis and postoperative fertility protection plan"
    ],
    recovery: "Conservative care has zero downtime. Laparoscopic cystectomy requires 3 to 5 days rest.",
    faqs: [
      { question: "Do all ovarian cysts require surgery?", answer: "No! Most simple functional cysts resolve spontaneously within 6 to 8 weeks and only require ultrasound observation." },
      { question: "Will cyst removal affect my fertility?", answer: "Dr. Farha uses microsurgical techniques specifically designed to preserve healthy ovarian tissue and protect your egg supply." }
    ],
    relatedSlugs: ["pcos", "laparoscopic-surgery", "endometriosis-adenomyosis"],
    highlights: ["Pelvic Ultrasound Diagnosis", "Laparoscopic Cystectomy", "Hormonal Management"],
    concerns: ["Ovarian Cysts", "Pelvic Pain"],
    showBeforeAfter: false
  },
  {
    slug: "fibroids",
    department: "gynecology",
    name: "Uterine Fibroids",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription: "Advanced evaluation and specialized medical, non-surgical, or laparoscopic surgical removal (Myomectomy) for uterine fibroids.",
    heroSubtitle: "Relieve heavy bleeding, pelvic pressure, and preserve fertility with expert fibroid care.",
    duration: "Consultation / Surgical",
    downtime: "None to 10 days",
    resultsLast: "Permanent removal",
    overview: "Uterine fibroids are non-cancerous muscular tumors of the uterus causing severe menorrhagia, pelvic pressure, frequent urination, and fertility obstruction. We offer complete clinical management—from medical shrinkage therapies to fertility-preserving Laparoscopic Myomectomy.",
    benefits: [
      "Stops severe menstrual bleeding, heavy clotting, and persistent anemia",
      "Relieves abdominal pressure, bloating, and bladder/bowel frequency",
      "Preserves the uterus and restores healthy cavity shape for future pregnancy",
      "Laparoscopic keyhole options ensure minimal pain and fast return to work"
    ],
    candidates: "Women suffering from heavy periods, enlarged abdomen, pelvic pressure, or fibroid-related infertility.",
    procedureSteps: [
      "3D Pelvic ultrasound and MRI mapping of fibroid count and location",
      "Formulation of medical therapy (GnRH analogues, SPRMs) or surgical plan",
      "If surgical: Laparoscopic or Hysteroscopic Myomectomy",
      "Multi-layer uterine reconstruction and follow-up cavity imaging"
    ],
    recovery: "Medical care has zero downtime. Laparoscopic Myomectomy recovery takes 7 to 10 days.",
    faqs: [
      { question: "Can fibroids prevent pregnancy?", answer: "Submucosal fibroids inside the uterine cavity can block embryo implantation. Removing them significantly boosts pregnancy success." },
      { question: "Must I have a hysterectomy for fibroids?", answer: "No! Myomectomy removes only the fibroids while keeping your uterus intact for fertility." }
    ],
    relatedSlugs: ["myomectomy", "hysterectomy", "menstrual-hormonal-disorders"],
    highlights: ["Uterine Fibroid Evaluation", "Myomectomy Surgical Removal", "Medical Symptoms Control"],
    concerns: ["Uterine Fibroids", "Heavy Bleeding", "Pelvic Pressure"],
    showBeforeAfter: false
  },
  {
    slug: "cervical-abnormalities",
    department: "gynecology",
    name: "Cervical Abnormalities & Screening",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription: "Comprehensive Pap smear screening, HPV testing, colposcopy evaluation, and treatment for cervicitis and cervical polyps.",
    heroSubtitle: "Protect your cervical health with routine Pap screening, HPV testing, and expert colposcopy care.",
    duration: "15–30 mins",
    downtime: "None",
    resultsLast: "Routine preventive care",
    overview: "Cervical health screening is essential for early detection of pre-cancerous cellular changes and infections. We provide painless Pap Smear sampling, HPV co-testing, outpatient removal of bleeding cervical polyps, and targeted therapy for chronic cervicitis.",
    subTreatments: [
      { title: "Cervicitis Treatment", description: "Targeted antimicrobial and anti-inflammatory therapy for chronic cervical inflammation and discharge." },
      { title: "Cervical Polyps Removal", description: "Painless outpatient excision of benign cervical tissue growths causing post-coital spotting." },
      { title: "Cervical Cancer Screening (Pap Smear)", description: "Routine liquid-based Pap cytology and high-risk HPV DNA co-testing." }
    ],
    benefits: [
      "Early identification and prevention of cervical pre-cancerous dysplasia (CIN)",
      "Painless in-office removal of bleeding cervical polyps in under 15 minutes",
      "Eliminates abnormal yellow discharge and pelvic discomfort from cervicitis",
      "Liquid-based Pap cytology provides 99% diagnostic accuracy"
    ],
    candidates: "All women aged 21 to 65 for routine screening, or those experiencing post-coital bleeding or abnormal discharge.",
    procedureSteps: [
      "Gentle speculum insertion in a comfortable private room",
      "Collection of cervical cell sample using soft brush for Pap/HPV testing",
      "Visual inspection of cervix under illumination; polyp excision if present",
      "Application of soothing antiseptic and prompt lab results reporting"
    ],
    recovery: "Zero downtime. Light spotting for 24 hours if a polyp was excised.",
    faqs: [
      { question: "How often should I get a Pap smear?", answer: "Every 3 years for ages 21–29, or every 5 years with HPV co-testing for ages 30–65." },
      { question: "Is cervical polyp removal painful?", answer: "No, cervical polyps have no nerve endings and can be snipped off painlessly during an office visit." }
    ],
    relatedSlugs: ["colposcopy", "vaginal-pelvic-health", "gsm-menopause"],
    highlights: ["Cervicitis Treatment", "Cervical Polyps Removal", "Cervical Cancer Screening (Pap Smear)"],
    concerns: ["Cervical Health", "Pap Smear", "Post-Coital Bleeding"],
    showBeforeAfter: false
  },
  {
    slug: "endometriosis-adenomyosis",
    department: "gynecology",
    name: "Endometriosis & Adenomyosis Care",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription: "Specialized clinical management for chronic pelvic pain, deep infiltrating endometriosis, and adenomyosis.",
    heroSubtitle: "Overcome debilitating period pain and pelvic discomfort with advanced endometriosis management.",
    duration: "Consultation / Surgical",
    downtime: "None to 7 days",
    resultsLast: "Long-term pain control",
    overview: "Endometriosis (uterine tissue growing outside the uterus) and Adenomyosis (tissue invading the muscular uterine wall) cause severe dysmenorrhea, painful intercourse, and infertility. Dr. Farha Javaid provides multi-disciplinary management, including hormonal suppression and Laparoscopic Excision Surgery.",
    benefits: [
      "Dramatically reduces chronic pelvic pain, deep intercourse pain, and severe period cramps",
      "Restores natural pelvic anatomy and enhances fertility outcomes",
      "Minimally invasive laparoscopic excision of endometriotic implants",
      "Long-term medical suppression plans prevent recurrence"
    ],
    candidates: "Women suffering from severe incapacitating period pain, pain during bowel movements, or unexplained infertility.",
    procedureSteps: [
      "High-resolution transvaginal ultrasound or MRI for deep infiltrating endometriosis mapping",
      "Formulation of hormonal suppression plan (Dienogest, GnRH analogues, Mirena)",
      "If indicated: Diagnostic and operative Laparoscopy with laser excision of implants",
      "Post-operative fertility optimization plan"
    ],
    recovery: "Medical management has no downtime. Laparoscopic excision recovery takes 5 to 7 days.",
    faqs: [
      { question: "What is the difference between endometriosis and adenomyosis?", answer: "Endometriosis occurs outside the uterus on ovaries and pelvic walls. Adenomyosis occurs inside the muscular wall of the uterus itself." },
      { question: "Can laparoscopic surgery help me get pregnant?", answer: "Yes! Removing endometriotic implants and unblocking pelvic adhesions significantly improves natural conception rates." }
    ],
    relatedSlugs: ["laparoscopic-surgery", "ovarian-cysts", "infertility"],
    highlights: ["Chronic Pelvic Pain Relief", "Laparoscopic Excision", "Hormonal Suppression"],
    concerns: ["Endometriosis", "Severe Period Pain", "Adenomyosis"],
    showBeforeAfter: false
  },
  {
    slug: "vaginal-pelvic-health",
    department: "gynecology",
    name: "Vaginal & Pelvic Health Care",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription: "Comprehensive diagnostic and therapeutic solutions for chronic vaginal infections, UTIs, painful intercourse, and urinary leaking.",
    heroSubtitle: "Restore intimate comfort, resolve chronic infections, and overcome pelvic pain.",
    duration: "Consultation based",
    downtime: "None",
    resultsLast: "Long-term resolution",
    overview: "Pelvic and vaginal health issues often overlap and cause immense distress. Our specialized service provides precise microbial testing, pH restoration, pelvic floor muscle relaxation, and non-surgical bladder stabilization to permanently resolve chronic infections, pain, and urinary incontinence.",
    subTreatments: [
      { title: "Recurrent Vaginal Infections", description: "Targeted culture testing and pH restoration for resistant thrush, bacterial vaginosis (BV), or trichomoniasis." },
      { title: "Recurrent Urinary Tract Infections (UTIs)", description: "Urine culture mapping, bladder lining supplements, and low-dose prophylactic protection." },
      { title: "Vaginal Discharge Evaluation", description: "Microscopic evaluation and targeted anti-microbial treatment for abnormal discharge." },
      { title: "Chronic Pelvic Pain", description: "Multidisciplinary investigation into nerve, muscular, and organ-based pelvic pain." },
      { title: "Painful Intercourse (Dyspareunia)", description: "Therapeutic interventions for lubrication, tissue elasticity, or pelvic floor muscle tightness." },
      { title: "Urinary Leakage / Urinary Incontinence", description: "Non-surgical energy therapies (HIFU/Laser) and pelvic floor muscle retraining for stress incontinence." }
    ],
    benefits: [
      "Eliminates chronic burning, itching, and embarrassing recurrent discharge",
      "Breaks the painful cycle of repeated urinary tract infections",
      "Restores pain-free, comfortable physical intimacy",
      "Controls involuntary urinary leaking during coughing, laughing, or exercise"
    ],
    candidates: "Women suffering from recurring intimate infections, burning, intercourse pain, or bladder control issues.",
    procedureSteps: [
      "Comprehensive pelvic exam, vaginal swab cultures, and urine microscopy",
      "Targeted antimicrobial or antifungal regimen formulation",
      "Pelvic floor muscle tone evaluation",
      "Initiation of mucosal laser rejuvenation, PRP, or pelvic physiotherapy if indicated"
    ],
    recovery: "Zero downtime. Immediate relief following targeted therapy initiation.",
    faqs: [
      { question: "Why do my vaginal infections keep returning?", answer: "Recurrent infections often stem from altered vaginal microbiome pH or biofilm formation. We focus on rebuilding natural lactobacillus defense layers." },
      { question: "How is stress urinary incontinence treated without surgery?", answer: "We use non-surgical HIFU or CO2 laser energy to stimulate collagen tightening in the tissue supporting your urethra." }
    ],
    relatedSlugs: ["cervical-abnormalities", "gsm-menopause", "prp-exosomes-vaginal-rejuvenation"],
    highlights: ["Recurrent Vaginal Infections", "Recurrent UTIs", "Vaginal Discharge", "Chronic Pelvic Pain", "Painful Intercourse (Dyspareunia)", "Urinary Incontinence"],
    concerns: ["Vaginal Infections", "Pelvic Pain", "Urinary Leaking"],
    showBeforeAfter: false
  },
  {
    slug: "pelvic-organ-prolapse",
    department: "gynecology",
    name: "Pelvic Organ Prolapse Care",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription: "Conservative pessary fitting and specialized surgical reconstruction for sagging bladder, uterus, or bowel walls.",
    heroSubtitle: "Restore structural support, comfort, and pelvic organ alignment safely.",
    duration: "Consultation / Surgical",
    downtime: "None to 7 days",
    resultsLast: "Permanent structural repair",
    overview: "Pelvic Organ Prolapse occurs when pelvic floor muscles weaken, causing the uterus, bladder (cystocele), or bowel (rectocele) to bulge into the vaginal canal. We provide non-surgical silicone pessary management as well as advanced reconstructive pelvic floor surgery.",
    subTreatments: [
      { title: "Uterovaginal (UV) Prolapse Care", description: "Customized management including pessary support or surgical Sacrocolpopexy / Vaginal Hysterectomy with repair." }
    ],
    benefits: [
      "Eliminates heavy dragging sensation and visible vaginal bulge",
      "Restores normal urinary bladder emptying and bowel movement comfort",
      "Non-surgical custom silicone pessary options for frail or high-risk patients",
      "Reconstructive vaginal surgery repairs weakened pelvic connective tissue permanently"
    ],
    candidates: "Women experiencing pelvic heaviness, tissue bulging from the vagina, or difficulty emptying bladder/bowel.",
    procedureSteps: [
      "Clinical POP-Q staging examination of pelvic floor weakness",
      "Non-Surgical Option: Fitting and maintenance of custom silicone support pessary",
      "Surgical Option: Anterior/Posterior Colporrhaphy or Sacrocolpopexy",
      "Pelvic floor physical therapy and lifestyle advice"
    ],
    recovery: "Pessary fitting has zero downtime. Surgical prolapse repair requires 5 to 7 days rest.",
    faqs: [
      { question: "What causes pelvic organ prolapse?", answer: "Childbirth strain, chronic coughing, heavy lifting, and age-related loss of collagen support after menopause." },
      { question: "Is surgery always necessary?", answer: "No! Mild prolapse responds well to pelvic floor exercise, and moderate prolapse can be comfortably managed with a support pessary." }
    ],
    relatedSlugs: ["vaginal-tightening", "hysterectomy", "postnatal-care"],
    highlights: ["Uterovaginal (UV) Prolapse", "Pessary & Surgical Reconstruction"],
    concerns: ["Pelvic Prolapse", "Vaginal Bulge", "Bladder Sagging"],
    showBeforeAfter: false
  },
  {
    slug: "gsm-menopause",
    department: "gynecology",
    name: "Genitourinary Syndrome of Menopause (GSM)",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription: "Hormonal and non-hormonal laser/PRP therapies to relieve post-menopausal vaginal dryness, burning, and painful intercourse.",
    heroSubtitle: "Rejuvenate intimate tissues, eliminate severe dryness, and restore comfort after menopause.",
    duration: "30 mins",
    downtime: "None",
    resultsLast: "12–18 months",
    overview: "Genitourinary Syndrome of Menopause (GSM) is caused by falling estrogen levels, leading to extreme vaginal dryness, tissue thinning, severe pain during intercourse, and urinary frequency. We offer local estrogen therapy, Hyaluronic Acid fillers, and CO2 Laser / Exosome rejuvenation.",
    benefits: [
      "Restores natural mucosal thickness, elasticity, and tissue hydration",
      "Eliminates severe friction pain, burning, and dryness during intimacy",
      "Reduces post-menopausal urinary urgency and recurring bladder infections",
      "Non-hormonal options available for breast cancer survivors"
    ],
    candidates: "Perimenopausal and postmenopausal women suffering from vaginal dryness, burning, or painful intimacy.",
    procedureSteps: [
      "Evaluation of mucosal atrophy and vaginal pH testing",
      "Selection of personalized therapy (Local Estrogen, Hyaluronic Acid, or Laser/Exosomes)",
      "Execution of non-surgical mucosal rejuvenation session",
      "Follow-up monitoring to ensure long-term tissue comfort"
    ],
    recovery: "Zero downtime. Patients notice hydration gains within 1 to 2 weeks.",
    faqs: [
      { question: "Is local estrogen cream safe?", answer: "Yes, local low-dose estrogen acts almost exclusively on vaginal tissue with negligible systemic absorption." },
      { question: "Are there non-hormonal options for GSM?", answer: "Yes! Fractional CO2 Laser, PRP, and Exosome bio-infusions rebuild mucosal thickness without any hormones." }
    ],
    relatedSlugs: ["prp-exosomes-vaginal-rejuvenation", "vaginal-pelvic-health", "intimate-peel"],
    highlights: ["Vaginal Dryness Relief", "Hormonal & Non-Hormonal Therapies", "Mucosal Rejuvenation"],
    concerns: ["Menopause Dryness", "GSM", "Painful Intercourse"],
    showBeforeAfter: false
  },
  {
    slug: "family-planning-contraception",
    department: "gynecology",
    name: "Family Planning & Contraception",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription: "Comprehensive birth control counseling, IUCD / Mirena insertion, hormonal implants, and permanent sterilization options.",
    heroSubtitle: "Empowered, confidential family planning tailored to your lifestyle and reproductive goals.",
    duration: "20–30 mins",
    downtime: "None",
    resultsLast: "3 to 10 years",
    overview: "Selecting the right contraception requires expert personalized guidance. We offer the full spectrum of modern birth control—from copper IUDs and Mirena hormonal systems to subdermal implants (Implanon), oral contraceptives, emergency contraception, and laparoscopic tubal ligation.",
    benefits: [
      "100% confidential family planning tailored to your exact life plans",
      "Long-Acting Reversible Contraception (IUDs, Implants) lasting 3 to 10 years",
      "Mirena IUD simultaneously treats heavy bleeding while preventing pregnancy",
      "Gentle in-office insertion under local anesthetic gel"
    ],
    candidates: "Women seeking reliable birth control, heavy period control, or long-term family planning.",
    procedureSteps: [
      "Detailed medical consultation to match lifestyle and health profile",
      "Gentle pelvic exam and baseline blood pressure check",
      "In-office insertion of IUD or subdermal arm implant",
      "Instruction on thread checking and follow-up schedule"
    ],
    recovery: "Zero downtime. Mild uterine cramping for 24 hours post-IUD insertion.",
    faqs: [
      { question: "How long does a Copper IUD vs Mirena last?", answer: "Copper IUDs provide hormone-free protection for up to 10 years. Mirena provides hormonal protection and light periods for 5 to 8 years." },
      { question: "Is IUD insertion painful?", answer: "We apply topical numbing gel to the cervix prior to insertion, making the process quick with minimal cramping." }
    ],
    relatedSlugs: ["postnatal-care", "menstrual-hormonal-disorders", "cervical-abnormalities"],
    highlights: ["IUCD / Mirena Placement", "Hormonal Implants & Pills", "Permanent Sterilization Counseling"],
    concerns: ["Contraception", "Birth Control", "Family Planning"],
    showBeforeAfter: false
  },
  {
    slug: "hsg-tube-test",
    department: "gynecology",
    name: "Tube Test (HSG – Hysterosalpingography)",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription: "Diagnostic fluoroscopic X-ray procedure evaluating fallopian tube patency and uterine cavity outline for fertility assessment.",
    heroSubtitle: "Accurate diagnostic imaging to check fallopian tube openness and uterine health.",
    duration: "20 mins",
    downtime: "None",
    resultsLast: "Diagnostic clarity",
    overview: "Hysterosalpingography (HSG) is a essential diagnostic test in fertility evaluation. A safe radio-opaque contrast dye is gently introduced into the uterine cavity under fluoroscopy to verify whether fallopian tubes are open and check for uterine cavity abnormalities.",
    benefits: [
      "Definitive verification of fallopian tube patency (openness)",
      "Detects uterine cavity blockages, polyps, fibroids, or septums",
      "Therapeutic flushing effect occasionally boosts natural conception in following months",
      "Fast outpatient procedure with immediate radiologist findings"
    ],
    candidates: "Women undergoing fertility workups or prior pelvic infection assessment.",
    procedureSteps: [
      "Scheduled right after period finishes (Day 7–10 of cycle)",
      "Gentle speculum placement and insertion of fine cannula",
      "Infusion of safe radiopaque contrast dye while taking X-ray images",
      "Removal of cannula and immediate image review"
    ],
    recovery: "Zero downtime. Mild cramping for 1 to 2 hours; normal routine resumed immediately.",
    faqs: [
      { question: "Is an HSG test painful?", answer: "You may experience mild period-like cramps for a few minutes while the dye flows. Taking an over-the-counter painkiller 30 mins prior ensures comfort." },
      { question: "When is the best time in my cycle to take an HSG?", answer: "Between Days 7 and 10 of your menstrual cycle, after period bleeding stops completely but before ovulation." }
    ],
    relatedSlugs: ["infertility", "laparoscopic-surgery", "pcos"],
    highlights: ["Fallopian Tube Patency Check", "Uterine Cavity Evaluation"],
    concerns: ["Tubal Blockage", "Fertility Test"],
    showBeforeAfter: false
  },
  {
    slug: "colposcopy",
    department: "gynecology",
    name: "Colposcopy",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription: "Magnified microscopic examination of the cervix to evaluate abnormal Pap smear results and guide micro-biopsies.",
    heroSubtitle: "High-precision microscopic cervical examination for precise diagnosis and peace of mind.",
    duration: "20 mins",
    downtime: "None",
    resultsLast: "Diagnostic accuracy",
    overview: "A Colposcopy is performed when a Pap smear returns abnormal cell findings or high-risk HPV. Using a specialized binocular microscope (colposcope), Dr. Farha Javaid inspects the cervix under magnification, applying solution highlights to precisely locate and sample any abnormal cells.",
    benefits: [
      "Provides high-resolution 15x to 30x magnification of cervical tissue",
      "Pinpoints exact areas of pre-cancerous dysplasia (CIN 1, CIN 2, CIN 3)",
      "Allows painless targeted micro-biopsy in the same appointment",
      "Prevents unnecessary surgery by accurately classifying mild changes"
    ],
    candidates: "Women with abnormal Pap smear results, positive high-risk HPV tests, or unexplained cervical bleeding.",
    procedureSteps: [
      "Speculum examination in a comfortable private room",
      "Positioning the colposcope microscope near the speculum opening",
      "Application of dilute acetic acid solution to highlight abnormal cells",
      "Taking tiny pinpoint micro-biopsies if suspicious areas are seen"
    ],
    recovery: "Zero downtime. Mild dark discharge for 2 days if a tiny biopsy was taken.",
    faqs: [
      { question: "Is a colposcopy painful?", answer: "The examination itself is completely painless, feeling just like a Pap smear. A biopsy feels like a quick tiny pinch." },
      { question: "Does abnormal Pap mean cancer?", answer: "No! Over 95% of abnormal Pap smears represent mild pre-cancerous cells or inflammation that are easily treated before ever becoming cancer." }
    ],
    relatedSlugs: ["cervical-abnormalities", "hysteroscopy", "vaginal-pelvic-health"],
    highlights: ["Microscopic Cervical Examination", "Targeted Cervical Biopsy"],
    concerns: ["Abnormal Pap Smear", "HPV Management"],
    showBeforeAfter: false
  },
  {
    slug: "hysteroscopy",
    department: "gynecology",
    name: "Hysteroscopy",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription: "Minimally invasive endoscopic visualization of the uterine cavity to diagnose and remove polyps, fibroids, or scar adhesions.",
    heroSubtitle: "Direct camera inspection and precision treatment of the uterine cavity without external cuts.",
    duration: "30 mins",
    downtime: "1 day",
    resultsLast: "Permanent treatment",
    overview: "Hysteroscopy allows direct visualization of the inside of the uterus using a miniature 3mm camera passed through the natural cervical opening. It is both diagnostic and therapeutic—allowing instant removal of uterine polyps, submucosal fibroids, or septum division without any abdominal incisions.",
    benefits: [
      "Direct HD camera visualization of the entire endometrial lining",
      "Removes polyps and fibroids instantly in a scarless procedure",
      "Evaluates causes of heavy bleeding, recurrent miscarriages, or failed IVF",
      "Fast recovery with zero abdominal surgical cuts"
    ],
    candidates: "Women with abnormal bleeding, suspected uterine polyps, fibroids, or recurrent implantation failure.",
    procedureSteps: [
      "Mild sedation or local cervical anesthesia",
      "Insertion of micro-hysteroscope through cervical canal into uterus",
      "Infusion of clear sterile fluid to expand cavity for clear viewing",
      "Resection of polyps or fibroids using specialized miniature instruments"
    ],
    recovery: "Mild cramping for a few hours. Return to regular activities next day.",
    faqs: [
      { question: "Are there incisions with hysteroscopy?", answer: "No! The instrument enters through the natural vaginal and cervical opening, leaving zero cuts or scars." },
      { question: "How long does recovery take?", answer: "Most patients rest for the remainder of the day and return to full activities the following morning." }
    ],
    relatedSlugs: ["cervical-abnormalities", "fibroids", "laparoscopic-surgery"],
    highlights: ["Direct Uterine Cavity Inspection", "Polyp & Fibroid Resection"],
    concerns: ["Uterine Polyps", "Abnormal Bleeding", "Uterine Cavity"],
    showBeforeAfter: false
  },
  {
    slug: "laparoscopic-surgery",
    department: "gynecology",
    name: "Advanced Laparoscopic Surgery",
    typeTag: "SURGICAL PROCEDURE",
    hasDedicatedPage: true,
    shortDescription: "Minimally invasive keyhole surgery for ovarian cysts, endometriosis, ectopic pregnancy, and pelvic adhesions.",
    heroSubtitle: "Advanced keyhole gynecological surgery ensuring minimal pain, tiny scars, and rapid recovery.",
    duration: "60–120 mins",
    downtime: "5–7 days",
    resultsLast: "Permanent surgical result",
    overview: "Laparoscopic (keyhole) surgery utilizes a high-definition camera and micro-instruments inserted through tiny 5mm abdominal incisions. Dr. Farha Javaid performs advanced laparoscopic treatments for ovarian cystectomy, endometriosis excision, ectopic pregnancy, and pelvic adhesion removal with exceptional precision.",
    benefits: [
      "Tiny 5mm keyhole incisions leave virtually invisible scars",
      "Dramatically less post-operative pain compared to open abdominal surgery",
      "Shorter hospital stay (often discharged same-day or within 24 hours)",
      "Reduced risk of infection and minimal internal pelvic scar adhesions"
    ],
    candidates: "Patients needing surgical management for ovarian cysts, fibroids, severe endometriosis, or pelvic pain.",
    procedureSteps: [
      "General anesthesia administration",
      "Tiny 5mm camera entry at naval and two lower abdominal micro-ports",
      "Precision microsurgical treatment (excision, cystectomy, or adhesion release)",
      "Removal of instruments and cosmetic closure of keyhole entry points"
    ],
    recovery: "Discharged within 24 hours. Most patients return to light work in 5 to 7 days.",
    faqs: [
      { question: "Why is laparoscopy better than open surgery?", answer: "Keyhole surgery causes significantly less muscle damage, minimal pain, tiny hidden scars, and a much faster return to work." },
      { question: "How long will keyhole scars be visible?", answer: "The 5mm entry marks fade into tiny, barely noticeable lines within a few months." }
    ],
    relatedSlugs: ["ovarian-cysts", "myomectomy", "endometriosis-adenomyosis"],
    highlights: ["Keyhole Minimally Invasive Surgery", "Rapid Recovery & Minimal Scarring"],
    concerns: ["Keyhole Surgery", "Pelvic Surgery"],
    showBeforeAfter: false
  },
  {
    slug: "myomectomy",
    department: "gynecology",
    name: "Myomectomy (Fibroid Removal Surgery)",
    typeTag: "SURGICAL PROCEDURE",
    hasDedicatedPage: true,
    shortDescription: "Precision surgical removal of uterine fibroids preserving the uterus and restoring fertility potential.",
    heroSubtitle: "Remove painful uterine fibroids surgically while preserving your uterus and fertility.",
    duration: "90–120 mins",
    downtime: "7–14 days",
    resultsLast: "Permanent removal",
    overview: "Myomectomy is the surgical excision of fibroids while leaving the uterus completely intact. Performed via Laparoscopy or open micro-incision depending on fibroid size and location, Dr. Farha Javaid reconstructs the uterine wall to restore normal cycle bleeding and protect future fertility.",
    benefits: [
      "Preserves the uterus and full pregnancy potential for women desiring children",
      "Completely eliminates heavy menstrual bleeding, severe pain, and pelvic pressure",
      "Reconstructs uterine wall strength with multi-layer anatomical suturing",
      "Laparoscopic keyhole approach available for most fibroid locations"
    ],
    candidates: "Women with symptomatic uterine fibroids who wish to keep their uterus for fertility or personal preference.",
    procedureSteps: [
      "General anesthesia and surgical access (Laparoscopic keyhole or Mini-laparotomy)",
      "Incising uterine tissue layer and dissecting out fibroid capsules",
      "Precise multi-layered closure of uterine muscle defects",
      "Removal of fibroid tissue and cosmetic skin closure"
    ],
    recovery: "Hospital stay 1–2 days. Full return to work in 1 to 2 weeks.",
    faqs: [
      { question: "Can I get pregnant after a Myomectomy?", answer: "Yes! Myomectomy is specifically designed to preserve fertility. We recommend waiting 3 to 6 months post-op before trying to conceive." },
      { question: "Will fibroids come back after surgery?", answer: "The removed fibroids will not grow back, though new fibroids can occasionally form in premenopausal years." }
    ],
    relatedSlugs: ["fibroids", "hysterectomy", "laparoscopic-surgery"],
    highlights: ["Precision Fibroid Removal", "Uterine Preservation for Fertility"],
    concerns: ["Fibroid Removal", "Fertility Preservation"],
    showBeforeAfter: false
  },
  {
    slug: "hysterectomy",
    department: "gynecology",
    name: "Hysterectomy (Uterine Removal Surgery)",
    typeTag: "SURGICAL PROCEDURE",
    hasDedicatedPage: true,
    shortDescription: "Laparoscopic, vaginal, or abdominal surgical removal of the uterus for definitive relief from severe fibroids or prolapse.",
    heroSubtitle: "Definitive surgical relief from severe fibroids, adenomyosis, or prolapse under expert care.",
    duration: "90–150 mins",
    downtime: "2–4 weeks",
    resultsLast: "Permanent solution",
    overview: "A Hysterectomy is the surgical removal of the uterus, providing permanent resolution for severe conditions like large fibroids, extensive adenomyosis, severe prolapse, or refractory menorrhagia. Whenever possible, we perform Total Laparoscopic Hysterectomy (TLH) for minimal pain and quick recovery.",
    benefits: [
      "100% permanent resolution of heavy menstrual bleeding and severe period pain",
      "Definitive cure for large multiple fibroids or extensive adenomyosis",
      "Laparoscopic keyhole techniques ensure minimal scarring and fast recovery",
      "Ovaries can be safely preserved to prevent sudden hormonal menopause"
    ],
    candidates: "Women with severe uterine disease who have completed their family and desire definitive symptom resolution.",
    procedureSteps: [
      "Detailed surgical counseling regarding laparoscopic, vaginal, or open approach",
      "General anesthesia and keyhole or micro-incision execution",
      "Safe disconnection of uterine vessels and removal of uterus",
      "Vaginal cuff closure and cosmetic skin suturing"
    ],
    recovery: "Hospital stay 2 days. Light daily activity in 1 week; full recovery in 2 to 4 weeks.",
    faqs: [
      { question: "Will I enter menopause immediately after a Hysterectomy?", answer: "Not if your ovaries are kept! If your healthy ovaries are preserved during surgery, your hormonal levels remain natural until age-related menopause." },
      { question: "What is the advantage of Laparoscopic Hysterectomy?", answer: "Keyhole hysterectomy involves tiny incisions, vastly less pain, and half the recovery time of traditional open surgery." }
    ],
    relatedSlugs: ["fibroids", "myomectomy", "pelvic-organ-prolapse"],
    highlights: ["Total / Subtotal Uterus Removal", "Laparoscopic & Vaginal Approaches"],
    concerns: ["Uterine Removal", "Definitive Relief"],
    showBeforeAfter: false
  },

  // ==========================================
  // OBSTETRICAL CARE (6 Treatments)
  // ==========================================
  {
    slug: "preconception-counseling",
    department: "obstetrics",
    name: "Preconception Counseling",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription: "Comprehensive pre-pregnancy health optimization, genetic risk screening, and dietary guidance for aspiring parents.",
    heroSubtitle: "Optimize your health and prepare your body for a safe, healthy pregnancy with expert guidance.",
    duration: "45 mins",
    downtime: "None",
    resultsLast: "Pre-pregnancy roadmap",
    overview: "Preconception counseling provides couples with an early medical evaluation to identify and manage potential health risks before pregnancy. From optimizing folic acid and thyroid levels to evaluating genetic risk factors, Dr. Farha Javaid builds a tailored roadmap for a healthy conception.",
    benefits: [
      "Identifies and manages pre-existing medical conditions (thyroid, diabetes, hypertension)",
      "Optimizes maternal nutrition, folic acid, and vitamin stores before conception",
      "Screening for genetic or hereditary conditions in both partners",
      "Provides clear guidance on fertility windows and ovulation tracking"
    ],
    candidates: "Couples planning to conceive, especially those with pre-existing conditions or prior pregnancy complications.",
    procedureSteps: [
      "In-depth medical, surgical, and family history review",
      "Baseline blood panels (CBC, Thyroid, HbA1c, Rubella immunity, TORCH screening)",
      "Pelvic ultrasound to evaluate uterine and ovarian health",
      "Formulation of customized pre-pregnancy supplement and lifestyle plan"
    ],
    recovery: "No downtime. Ongoing supportive consultation prior to conception.",
    faqs: [
      { question: "When should we schedule a preconception appointment?", answer: "Ideal timing is 3 to 6 months before you plan to start trying to conceive." },
      { question: "Why is preconception screening important?", answer: "It allows us to address hidden deficiencies or thyroid imbalances early, significantly lowering early miscarriage risks." }
    ],
    relatedSlugs: ["antenatal-care", "recurrent-miscarriages", "infertility"],
    highlights: ["Pregnancy Planning", "Genetic Risk Assessment", "Pre-Pregnancy Health Optimization"],
    concerns: ["Pregnancy Planning", "Fertility Preparation"],
    showBeforeAfter: false
  },
  {
    slug: "antenatal-care",
    department: "obstetrics",
    name: "Antenatal (Pregnancy) Care",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription: "Complete trimester-by-trimester maternity care including routine check-ups, ultrasound scans, high-risk screening, and fetal monitoring.",
    heroSubtitle: "Compassionate, expert medical care throughout every milestone of your pregnancy journey.",
    duration: "30–45 mins per visit",
    downtime: "None",
    resultsLast: "Full gestational care",
    overview: "Our Antenatal Care program provides structured trimester-by-trimester medical management for expectant mothers. Under the care of Dr. Farha Javaid, every stage is closely monitored—from early viability scans to anomaly ultrasounds, high-risk pregnancy screening, and fetal well-being checks.",
    subTreatments: [
      { title: "Routine Antenatal Check-ups", description: "Regular blood pressure, weight, fundal height, and maternal safety assessments." },
      { title: "High-Risk Pregnancy Management", description: "Specialized protocols for gestational diabetes, preeclampsia, twin pregnancies, or thyroid disorders." },
      { title: "Pregnancy Ultrasound", description: "High-resolution viability, NT scanning, 3D/4D anomaly scans, and Doppler blood flow studies." },
      { title: "Fetal Growth & Well-being Monitoring", description: "Non-Stress Tests (NST), biophysical profiles, and growth velocity tracking." },
      { title: "Pregnancy Complication Screening", description: "Early detection of anemia, gestational hypertension, low placenta, or preterm labor risk." }
    ],
    benefits: [
      "Full spectrum monitoring ensuring early detection and intervention for any complications",
      "Specialized high-risk care for mothers with preeclampsia or gestational diabetes",
      "High-resolution 3D/4D ultrasound imaging to view baby's growth and anatomy",
      "Continuous emotional support and direct contact with certified obstetrical team"
    ],
    candidates: "All pregnant mothers seeking comprehensive, top-tier clinical care from positive pregnancy test to delivery.",
    procedureSteps: [
      "First Trimester: Confirmation scan, baseline labs, NT scan, and nausea control",
      "Second Trimester: Anomaly ultrasound scan, fetal movement tracking, glucose screening",
      "Third Trimester: Fetal growth Doppler scans, NST monitoring, and birth plan preparation",
      "Pre-labor preparation and hospital admission coordination"
    ],
    recovery: "No downtime. Routine scheduled office visits throughout pregnancy.",
    faqs: [
      { question: "How often are antenatal visits scheduled?", answer: "Monthly until 28 weeks, bi-weekly from 28 to 36 weeks, and weekly from 36 weeks until delivery." },
      { question: "Can I manage high-risk pregnancy here?", answer: "Yes, Dr. Farha Javaid specializes in managing high-risk conditions such as gestational diabetes, hypertension, and previous C-sections." }
    ],
    relatedSlugs: ["normal-painless-delivery", "c-section", "postnatal-care"],
    highlights: ["Routine Antenatal Check-ups", "High-Risk Pregnancy Management", "Pregnancy Ultrasound", "Fetal Growth Monitoring", "Pregnancy Complication Screening"],
    concerns: ["Maternal Health", "Fetal Monitoring", "High-Risk Pregnancy"],
    showBeforeAfter: false
  },
  {
    slug: "normal-painless-delivery",
    department: "obstetrics",
    name: "Normal & Painless Vaginal Delivery",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription: "Supportive, expert labor management offering natural birth and epidural analgesia in a modern hospital setting.",
    heroSubtitle: "Welcome your newborn safely with gentle labor coaching and painless epidural options.",
    duration: "Varies by labor",
    downtime: "2–3 weeks recovery",
    resultsLast: "Safe delivery",
    overview: "We support natural vaginal delivery prioritizing mother comfort and fetal safety. For mothers desiring pain relief, our Painless Delivery protocol utilizes low-dose epidural analgesia administered by senior anesthesiologists, eliminating severe labor pain while keeping you alert and present for birth.",
    benefits: [
      "Natural birth process guided by an experienced consultant obstetrician",
      "Epidural analgesia blocks up to 90% of labor pain without dulling sensation to push",
      "Continuous fetal heart monitoring guarantees infant safety throughout labor",
      "Faster maternal recovery compared to surgical C-section"
    ],
    candidates: "Pregnant mothers approaching full term with favorable cephalic presentation and healthy fetal profile.",
    procedureSteps: [
      "Admission to labor suite upon active labor onset",
      "Continuous fetal heart rate (CTG) and contraction monitoring",
      "Placement of epidural analgesia by senior anesthesiologist (optional)",
      "Guided pushing coaching and gentle delivery of baby and placenta"
    ],
    recovery: "Hospital stay of 24–48 hours. Light walking begins immediately; full physical recovery in 2–3 weeks.",
    faqs: [
      { question: "Does epidural harm the baby?", answer: "No, epidural medications act locally in the epidural space and do not affect the newborn." },
      { question: "Can I transition to C-section if labor stalls?", answer: "Yes, our surgical team is present on-site 24/7 to transition safely if medically necessary." }
    ],
    relatedSlugs: ["c-section", "antenatal-care", "postnatal-care"],
    highlights: ["Natural Vaginal Delivery", "Epidural Painless Delivery Option", "Safe Clinical Delivery Environment"],
    concerns: ["Labor & Delivery", "Painless Birth"],
    showBeforeAfter: false
  },
  {
    slug: "c-section",
    department: "obstetrics",
    name: "Caesarean Section (Elective & Emergency)",
    typeTag: "SURGICAL PROCEDURE",
    hasDedicatedPage: true,
    shortDescription: "Precision surgical delivery performed under spinal anesthesia in a sterile operating theatre with cosmetic suture closure.",
    heroSubtitle: "Safe, sterile, and compassionate surgical delivery for mother and baby.",
    duration: "45–60 mins",
    downtime: "4–6 weeks recovery",
    resultsLast: "Safe delivery",
    overview: "A Caesarean Section is a surgical birth conducted when vaginal delivery poses medical risks to mother or baby. Performed under spinal anesthesia by Dr. Farha Javaid, we employ advanced cosmetic subcuticular stitching to ensure minimal post-operative scarring and rapid recovery.",
    benefits: [
      "Safe, controlled delivery for high-risk, breech, or emergency cases",
      "100% pain-free procedure performed under spinal anesthesia",
      "Meticulous multi-layer surgical closure minimizes scar formation",
      "Immediate skin-to-skin bonding with newborn in operating suite"
    ],
    candidates: "Mothers with previous C-sections, breech presentation, placenta previa, twin gestations, or labor distress.",
    procedureSteps: [
      "Pre-operative antibiotic cover and spinal anesthesia placement",
      "Gentle abdominal and uterine incision",
      "Safe extraction of baby, clearing airway, and cord clamping",
      "Uterine repair and cosmetic skin closure with hidden absorbable sutures"
    ],
    recovery: "Hospital stay 2–3 days. Avoid heavy lifting for 6 weeks. Pain is well managed with safe oral medication.",
    faqs: [
      { question: "Can I try for a normal delivery (VBAC) in the future?", answer: "Depending on your uterine scar integrity and reason for C-section, VBAC may be a valid option for future pregnancies." },
      { question: "How long does spinal anesthesia take to wear off?", answer: "Leg movement returns completely within 2 to 4 hours after surgery." }
    ],
    relatedSlugs: ["normal-painless-delivery", "antenatal-care", "postnatal-care"],
    highlights: ["Elective C-Section", "Emergency C-Section Capability", "Cosmetic Suture Closure"],
    concerns: ["Surgical Birth", "High-Risk Delivery"],
    showBeforeAfter: false
  },
  {
    slug: "recurrent-miscarriages",
    department: "obstetrics",
    name: "Recurrent Miscarriage Evaluation & Treatment",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription: "In-depth diagnostic investigation into repeated early pregnancy loss, finding causes and safeguarding future pregnancies.",
    heroSubtitle: "Comprehensive diagnostics and specialized support to protect your future pregnancy.",
    duration: "Diagnostic based",
    downtime: "None",
    resultsLast: "Targeted protection",
    overview:
      "Repeated early pregnancy loss is emotionally painful and requires specialized investigation. We analyze underlying causes—including Antiphospholipid Syndrome (APS), uterine septum/fibroids, luteal phase defects, and thrombophilia—and establish targeted pre-conception medication and early gestational support.",
    benefits: [
      "Identifies root causes (immunological, hormonal, anatomical, genetic)",
      "Proactive early pregnancy support (progesterone, blood thinners, HCG)",
      "Dramatically increases the success rate of subsequent full-term pregnancies",
      "Empathetic, continuous clinical monitoring throughout vulnerable early weeks"
    ],
    candidates: "Women who have experienced two or more consecutive pregnancy losses.",
    procedureSteps: [
      "Detailed review of past pregnancy losses and chronological timeline",
      "Comprehensive thrombophilia, autoimmune, and hormonal blood panel",
      "3D Pelvic ultrasound / Sonohysterography to evaluate uterine cavity",
      "Formulation of early pregnancy medication and weekly ultrasound monitoring schedule"
    ],
    recovery: "No physical downtime. Focused on securing medical protection for next conception.",
    faqs: [
      { question: "Can recurrent miscarriages be successfully treated?", answer: "Yes! Most women with recurrent pregnancy loss go on to have healthy babies once the specific underlying cause is diagnosed and treated." },
      { question: "When should testing begin?", answer: "We recommend a full workup after 2 consecutive losses to prevent further emotional and physical distress." }
    ],
    relatedSlugs: ["preconception-counseling", "infertility", "antenatal-care"],
    highlights: ["Comprehensive Fertility & Loss Workup", "Immune & Thrombophilia Screening", "Targeted Gestational Support"],
    concerns: ["Pregnancy Loss", "Fertility Support"],
    showBeforeAfter: false
  },
  {
    slug: "postnatal-care",
    department: "obstetrics",
    name: "Postnatal (After Pregnancy) Care",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription: "Comprehensive post-delivery health recovery, lactation support, postpartum depression screening, and family planning.",
    heroSubtitle: "Complete recovery, lactation guidance, and emotional wellness support after delivery.",
    duration: "45 mins per session",
    downtime: "None",
    resultsLast: "Full postpartum recovery",
    overview: "The postpartum period ('fourth trimester') is crucial for maternal recovery. Our Postnatal Care program supports mothers through physical wound healing (C-section or episiotomy), lactation counseling, mental health screening for postpartum depression, and personalized family planning guidance.",
    subTreatments: [
      { title: "Mother's Health Check-up", description: "Blood pressure, wound healing, uterine involution, and pelvic floor evaluation." },
      { title: "Breastfeeding & Lactation Counseling", description: "Expert guidance on latching, milk supply, sore nipples, and mastitis prevention." },
      { title: "Postpartum Recovery", description: "Abdominal separation (diastasis recti) assessment and gentle pelvic rehab advice." },
      { title: "Postpartum Depression Screening & Support", description: "Compassionate mental health screening and counseling referral." },
      { title: "Family Planning & Contraception Counseling", description: "Safe post-delivery contraception selection suited for nursing mothers." }
    ],
    benefits: [
      "Ensures optimal physical wound healing and uterine recovery after birth",
      "Professional lactation assistance to ensure effortless, comfortable breastfeeding",
      "Early detection and compassionate support for postpartum baby blues or depression",
      "Safe, effective contraception options tailored specifically for nursing mothers"
    ],
    candidates: "All mothers following delivery (from 1 week to 6 weeks postpartum).",
    procedureSteps: [
      "Clinical exam of surgical scar or perineum and uterine involution check",
      "Lactation assessment and hands-on latching demonstration",
      "Edinburgh Postnatal Depression Scale (EPDS) mental wellness screening",
      "Contraception consultation and ongoing recovery schedule formulation"
    ],
    recovery: "No downtime. Standard visits scheduled at 1 week and 6 weeks post-delivery.",
    faqs: [
      { question: "When should I have my first post-delivery checkup?", answer: "A wound check is recommended at 1 to 2 weeks, followed by a full postnatal exam at 6 weeks." },
      { question: "What contraception is safe while breastfeeding?", answer: "Progesterone-only pills, Mirena IUCD, and copper IUDs are completely safe for nursing mothers." }
    ],
    relatedSlugs: ["antenatal-care", "mommy-makeover", "family-planning-contraception"],
    highlights: ["Mother's Health Check-up", "Breastfeeding & Lactation Counseling", "Postpartum Recovery", "Postpartum Depression Screening & Support", "Family Planning & Contraception Counseling"],
    concerns: ["Postpartum Recovery", "Lactation Support", "Maternal Wellness"],
    showBeforeAfter: false
  },

  // ==========================================
  // AESTHETIC GYNAE CONCERNS (11 Treatments)
    // ==========================================
  // AESTHETIC GYNAE CONCERNS (11 Treatments)
  // ==========================================
  {
    slug: "intimate-peel",
    department: "aesthetic-gynecology",
    name: "Intimate Peel",
    typeTag: "NON-SURGICAL",
    hasDedicatedPage: true,
    shortDescription:
      "Specialized physician-administered intimate chemical peeling protocol for gentle lightening, pigmentation reduction, and delicate skin rejuvenation.",
    heroSubtitle:
      "Restore natural radiance, smooth texture, and even tone to intimate skin with our private chemical peeling protocol.",
    duration: "30 mins",
    downtime: "None (slight mild flaking 2–3 days)",
    resultsLast: "6–12 months",
    overview:
      "Intimate skin can darken over time due to hormonal shifts, hair removal friction, and tight clothing. Our medical Intimate Peel uses gentle, non-irritating botanical acids and mandelic/TCA formulations to exfoliate dead surface cells, lighten hyperpigmentation, and stimulate skin rejuvenation in delicate labial and groin zones.",
    benefits: [
      "Effectively lightens friction-induced dark spots and hyperpigmentation",
      "Evens out skin tone across intimate labial and groin areas",
      "Promotes gentle cellular turnover without harsh irritation or skin tearing",
      "100% confidential physician treatment conducted in a private room",
    ],
    candidates:
      "Women experiencing post-inflammatory hyperpigmentation, dark friction patches, or uneven skin tone in intimate zones.",
    procedureSteps: [
      "Private clinical consultation and skin phototype evaluation",
      "Gentle cleansing and barrier preparation of intimate tissue",
      "Application of targeted, non-irritating botanical & TCA peel formulation",
      "Application of soothing post-peel neutralizing balm and barrier repair cream",
    ],
    recovery:
      "Minimal downtime. Mild flaking may occur after 48 hours. Avoid hot baths, friction, or sexual intercourse for 3 days.",
    faqs: [
      {
        question: "Is an intimate peel safe for sensitive skin?",
        answer:
          "Yes, our intimate peel formulations use gentle mandelic, kojic, and low-dose TCA agents specially buffered for delicate mucosal and labial skin.",
      },
      {
        question: "How many sessions are recommended?",
        answer:
          "A course of 3 to 4 sessions spaced 2 to 3 weeks apart yields optimal brightening and even skin tone.",
      },
    ],
    relatedSlugs: ["prp-exosomes-vaginal-rejuvenation", "labiaplasty", "vaginal-fillers"],
    highlights: ["Brightening", "Pigmentation Reduction", "Uneven Skin Tone", "Intimate Skin Rejuvenation"],
    concerns: ["Pigmentation", "Skin Rejuvenation"],
    showBeforeAfter: false,
  },
  {
    slug: "o-shot",
    department: "aesthetic-gynecology",
    name: "O-Shot (Orgasm Shot)",
    typeTag: "MINIMALLY INVASIVE",
    hasDedicatedPage: true,
    shortDescription:
      "Autologous platelet-rich plasma micro-injection therapy to restore intimate sensation, enhance libido, and improve climax response.",
    heroSubtitle:
      "Awaken intimate sensitivity, enhance lubrication, and treat low libido using your body's natural growth factors.",
    duration: "30–45 mins",
    downtime: "None (abstain from intercourse for 2 days)",
    resultsLast: "12–18 months",
    overview:
      "The O-Shot (Orgasm Shot) is a patented bio-regenerative therapy that utilizes isolated growth factors from your own blood. Injected into key vascular and nerve centers of the clitoris and upper vaginal wall, PRP stimulates angiogenesis, nerve regeneration, and collagen synthesis to heighten physical response.",
    benefits: [
      "Restores vascularization and neural sensitivity to clitoral and vaginal tissue",
      "Combats low libido and difficulties achieving orgasm naturally",
      "Improves natural vaginal lubrication and reduces intimacy discomfort",
      "Safe, autologous procedure utilizing your own blood platelets without synthetic chemicals",
    ],
    candidates:
      "Women experiencing reduced sexual sensation, low libido, difficulty climaxing, or age/childbirth-related nerve dulness.",
    procedureSteps: [
      "Drawing a small blood sample from your arm in a private room",
      "Centrifuging blood to isolate concentrated autologous Platelet-Rich Plasma (PRP)",
      "Applying high-potency topical numbing anesthetic for total comfort",
      "Precise, painless micro-injection into specified sensitivity nerve pathways",
    ],
    recovery:
      "Zero downtime. Patients return to daily routines immediately. Avoid sexual activity or hot tubs for 48 hours.",
    faqs: [
      {
        question: "When will I notice results from the O-Shot?",
        answer:
          "Initial tissue hydration and sensitivity gains begin within 2 weeks, with peak neural responsiveness building at 6 to 8 weeks.",
      },
      {
        question: "Is the procedure painful?",
        answer:
          "No, a powerful medical numbing cream is applied beforehand so the injection passes with minimal to no sensation.",
      },
    ],
    relatedSlugs: ["prp-exosomes-vaginal-rejuvenation", "botox-for-vaginismus", "vaginal-tightening"],
    highlights: ["Loss of Intimate Sensation", "Low Libido", "Difficulty Achieving Orgasm"],
    concerns: ["Loss of Sensation", "Sexual Wellness"],
    showBeforeAfter: false,
  },
  {
    slug: "prp-exosomes-vaginal-rejuvenation",
    department: "aesthetic-gynecology",
    name: "PRP / Exosomes for Vaginal Rejuvenation",
    typeTag: "REGENERATIVE MEDICAL",
    hasDedicatedPage: true,
    shortDescription:
      "Advanced bio-regenerative therapy combining autologous PRP and stem cell Exosomes to repair vaginal mucosa, treat dryness, incontinence, and GSM.",
    heroSubtitle:
      "Rebuild mucosal tissue, relieve dryness, and restore pelvic health with cutting-edge Exosome and PRP growth factors.",
    duration: "45 mins",
    downtime: "None",
    resultsLast: "12–24 months",
    overview:
      "Combining autologous Platelet-Rich Plasma (PRP) with biotech stem-cell Exosomes offers an unparalleled regenerative solution for vaginal atrophy, laxity, and tissue degradation. Billions of exosomes and growth factors stimulate mucosal tissue thickening, neural repair, and extracellular collagen rebuilding.",
    subTreatments: [
      {
        title: "Autologous PRP Therapy",
        description: "Concentrated blood growth factors stimulating vascularization and mucosal cell renewal.",
      },
      {
        title: "Biotech Exosome Therapy",
        description: "Pure nanovesicle mRNA and peptide signals accelerating deep tissue repair and collagen stimulation.",
      },
    ],
    benefits: [
      "Treats Genitourinary Syndrome of Menopause (GSM) and persistent vaginal atrophy",
      "Relieves painful intercourse, chronic burning, and recurrent infections by restoring pH and mucosal thickness",
      "Reduces mild stress urinary incontinence (leaking during coughing or laughing)",
      "Restores elasticity, firmness, and natural lubrication post-delivery or menopause",
    ],
    candidates:
      "Women suffering from menopause dryness (GSM), postpartum tissue breakdown, mild urinary leaking, or recurrent vaginal infections.",
    procedureSteps: [
      "Comprehensive pelvic health assessment by Dr. Farha Javaid",
      "Blood collection for PRP centrifuge and preparation of biotech Exosome serum",
      "Topical numbing application to vaginal canal and vestibule",
      "Targeted bio-infusion into sub-mucosal tissue layers for cellular regeneration",
    ],
    recovery:
      "Zero downtime. Mild warmth or swelling subsides within 24 hours.",
    faqs: [
      {
        question: "What is GSM and how does this treatment help?",
        answer:
          "Genitourinary Syndrome of Menopause involves thinning and drying of vaginal tissues due to estrogen loss. Exosomes and PRP restore tissue thickness, blood flow, and elasticity naturally.",
      },
      {
        question: "Does this help with urinary leaking?",
        answer:
          "Yes, by strengthening the anterior vaginal wall underneath the urethra, mild stress incontinence is significantly improved.",
      },
    ],
    relatedSlugs: ["o-shot", "vaginal-tightening", "botox-for-vaginismus"],
    highlights: [
      "Vaginal Dryness",
      "Loss of Sensation",
      "Painful Intercourse",
      "Recurrent Vaginal Infections",
      "Urinary Incontinence",
      "Vaginal Laxity",
      "Postpartum Rejuvenation",
      "Genitourinary Syndrome of Menopause (GSM)",
    ],
    concerns: ["Vaginal Dryness", "Incontinence", "Vaginal Laxity", "GSM"],
    showBeforeAfter: false,
  },
  {
    slug: "botox-for-vaginismus",
    department: "aesthetic-gynecology",
    name: "Botox for Vaginismus",
    typeTag: "MINIMALLY INVASIVE",
    hasDedicatedPage: true,
    shortDescription:
      "Specialized physician-delivered botulinum toxin micro-injections to relax involuntary pelvic floor muscle spasms and eliminate painful intercourse.",
    heroSubtitle:
      "Overcome involuntary pelvic spasms and achieve pain-free intimacy with targeted Botox muscle relaxant therapy.",
    duration: "30 mins",
    downtime: "None",
    resultsLast: "6–9 months",
    overview:
      "Vaginismus causes painful, involuntary muscle spasms of the levator ani and pelvic floor, making penetration or gynecological exams impossible or painful. Injecting medical Botox relaxes hyperactive muscles, breaking the pain-spasm cycle and allowing patients to undergo successful dilator therapy.",
    benefits: [
      "Relaxes involuntary pelvic floor muscle spasms instantly",
      "Eliminates severe pain during intercourse or gynecological exams",
      "Allows patients to successfully progress with dilator training and physical therapy",
      "Provides relief that lasts 6 to 9 months, during which brain-body pain fear cycles are retrained",
    ],
    candidates:
      "Women diagnosed with primary or secondary vaginismus experiencing painful or impossible penetration.",
    procedureSteps: [
      "Confidential discussion and precise pelvic floor muscle spasm mapping",
      "Application of high-potency topical numbing gel or mild sedation if requested",
      "Targeted micro-injection of Botulinum Toxin into hypertonic levator ani muscles",
      "Post-care guidance and structured dilator progression plan",
    ],
    recovery:
      "No downtime. Muscle relaxation begins within 3 to 7 days.",
    faqs: [
      {
        question: "Will Botox permanently cure vaginismus?",
        answer:
          "Botox relaxes the muscles for 6 to 9 months. During this pain-free window, dilator therapy trains the brain and body to accept intimacy without fear, often curing it permanently.",
      },
      {
        question: "Is the injection painful?",
        answer:
          "We apply strong anesthetic cream beforehand, and the procedure is quick with minimal discomfort.",
      },
    ],
    relatedSlugs: ["prp-exosomes-vaginal-rejuvenation", "vaginal-tightening", "o-shot"],
    highlights: ["Vaginismus", "Painful Intercourse"],
    concerns: ["Painful Intercourse", "Vaginismus"],
    showBeforeAfter: false,
  },
  {
    slug: "vaginal-fillers",
    department: "aesthetic-gynecology",
    name: "Vaginal & Labial Fillers",
    typeTag: "MINIMALLY INVASIVE",
    hasDedicatedPage: true,
    shortDescription:
      "Hyaluronic acid dermal filler injections to restore labial volume loss, plump outer tissues, and alleviate vaginal dryness.",
    heroSubtitle:
      "Restore youthful labial volume, symmetry, and tissue hydration with biocompatible Hyaluronic Acid fillers.",
    duration: "30–45 mins",
    downtime: "1–2 days",
    resultsLast: "12–18 months",
    overview:
      "Age, childbirth, and weight loss can cause deflation and atrophy of the labia majora. Intimate dermal fillers use high-density, cross-linked Hyaluronic Acid to restore plumpness, protect inner labia minora structures, and provide deep hydration to surrounding tissue.",
    benefits: [
      "Restores lost youthful volume and plumpness to deflated labia majora",
      "Hydrates dry intimate tissues via deep hyaluronic acid water retention",
      "Protects delicate inner structures from friction and chafing",
      "Quick, non-surgical outpatient treatment with immediate visual improvement",
    ],
    candidates:
      "Women noticing age or weight-loss related volume loss, sagging, or dryness in the labia majora.",
    procedureSteps: [
      "Private consultation and volumetric marking of labia majora",
      "Application of topical local numbing block",
      "Gentle blunt-cannula injection of cross-linked Hyaluronic Acid filler",
      "Soft molding to ensure smooth, natural contours",
    ],
    recovery:
      "Mild swelling or tenderness for 24-48 hours. Avoid strenuous exercise or intercourse for 5 days.",
    faqs: [
      {
        question: "Are intimate fillers safe?",
        answer:
          "Yes, we exclusively use premium, bio-identical Hyaluronic Acid fillers that naturally integrate into labial tissue and dissolve safely over time.",
      },
      {
        question: "How long do labial fillers last?",
        answer:
          "Results typically last 12 to 18 months due to low mobility in the labia majora region.",
      },
    ],
    relatedSlugs: ["labiaplasty", "labial-thread-lift", "intimate-peel"],
    highlights: ["Labial Volume Restoration", "Vaginal Dryness"],
    concerns: ["Volume Loss", "Labial Aesthetics"],
    showBeforeAfter: false,
  },
  {
    slug: "labial-thread-lift",
    department: "aesthetic-gynecology",
    name: "Labial Thread Lift",
    typeTag: "MINIMALLY INVASIVE",
    hasDedicatedPage: true,
    shortDescription:
      "Absorbable PDO/PLLA thread placement to non-surgically lift sagging labia, tighten outer tissue, and stimulate collagen.",
    heroSubtitle:
      "Non-surgically elevate and tighten loose labial tissue using bio-absorbable collagen-stimulating threads.",
    duration: "45 mins",
    downtime: "2–3 days",
    resultsLast: "12–18 months",
    overview:
      "For women seeking to elevate sagging labia majora skin without surgery, a Labial Thread Lift offers a non-surgical suspension solution. Bio-compatible PDO/PLLA cogged threads are inserted subcutaneously to mechanically lift lax skin while stimulating neocollagenesis over 6 months.",
    benefits: [
      "Mechanically lifts sagging labial majora skin without surgical scalpel cuts",
      "Stimulates long-term collagen and elastin synthesis along thread vectors",
      "Refines outer intimate contours and restores firm structural support",
      "Absorbable PDO/PLLA threads dissolve naturally over 6 months leaving new collagen",
    ],
    candidates:
      "Women experiencing mild-to-moderate labial skin laxity or sagging who prefer a non-surgical alternative to surgery.",
    procedureSteps: [
      "Private marking of tension vectors on labia majora",
      "Infiltration of local anesthetic for painless thread entry",
      "Insertion of fine absorbable PDO cogged threads using blunt micro-cannula",
      "Trimming thread ends flush with skin and applying protective antibiotic gel",
    ],
    recovery:
      "Mild bruising or tightness for 3 to 5 days. Avoid sexual activity and heavy exercise for 2 weeks.",
    faqs: [
      {
        question: "Can a thread lift replace labiaplasty?",
        answer:
          "For outer labia majora sagging, threads offer an excellent non-surgical lift. Labiaplasty surgery is used when trimming excess inner labia minora tissue is required.",
      },
      {
        question: "Are the threads visible?",
        answer:
          "No, threads are placed deep beneath the dermal layer and are completely invisible.",
      },
    ],
    relatedSlugs: ["vaginal-fillers", "labiaplasty", "vaginal-tightening"],
    highlights: ["Non-Surgical Labial Lifting", "Tissue Tightening", "Collagen Stimulation"],
    concerns: ["Labial Laxity", "Tissue Sagging"],
    showBeforeAfter: false,
  },
  {
    slug: "vaginal-tightening",
    department: "aesthetic-gynecology",
    name: "Vaginal Tightening (Surgical & Non-Surgical)",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription:
      "Comprehensive surgical (Vaginoplasty) and non-surgical (HIFU, CO2 Laser, PRP, Exosomes) solutions to restore pelvic tone and intimacy comfort.",
    heroSubtitle:
      "Restore vaginal canal elasticity, treat urinary leaking, and rebuild collagen with personalized surgical or laser protocols.",
    duration: "30–90 mins",
    downtime: "None (Non-Surgical) to 7 days (Surgical)",
    resultsLast: "18 months to Permanent",
    overview:
      "Vaginal laxity post-childbirth or menopause can cause reduced sensation, urinary leaking, and tissue dryness. At DFJ Clinics, Dr. Farha Javaid provides both surgical (Vaginoplasty & Vaginal Threads) and non-surgical energy therapies (HIFU Rejuvenation, CO2 Fractional Laser, PRP & Exosomes) tailored to your degree of tissue laxity.",
    subTreatments: [
      {
        title: "Surgical Vaginoplasty",
        description: "Permanent surgical repair and tightening of stretched pelvic floor muscles and vaginal lining.",
      },
      {
        title: "Surgical Vaginal Threads",
        description: "Internal thread vector placement for muscular canal contraction.",
      },
      {
        title: "Non-Surgical HIFU Rejuvenation",
        description: "Deep High-Intensity Focused Ultrasound stimulating SMAS layer collagen tightening.",
      },
      {
        title: "Non-Surgical CO2 Fractional Laser",
        description: "Fractional thermal micro-ablation renewing mucosal wall thickness and elasticity.",
      },
      {
        title: "PRP & Exosome Regeneration",
        description: "Autologous growth factor and stem-cell nanovesicle infusion for deep cellular hydration and tissue repair.",
      },
    ],
    benefits: [
      "Comprehensive surgical and non-surgical options tailored to your degree of laxity",
      "Treats mild stress urinary incontinence, vaginal dryness, and GSM symptoms",
      "Enhances friction, muscular grip, and physical sensation during intimacy",
      "Restores pelvic floor structural integrity post-childbirth or menopause",
    ],
    candidates:
      "Women post-delivery or experiencing vaginal laxity, involuntary leaking, or dry mucosal walls.",
    procedureSteps: [
      "Detailed clinical pelvic floor evaluation by Dr. Farha Javaid",
      "Selection of optimal protocol (Laser, HIFU, Exosomes, or Surgical Vaginoplasty)",
      "Procedure execution under appropriate anesthesia or topical numbing",
      "Post-care guidance and follow-up assessment",
    ],
    recovery:
      "Non-surgical energy options have zero downtime. Surgical vaginoplasty requires 7 days rest and 6 weeks abstain from intercourse.",
    faqs: [
      {
        question: "Should I choose surgical or non-surgical vaginal tightening?",
        answer:
          "Non-surgical (HIFU/Laser/PRP) is ideal for mild-to-moderate laxity and dryness. Surgical Vaginoplasty is best for severe muscle separation post-childbirth.",
      },
      {
        question: "Does it help with bladder leaking?",
        answer:
          "Yes! Both HIFU/Laser energy and Vaginoplasty strengthen the anterior vaginal wall supporting the bladder neck.",
      },
    ],
    relatedSlugs: ["vaginoplasty", "prp-exosomes-vaginal-rejuvenation", "labiaplasty"],
    highlights: [
      "Vaginal Tightening",
      "Mild Stress Urinary Incontinence",
      "Collagen Stimulation",
      "Vaginal Dryness",
      "GSM Relief",
      "Painful Intercourse",
      "Intimate Rejuvenation",
      "Tissue Repair",
    ],
    concerns: ["Vaginal Laxity", "Incontinence", "Collagen Restoration"],
    showBeforeAfter: false,
  },
  {
    slug: "hymenoplasty",
    department: "aesthetic-gynecology",
    name: "Hymenoplasty (Hymen Reconstruction)",
    typeTag: "SURGICAL PROCEDURE",
    hasDedicatedPage: true,
    shortDescription:
      "Precise surgical reconstruction of the hymeneal ring conducted in a private, 100% confidential clinical setting.",
    heroSubtitle:
      "Surgically reconstruct the hymen with complete medical privacy, dignity, and clinical excellence.",
    duration: "45 mins",
    downtime: "2–3 days",
    resultsLast: "Permanent (until next tear)",
    overview:
      "Hymenoplasty is a precise surgical procedure to reconstruct the hymeneal ring. Performed by certified gynecologist Dr. Farha Javaid in a private clinic setting, the procedure reconnects remaining hymeneal tissue layers under 100% strict medical confidentiality.",
    benefits: [
      "Surgically reconnects torn hymeneal tissue layers with fine dissolvable sutures",
      "100% strict doctor-patient confidentiality guaranteed at every step",
      "Quick healing process with minimal post-operative discomfort",
      "Safe outpatient procedure performed under sterile local anesthesia",
    ],
    candidates:
      "Women seeking hymen reconstruction for cultural, personal, or restorative reasons.",
    procedureSteps: [
      "Confidential private consultation and surgical mapping",
      "Administration of local anesthesia block for complete pain control",
      "Delicate surgical repair and re-alignment of hymeneal membrane edges",
      "Suturing using ultra-fine, self-dissolving micro-stitches",
    ],
    recovery:
      "Mild soreness for 48 hours. Most patients return to light activities in 2 days. Avoid heavy exertion for 4 weeks.",
    faqs: [
      {
        question: "Is the consultation completely private?",
        answer:
          "Yes, all patient records and consultations are strictly confidential under medical law.",
      },
      {
        question: "Do stitches need to be removed?",
        answer:
          "No, we use invisible dissolvable stitches that vanish naturally in 2 to 3 weeks.",
      },
    ],
    relatedSlugs: ["labiaplasty", "vaginoplasty", "intimate-peel"],
    highlights: ["Hymen Reconstruction", "100% Confidentiality"],
    concerns: ["Restorative Surgery", "Confidential Care"],
    showBeforeAfter: false,
  },
  {
    slug: "labiaplasty",
    department: "aesthetic-gynecology",
    name: "Labiaplasty",
    typeTag: "SURGICAL PROCEDURE",
    hasDedicatedPage: true,
    shortDescription:
      "Surgical reduction and contouring of enlarged or asymmetrical labia minora to relieve friction and restore comfort.",
    heroSubtitle:
      "Relieve physical chafing, correct asymmetry, and reshape labia minora with precise surgical artistry.",
    duration: "60 mins",
    downtime: "5–7 days",
    resultsLast: "Permanent",
    overview:
      "Enlarged or asymmetrical labia minora can cause physical chafing, pain during exercise or intimacy, and aesthetic self-consciousness. Labiaplasty surgically trims excess tissue and reshapes the margins under local anesthesia for a clean, symmetrical contour.",
    benefits: [
      "Eliminates painful chafing, pinching, and irritation from tight clothing or exercise",
      "Corrects labial asymmetry and reduces oversized inner labia minora",
      "Enhances comfort and confidence during physical activities and intimacy",
      "Performed under local anesthesia with delicate dissolvable micro-sutures",
    ],
    candidates:
      "Women experiencing chafing, pinching, asymmetry, or aesthetic concerns from enlarged labia minora.",
    procedureSteps: [
      "Pre-operative marking and symmetrical contour design with Dr. Farha",
      "Administration of local numbing block for total pain control",
      "Precision surgical trimming using edge-wedge or trim technique",
      "Closure using fine dissolvable sutures to minimize scar visibility",
    ],
    recovery:
      "Mild swelling for 3-5 days. Return to desk work in 5 days. Avoid sports or sexual activity for 6 weeks.",
    faqs: [
      {
        question: "Will there be visible scars?",
        answer:
          "Incision lines are hidden within natural tissue folds and stitched with ultra-fine dissolvable thread, leaving no visible scars once healed.",
      },
      {
        question: "Does labiaplasty affect nerve sensitivity?",
        answer:
          "No, the procedure targets excess skin margins only, preserving all sensory nerve pathways.",
      },
    ],
    relatedSlugs: ["hoodoplasty", "vaginoplasty", "hymenoplasty"],
    highlights: ["Enlarged Labia", "Labial Asymmetry", "Discomfort During Exercise or Intercourse"],
    concerns: ["Labial Asymmetry", "Physical Discomfort"],
    showBeforeAfter: false,
  },
  {
    slug: "hoodoplasty",
    department: "aesthetic-gynecology",
    name: "Hoodoplasty (Clitoral Hood Reduction)",
    typeTag: "SURGICAL PROCEDURE",
    hasDedicatedPage: true,
    shortDescription:
      "Surgical reduction of excess clitoral prepuce tissue to enhance aesthetic balance and increase intimate sensitivity.",
    heroSubtitle:
      "Refine clitoral hood proportions, eliminate redundant tissue folds, and improve intimate response.",
    duration: "45–60 mins",
    downtime: "5–7 days",
    resultsLast: "Permanent",
    overview:
      "Excess tissue folds covering the clitoral hood can create aesthetic bulk and obstruct physical stimulation. Hoodoplasty is a surgical reduction procedure that removes redundant prepuce skin folds while preserving delicate nerve pathways, achieving aesthetic symmetry and enhanced stimulation.",
    benefits: [
      "Reduces excess skin folds covering the clitoris for balanced aesthetics",
      "Improves direct clitoral stimulation and intimate sensitivity",
      "Harmonizes perfectly with Labiaplasty for a clean, unified contour",
      "Performed safely under local anesthesia with dissolvable micro-sutures",
    ],
    candidates:
      "Women with redundant clitoral hood tissue causing aesthetic imbalance or dulled physical sensation.",
    procedureSteps: [
      "Detailed anatomical evaluation and surgical marking",
      "Administration of local anesthesia for complete pain-free comfort",
      "Excision of bilateral redundant prepuce skin folds while preserving clitoral nerves",
      "Meticulous suturing using self-absorbing micro-thread",
    ],
    recovery:
      "Swelling subsides within 5 to 7 days. Avoid tight jeans, cycling, or intercourse for 6 weeks.",
    faqs: [
      {
        question: "Is Hoodoplasty performed together with Labiaplasty?",
        answer:
          "Yes, combining Hoodoplasty with Labiaplasty is very common to ensure smooth, balanced aesthetic proportions across the entire vulval area.",
      },
      {
        question: "Is there any risk of nerve damage?",
        answer:
          "Dr. Farha uses specialized techniques working exclusively on superficial skin folds, keeping clitoral nerves completely safe.",
      },
    ],
    relatedSlugs: ["labiaplasty", "vaginoplasty", "o-shot"],
    highlights: ["Excess Clitoral Hood Reduction", "Cosmetic Refinement"],
    concerns: ["Redundant Tissue", "Sensitivity Enhancement"],
    showBeforeAfter: false,
  },
  {
    slug: "mommy-makeover",
    department: "aesthetic-gynecology",
    name: "Mommy Makeover (Postpartum Rejuvenation)",
    typeTag: "SPECIALIST CARE",
    hasDedicatedPage: true,
    shortDescription:
      "Customized postpartum aesthetic protocol combining body contouring, vaginal tightening, and surgical scar revisions (episiotomy, perineal, C-section).",
    heroSubtitle:
      "Restore pre-pregnancy body contours, vaginal tone, and smooth surgical scars with a tailored postpartum treatment plan.",
    duration: "Varies by procedure",
    downtime: "3–7 days",
    resultsLast: "Long-lasting / Permanent",
    overview:
      "Pregnancy and childbirth place immense strain on a woman's body, leaving loose abdominal skin, pelvic floor laxity, and thickened delivery scars. Our customized Postpartum Aesthetic Program combines non-invasive body contouring, vaginal tightening, and surgical scar revisions for episiotomy, perineal, and C-section scars.",
    subTreatments: [
      {
        title: "Postpartum Body Contouring",
        description: "Non-invasive fat dissolving, RF skin tightening, and EMSculpt muscle tone restoration.",
      },
      {
        title: "Vaginal Rejuvenation",
        description: "HIFU, CO2 Laser, or Vaginoplasty to restore pelvic floor strength and intimacy tone.",
      },
      {
        title: "Episiotomy & Perineal Scar Revision",
        description: "Surgical or laser smoothing of painful, thickened birth tears and episiotomy scars.",
      },
      {
        title: "C-Section Scar Correction",
        description: "Subcision, laser resurfacing, and microneedling to flatten raised, dark C-section scars.",
      },
      {
        title: "Customized Postpartum Aesthetic Program",
        description: "Fully tailored physician plan addressing your unique aesthetic and physical goals.",
      },
    ],
    benefits: [
      "Comprehensive restoration of postpartum physical comfort, body confidence, and skin elasticity",
      "Corrects painful, raised, or dark episiotomy, perineal, and C-section delivery scars",
      "Tightens stretched abdominal and pelvic floor muscles weakened during pregnancy",
      "100% customized plan created specifically for your recovery timeline post-nursing",
    ],
    candidates:
      "Mothers looking to recover their pre-pregnancy body, repair birth scar tissue, and restore vaginal tone.",
    procedureSteps: [
      "In-depth postpartum health consultation with Dr. Farha Javaid",
      "Formulation of a customized multi-modality treatment schedule",
      "Execution of non-surgical or surgical components in phased, comfortable sessions",
      "Comprehensive follow-up care and scar repair monitoring",
    ],
    recovery:
      "Varies based on customized plan. Non-surgical options require zero downtime; surgical scar revisions require 3 to 5 days rest.",
    faqs: [
      {
        question: "How soon after childbirth can I get a Mommy Makeover?",
        answer:
          "We recommend waiting at least 6 months post-delivery (and post-breastfeeding completion) to allow natural tissue involution before starting procedures.",
      },
      {
        question: "Can birth scars really be corrected?",
        answer:
          "Yes! Thickened episiotomy, perineal, or C-section scars respond remarkably well to a combination of subcision, RF microneedling, and laser resurfacing.",
      },
    ],
    relatedSlugs: ["vaginal-tightening", "prp-exosomes-vaginal-rejuvenation", "labiaplasty"],
    highlights: [
      "Postpartum Body Contouring",
      "Vaginal Rejuvenation",
      "Episiotomy Scar Revision",
      "Perineal Scar Correction",
      "C-Section Scar Correction",
      "Customized Postpartum Aesthetic Procedure",
    ],
    concerns: ["Postpartum Recovery", "Scar Revision", "Body Contouring"],
    showBeforeAfter: false,
  },

  // ==========================================
  // DERMATOLOGY TREATMENTS (21 Treatments)
  // ==========================================
  {
    slug: "acne-vulgaris",
    department: "dermatology",
    name: "Acne Vulgaris",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Personalized treatment plans for mild to severe acne, combining topical and oral therapy to clear breakouts and prevent scarring.",
    heroSubtitle: "Clear breakouts and prevent scarring with personalized, medical-grade acne treatment plans.",
    duration: "Ongoing (4\u20138 wk plan)",
    downtime: "None",
    resultsLast: "Long-term clearing",
    overview: "Acne Vulgaris is a highly common skin condition that occurs when hair follicles become plugged with oil and dead skin cells. We provide personalized, evidence-based treatment plans that target the root causes of acne, from hormonal imbalances to bacterial overgrowth, ensuring clear, healthy skin.",
    benefits: [
      "Clears active acne breakouts and inflammation",
      "Prevents the formation of new acne scars",
      "Reduces excess oil production and unclogs pores",
      "Customized plans combining topical and systemic therapies"
    ],
    candidates: "Individuals suffering from persistent whiteheads, blackheads, or painful cystic acne.",
    procedureSteps: [
      "Consultation & Diagnosis: Detailed skin assessment and medical history review",
      "Assessment/Testing: Identifying potential hormonal or lifestyle triggers",
      "Treatment/Procedure: Prescribing targeted topical, oral, or clinical treatments",
      "Follow-up & Monitoring: Regular check-ins to adjust treatment for optimal results"
    ],
    recovery: "No downtime. Some treatments may cause initial dryness or mild peeling.",
    faqs: [
      {
        question: "How long does it take to see results from acne treatment?",
        answer: "While some improvement can be seen in a few weeks, it typically takes 4 to 8 weeks of consistent treatment to see significant clearing."
      },
      {
        question: "Will my acne come back after treatment?",
        answer: "With a proper maintenance plan and skin care routine, we can keep acne under control and prevent future flare-ups long-term."
      }
    ],
    relatedSlugs: [
      "acne-scars",
      "rosacea",
      "hyperpigmentation"
    ],
    showBeforeAfter: true
  },
  {
    slug: "acne-scars",
    department: "dermatology",
    name: "Acne Scars",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Skin resurfacing and microneedling protocols to smooth and rebuild skin texture after acne damage.",
    heroSubtitle: "Smooth and rebuild your skin texture with advanced scar revision and resurfacing protocols.",
    duration: "30\u201345 mins/session",
    downtime: "3\u20135 days",
    resultsLast: "Permanent improvement",
    overview: "Acne scars are the stubborn reminders of past breakouts. We utilize a combination of advanced resurfacing techniques, including clinical microneedling and targeted peels, to stimulate collagen production and significantly smooth out indented or discolored scars.",
    benefits: [
      "Dramatically improves the texture of pitted or rolling scars",
      "Fades post-inflammatory hyperpigmentation and redness",
      "Stimulates deep collagen remodeling for firmer skin",
      "Customized approaches for different scar types"
    ],
    candidates: "Patients whose active acne has cleared but are left with textural irregularities or dark spots.",
    procedureSteps: [
      "Consultation & Diagnosis: In-depth analysis of scar types and skin resilience",
      "Assessment/Testing: Determining the best combination of resurfacing techniques",
      "Treatment/Procedure: Execution of microneedling, peeling, or laser sessions",
      "Follow-up & Monitoring: Monitoring healing and planning subsequent sessions"
    ],
    recovery: "Expect 3-5 days of mild redness and flaking. Strict sun protection is essential during healing.",
    faqs: [
      {
        question: "Are acne scars completely curable?",
        answer: "While we cannot always guarantee 100% removal, our advanced protocols can improve scar appearance by 70-90%, making them barely noticeable."
      },
      {
        question: "Does scar treatment hurt?",
        answer: "We use clinical-grade numbing creams before procedures like microneedling to ensure you are entirely comfortable."
      }
    ],
    relatedSlugs: [
      "acne-vulgaris",
      "hyperpigmentation",
      "melasma"
    ],
    showBeforeAfter: true
  },
  {
    slug: "rosacea",
    department: "dermatology",
    name: "Rosacea",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Calming, redness-focused treatment plans to control flare-ups and protect sensitive, reactive skin.",
    heroSubtitle: "Control flare-ups and reduce facial redness with calming, targeted rosacea therapies.",
    duration: "Ongoing management",
    downtime: "None",
    resultsLast: "Managed long-term",
    overview: "Rosacea is a chronic inflammatory skin condition that causes redness, visible blood vessels, and sometimes acne-like bumps on the face. Our approach focuses on calming the skin barrier, identifying personal triggers, and prescribing targeted therapies to dramatically reduce flare-ups.",
    benefits: [
      "Significantly reduces persistent facial redness and flushing",
      "Calms inflammation and clears rosacea-related bumps",
      "Strengthens the skin's natural barrier against irritants",
      "Provides long-term strategies to identify and avoid triggers"
    ],
    candidates: "Individuals experiencing frequent facial flushing, persistent redness, or sensitive, stinging skin.",
    procedureSteps: [
      "Consultation & Diagnosis: Clinical evaluation of redness patterns and skin sensitivity",
      "Assessment/Testing: Discussion to identify dietary, environmental, or stress triggers",
      "Treatment/Procedure: Prescribing specialized anti-inflammatory topicals or gentle clinical care",
      "Follow-up & Monitoring: Ongoing routine adjustments to maintain a calm complexion"
    ],
    recovery: "No downtime. Our treatments are specifically designed to be gentle on highly reactive skin.",
    faqs: [
      {
        question: "Is there a cure for rosacea?",
        answer: "Rosacea is a chronic condition, meaning there is no permanent cure, but it can be highly successfully managed and kept in remission."
      },
      {
        question: "Can I still wear makeup with rosacea?",
        answer: "Yes, but we will guide you on choosing non-irritating, barrier-safe cosmetics that won't trigger flare-ups."
      }
    ],
    relatedSlugs: [
      "acne-vulgaris",
      "contact-dermatitis",
      "seborrheic-dermatitis"
    ],
    showBeforeAfter: true
  },
  {
    slug: "melasma",
    department: "dermatology",
    name: "Melasma",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Targeted depigmentation therapy to fade stubborn facial pigmentation and prevent recurrence.",
    heroSubtitle: "Fade stubborn hormonal pigmentation and restore an even, radiant skin tone.",
    duration: "Ongoing (8\u201312 wk plan)",
    downtime: "None",
    resultsLast: "Managed long-term",
    overview: "Melasma presents as stubborn, symmetrical brown or gray patches on the face, often triggered by hormones and sun exposure. We offer comprehensive depigmentation protocols utilizing advanced tyrosinase inhibitors, tailored chemical peels, and strict sun management.",
    benefits: [
      "Fades deep, stubborn patches of hyperpigmentation",
      "Inhibits excess melanin production at the cellular level",
      "Evens out overall facial skin tone for a brighter complexion",
      "Includes long-term maintenance strategies to prevent recurrence"
    ],
    candidates: "Patients struggling with symmetrical dark patches on the cheeks, forehead, or upper lip.",
    procedureSteps: [
      "Consultation & Diagnosis: Detailed skin examination to determine the depth of pigmentation",
      "Assessment/Testing: Reviewing hormonal factors, medications, and sun exposure history",
      "Treatment/Procedure: Implementing a customized protocol of brightening agents and clinical peels",
      "Follow-up & Monitoring: Regular reassessment and adjustment of the maintenance routine"
    ],
    recovery: "Usually no downtime, though some clinical peels may involve a few days of light peeling.",
    faqs: [
      {
        question: "Why is melasma so hard to treat?",
        answer: "Melasma is deeply rooted and easily triggered by heat, UV light, and hormones, requiring a very consistent, multi-faceted approach rather than a quick fix."
      },
      {
        question: "Will my melasma come back in the summer?",
        answer: "Sun exposure is a major trigger, but with our prescribed maintenance regimen and strict SPF protocols, we can prevent severe summer flare-ups."
      }
    ],
    relatedSlugs: [
      "hyperpigmentation",
      "acne-scars",
      "rosacea"
    ],
    showBeforeAfter: true
  },
  {
    slug: "hyperpigmentation",
    department: "dermatology",
    name: "Hyperpigmentation",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Brightening treatment protocols for dark spots, sun damage, and uneven skin tone.",
    heroSubtitle: "Erase dark spots and sun damage with customized clinical brightening protocols.",
    duration: "Ongoing (6\u201310 wk plan)",
    downtime: "None",
    resultsLast: "Long-term clearing",
    overview: "Whether caused by sun damage, aging, or past inflammation, hyperpigmentation results in an uneven skin tone. Our customized brightening protocols combine potent topical antioxidants, exfoliating agents, and clinical therapies to break up excess melanin and reveal radiant skin.",
    benefits: [
      "Fades sun spots, age spots, and post-inflammatory dark marks",
      "Accelerates cellular turnover to reveal fresh, even-toned skin",
      "Protects against future UV damage with advanced antioxidants",
      "Restores overall skin luminosity and clarity"
    ],
    candidates: "Anyone looking to correct uneven skin tone, sun damage, or lingering dark spots.",
    procedureSteps: [
      "Consultation & Diagnosis: Assessing the type and cause of the hyperpigmentation",
      "Assessment/Testing: Evaluating skin type and tolerance for active ingredients",
      "Treatment/Procedure: Prescribing a tailored regimen of brightening serums and targeted peels",
      "Follow-up & Monitoring: Tracking progress and safely advancing treatment intensity"
    ],
    recovery: "Minimal to no downtime. Sun protection is critical during the treatment period.",
    faqs: [
      {
        question: "What is the difference between hyperpigmentation and melasma?",
        answer: "Hyperpigmentation is a broad term for any dark spot, often from sun or injury. Melasma is a specific, hormonally-driven type of pigmentation that requires distinct management."
      },
      {
        question: "How quickly will my dark spots fade?",
        answer: "Minor spots may lighten in 4 weeks, but deeper pigmentation typically requires 6 to 10 weeks of consistent clinical care."
      }
    ],
    relatedSlugs: [
      "melasma",
      "acne-scars",
      "vitiligo"
    ],
    showBeforeAfter: true
  },
  {
    slug: "atopic-dermatitis-eczema",
    department: "dermatology",
    name: "Atopic Dermatitis (Eczema)",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Comprehensive eczema management including trigger identification, barrier repair, and flare-up control.",
    heroSubtitle: "Soothe intense itching and repair your skin barrier with comprehensive eczema management.",
    duration: "Ongoing management",
    downtime: "None",
    resultsLast: "Managed long-term",
    overview: "Atopic dermatitis, commonly known as eczema, causes extremely itchy, inflamed, and compromised skin. We focus on a dual approach: rapidly calming active flare-ups with safe medical therapies while deeply repairing the skin barrier to prevent future outbreaks.",
    benefits: [
      "Provides rapid relief from intense itching and discomfort",
      "Reduces inflammation and redness of eczema patches",
      "Rebuilds and strengthens the skin's compromised moisture barrier",
      "Identifies personalized triggers to minimize future flare-ups"
    ],
    candidates: "Children and adults experiencing chronic dry, itchy, red, or cracked skin patches.",
    procedureSteps: [
      "Consultation & Diagnosis: Clinical evaluation of eczema severity and distribution",
      "Assessment/Testing: Identifying environmental allergens or irritant triggers",
      "Treatment/Procedure: Prescribing barrier creams, safe anti-inflammatories, or advanced therapies",
      "Follow-up & Monitoring: Step-down therapy planning once the flare-up is controlled"
    ],
    recovery: "No downtime. Relief from itching often begins within the first few days of proper treatment.",
    faqs: [
      {
        question: "Are steroid creams safe to use?",
        answer: "Yes, when prescribed appropriately and used for short durations under our guidance, topical steroids are highly safe and effective for rapidly halting inflammation."
      },
      {
        question: "Can diet affect my eczema?",
        answer: "In some patients, particularly children, certain foods can be triggers. We help identify if dietary modifications are necessary for your specific case."
      }
    ],
    relatedSlugs: [
      "contact-dermatitis",
      "seborrheic-dermatitis",
      "psoriasis"
    ],
    showBeforeAfter: true
  },
  {
    slug: "contact-dermatitis",
    department: "dermatology",
    name: "Contact Dermatitis",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Allergen and irritant identification with treatment to calm inflamed, reactive skin.",
    heroSubtitle: "Identify hidden allergens and calm reactive skin with targeted diagnostic care.",
    duration: "Consultation based",
    downtime: "1\u20132 weeks",
    resultsLast: "Resolved upon trigger avoidance",
    overview: "Contact dermatitis occurs when the skin reacts intensely to an external irritant or allergen, such as certain metals, cosmetics, or plants. We work as skin detectives to identify the exact trigger and provide immediate soothing therapies to heal the blistering or itchy rash.",
    benefits: [
      "Rapidly calms acute allergic reactions and severe itching",
      "Identifies the specific external culprit causing the reaction",
      "Prevents chronic recurrence through targeted avoidance strategies",
      "Heals blistering, weeping, or cracked skin safely"
    ],
    candidates: "Patients who have suddenly developed a localized, itchy rash after exposure to a new product or environment.",
    procedureSteps: [
      "Consultation & Diagnosis: Detailed history-taking to uncover potential new exposures",
      "Assessment/Testing: Patch testing may be recommended to pinpoint specific allergens",
      "Treatment/Procedure: Prescribing soothing topicals or short-course oral medications",
      "Follow-up & Monitoring: Ensuring complete resolution and discussing avoidance plans"
    ],
    recovery: "The rash typically resolves within 1 to 2 weeks of starting treatment and removing the trigger.",
    faqs: [
      {
        question: "How do I know if it's an allergy or just irritation?",
        answer: "Irritant contact dermatitis happens quickly upon contact with harsh substances, while allergic contact dermatitis often develops 24-48 hours after exposure. We diagnose which type you have."
      },
      {
        question: "Will the rash spread?",
        answer: "Contact dermatitis only occurs where the allergen touched the skin, though it may seem to spread if the allergen was unknowingly transferred by your hands."
      }
    ],
    relatedSlugs: [
      "atopic-dermatitis-eczema",
      "urticaria-hives",
      "seborrheic-dermatitis"
    ],
    showBeforeAfter: false
  },
  {
    slug: "seborrheic-dermatitis",
    department: "dermatology",
    name: "Seborrheic Dermatitis",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Targeted care for flaky, itchy, inflamed skin on the face, scalp, and body.",
    heroSubtitle: "Clear flaky, inflamed skin on the face and scalp with targeted medicated care.",
    duration: "Ongoing management",
    downtime: "None",
    resultsLast: "Managed long-term",
    overview: "Seborrheic dermatitis causes red, scaly, and itchy patches, most commonly on the scalp, sides of the nose, and eyebrows. We provide targeted medicated treatments that control the overgrowth of naturally occurring skin yeast, reducing inflammation and flaking.",
    benefits: [
      "Clears stubborn dandruff and scalp scaling",
      "Reduces redness and flaking around the nose, eyebrows, and ears",
      "Controls the overgrowth of Malassezia yeast",
      "Provides gentle maintenance routines to prevent flare-ups"
    ],
    candidates: "Individuals dealing with severe dandruff, or greasy, scaly red patches on the face or chest.",
    procedureSteps: [
      "Consultation & Diagnosis: Visual examination to distinguish from psoriasis or eczema",
      "Assessment/Testing: Evaluating severity and affected body areas",
      "Treatment/Procedure: Prescribing specific anti-fungal and anti-inflammatory topicals or shampoos",
      "Follow-up & Monitoring: Establishing a long-term, low-maintenance control routine"
    ],
    recovery: "No downtime. Symptoms usually improve significantly within the first two weeks of treatment.",
    faqs: [
      {
        question: "Is this the same as normal dandruff?",
        answer: "Dandruff is a mild form of seborrheic dermatitis on the scalp. When it causes redness and spreads to the face or chest, it requires more comprehensive medical management."
      },
      {
        question: "Can I cure it completely?",
        answer: "It is a chronic condition that tends to flare up with stress or weather changes, but our treatments keep it highly controlled and invisible."
      }
    ],
    relatedSlugs: [
      "dandruff-seborrheic-dermatitis",
      "atopic-dermatitis-eczema",
      "psoriasis"
    ],
    showBeforeAfter: true
  },
  {
    slug: "psoriasis",
    department: "dermatology",
    name: "Psoriasis",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Long-term psoriasis management combining topical, systemic, and lifestyle-based treatment plans.",
    heroSubtitle: "Manage psoriasis flare-ups effectively with our comprehensive, medical-grade treatment plans.",
    duration: "Ongoing management",
    downtime: "None",
    resultsLast: "Managed long-term",
    overview: "Psoriasis is an immune-mediated condition causing rapid skin cell turnover, resulting in thick, silvery scales. We offer a modern, compassionate approach, utilizing the latest topicals, systemic medications, and lifestyle modifications to achieve and maintain clear skin.",
    benefits: [
      "Reduces the thickness, scaling, and redness of psoriasis plaques",
      "Alleviates severe itching and physical discomfort",
      "Offers advanced systemic or biologic therapies for severe cases",
      "Addresses associated joint pain (psoriatic arthritis) early"
    ],
    candidates: "Patients suffering from thick, scaly plaques on the elbows, knees, scalp, or body.",
    procedureSteps: [
      "Consultation & Diagnosis: Thorough assessment of plaque coverage and joint health",
      "Assessment/Testing: Blood tests may be required if considering systemic therapies",
      "Treatment/Procedure: Designing a tiered plan starting from topicals to advanced medicines",
      "Follow-up & Monitoring: Regular check-ins to ensure medication safety and effectiveness"
    ],
    recovery: "No procedural downtime. Plaque clearance is gradual, often requiring weeks to months depending on the therapy.",
    faqs: [
      {
        question: "Are biologics safe for treating psoriasis?",
        answer: "Yes, modern biologics are highly targeted and safe for long-term use under proper medical supervision, offering life-changing clearance for severe cases."
      },
      {
        question: "Can psoriasis affect my nails or joints?",
        answer: "Yes, psoriasis commonly causes nail pitting and can lead to psoriatic arthritis. We screen for these complications during your visits."
      }
    ],
    relatedSlugs: [
      "seborrheic-dermatitis",
      "atopic-dermatitis-eczema",
      "lichen-planus"
    ],
    showBeforeAfter: true
  },
  {
    slug: "urticaria-hives",
    department: "dermatology",
    name: "Urticaria (Hives)",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Rapid assessment and treatment for hives and allergic skin reactions, including trigger investigation.",
    heroSubtitle: "Get fast relief from intense itching and hives with our rapid assessment and treatment.",
    duration: "Consultation based",
    downtime: "Varies",
    resultsLast: "Resolved upon treatment",
    overview: "Urticaria, or hives, presents as suddenly appearing, intensely itchy red welts on the skin. We provide rapid diagnostic assessment to uncover potential triggers\u2014such as infections, medications, or stress\u2014and administer fast-acting therapies to calm the immune response.",
    benefits: [
      "Provides rapid, soothing relief from severe itching",
      "Reduces the size and spread of raised welts quickly",
      "Investigates hidden systemic causes of chronic hives",
      "Offers advanced therapies for antihistamine-resistant cases"
    ],
    candidates: "Individuals experiencing sudden, widespread itchy welts, or those suffering from chronic daily hives.",
    procedureSteps: [
      "Consultation & Diagnosis: Immediate visual assessment and symptom history review",
      "Assessment/Testing: Blood work or allergy panels if hives are chronic (lasting >6 weeks)",
      "Treatment/Procedure: Prescribing optimized antihistamine regimens or advanced immune modulators",
      "Follow-up & Monitoring: Adjusting medication dosages until complete suppression is achieved"
    ],
    recovery: "Acute hives often resolve quickly with medication. Chronic cases require ongoing management without downtime.",
    faqs: [
      {
        question: "Why do my hives move around my body?",
        answer: "It is characteristic of hives to appear, fade within 24 hours, and then reappear in a new location as the histamine response shifts."
      },
      {
        question: "What if normal allergy pills don't work?",
        answer: "If over-the-counter antihistamines fail, we utilize prescription-strength combinations or advanced injectable biologics to gain control."
      }
    ],
    relatedSlugs: [
      "contact-dermatitis",
      "atopic-dermatitis-eczema",
      "scabies"
    ],
    showBeforeAfter: false
  },
  {
    slug: "fungal-skin-infections-tinea-ringworm",
    department: "dermatology",
    name: "Fungal Skin Infections (Tinea)",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Diagnosis and antifungal treatment for ringworm, athlete's foot, and other fungal skin infections.",
    heroSubtitle: "Eradicate ringworm and stubborn fungal infections with targeted medical therapy.",
    duration: "2\u20134 week course",
    downtime: "Full resolution",
    resultsLast: "Permanent upon clearing",
    overview: "Fungal infections like ringworm (tinea corporis) or athlete's foot are highly contagious and stubbornly itchy. We provide accurate clinical diagnosis to differentiate them from eczema, followed by potent antifungal regimens that completely eradicate the infection.",
    benefits: [
      "Accurately diagnoses the specific fungal strain",
      "Quickly relieves intense itching and stops the spread",
      "Prevents transmission to family members or other body parts",
      "Treats deep or widespread infections with oral therapy if needed"
    ],
    candidates: "Patients with circular, red, scaly, itchy patches on the body, feet, or groin.",
    procedureSteps: [
      "Consultation & Diagnosis: Visual inspection of the characteristic annular (ring) lesions",
      "Assessment/Testing: Scraping the skin for microscopic examination if diagnosis is unclear",
      "Treatment/Procedure: Prescribing targeted topical or oral antifungal medications",
      "Follow-up & Monitoring: Confirming complete eradication of the fungus after the course"
    ],
    recovery: "Improvement is seen within days, but the full 2-4 week medication course must be completed to prevent recurrence.",
    faqs: [
      {
        question: "How did I catch ringworm?",
        answer: "Fungal infections are easily contracted in warm, moist environments like gyms, from pets, or through skin-to-skin contact with an infected person."
      },
      {
        question: "Why is my anti-itch cream making it worse?",
        answer: "Over-the-counter steroid anti-itch creams feed the fungus and alter its appearance (tinea incognito). You need a specific antifungal to cure it."
      }
    ],
    relatedSlugs: [
      "folliculitis",
      "impetigo",
      "scabies"
    ],
    showBeforeAfter: false
  },
  {
    slug: "folliculitis",
    department: "dermatology",
    name: "Folliculitis",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Treatment for infected or inflamed hair follicles, including topical and oral antimicrobial therapy.",
    heroSubtitle: "Clear painful, infected hair follicles with targeted antimicrobial therapy.",
    duration: "1\u20132 week course",
    downtime: "1 week",
    resultsLast: "Resolved upon treatment",
    overview: "Folliculitis is the inflammation or bacterial infection of hair follicles, often presenting as itchy, red, or pus-filled bumps. We accurately diagnose the underlying cause\u2014bacterial, fungal, or mechanical\u2014and provide the correct targeted therapy to clear the skin quickly.",
    benefits: [
      "Clears painful, pus-filled bumps on the body or scalp",
      "Prevents the infection from spreading or deepening into boils",
      "Identifies the root cause (bacterial vs. fungal vs. friction)",
      "Provides prevention strategies for recurring cases after shaving"
    ],
    candidates: "Individuals with acne-like breakouts on the chest, back, buttocks, or shaving areas.",
    procedureSteps: [
      "Consultation & Diagnosis: Clinical evaluation of the affected follicles",
      "Assessment/Testing: Swabbing for bacterial culture if the infection is resistant",
      "Treatment/Procedure: Prescribing specific antibacterial washes, topical antibiotics, or oral meds",
      "Follow-up & Monitoring: Reviewing hygiene or hair removal practices to prevent recurrence"
    ],
    recovery: "Bumps typically begin to dry up and heal within 3-5 days of starting appropriate treatment.",
    faqs: [
      {
        question: "Is folliculitis the same as body acne?",
        answer: "They look similar, but folliculitis is specifically an infection of the hair follicle, often requiring different treatments like antibacterial washes rather than typical acne creams."
      },
      {
        question: "How can I prevent it after shaving?",
        answer: "We recommend using clean, sharp blades, shaving in the direction of hair growth, and using prescribed antibacterial washes post-shave."
      }
    ],
    relatedSlugs: [
      "acne-vulgaris",
      "fungal-skin-infections-tinea-ringworm",
      "hidradenitis-suppurativa"
    ],
    showBeforeAfter: false
  },
  {
    slug: "hidradenitis-suppurativa",
    department: "dermatology",
    name: "Hidradenitis Suppurativa",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Specialized long-term care plans for this chronic inflammatory skin condition, focused on flare prevention.",
    heroSubtitle: "Find relief from painful, recurring nodules with our specialized, long-term care plans.",
    duration: "Ongoing management",
    downtime: "Varies",
    resultsLast: "Managed long-term",
    overview: "Hidradenitis Suppurativa (HS) is a chronic, deeply painful inflammatory condition that causes recurring nodules and abscesses in the armpits, groin, or under the breasts. We offer compassionate, advanced medical management to reduce pain, halt progression, and prevent scarring.",
    benefits: [
      "Dramatically reduces the frequency of painful inflammatory flares",
      "Prevents the formation of deep sinus tracts and severe scarring",
      "Offers advanced systemic and biologic therapies for moderate/severe cases",
      "Provides compassionate, judgment-free care for a challenging condition"
    ],
    candidates: "Patients suffering from recurring, painful, boil-like lumps in skin folds.",
    procedureSteps: [
      "Consultation & Diagnosis: Careful clinical staging of the HS severity",
      "Assessment/Testing: Reviewing lifestyle factors, smoking history, and metabolic health",
      "Treatment/Procedure: Implementing a tailored mix of topical washes, oral antibiotics, or biologics",
      "Follow-up & Monitoring: Ongoing close monitoring to prevent disease progression"
    ],
    recovery: "Ongoing management. Acute painful abscesses may occasionally require in-clinic drainage for instant relief.",
    faqs: [
      {
        question: "Is Hidradenitis Suppurativa caused by poor hygiene?",
        answer: "Absolutely not. HS is a complex auto-inflammatory disease rooted in the hair follicles and immune system, not hygiene."
      },
      {
        question: "Can diet help my HS?",
        answer: "For some patients, weight management and reducing systemic inflammation through diet can significantly improve symptoms. We discuss comprehensive lifestyle support."
      }
    ],
    relatedSlugs: [
      "folliculitis",
      "acne-vulgaris",
      "psoriasis"
    ],
    showBeforeAfter: true
  },
  {
    slug: "vitiligo",
    department: "dermatology",
    name: "Vitiligo",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Evidence-based repigmentation therapy and management plans for vitiligo patches.",
    heroSubtitle: "Halt depigmentation and stimulate color restoration with advanced vitiligo therapies.",
    duration: "Ongoing management",
    downtime: "None",
    resultsLast: "Managed long-term",
    overview: "Vitiligo is an autoimmune condition where the body attacks its own pigment-producing cells, leaving white patches on the skin. We utilize the latest evidence-based therapies, including potent topicals and immune modulators, to stabilize the condition and stimulate repigmentation.",
    benefits: [
      "Halts the active spread of new white patches",
      "Stimulates melanocytes to restore natural color to the skin",
      "Utilizes the newest, safest non-steroidal topical immunomodulators",
      "Provides comprehensive psychosocial support and cosmetic advice"
    ],
    candidates: "Individuals noticing progressive loss of skin color in patches on the face, hands, or body.",
    procedureSteps: [
      "Consultation & Diagnosis: Wood's lamp examination to assess the extent of depigmentation",
      "Assessment/Testing: Screening for other associated autoimmune conditions like thyroid disease",
      "Treatment/Procedure: Prescribing targeted topical therapies or coordinating phototherapy",
      "Follow-up & Monitoring: Tracking repigmentation, which usually begins at the hair follicles"
    ],
    recovery: "No downtime. Repigmentation is a slow process requiring patience and consistent treatment.",
    faqs: [
      {
        question: "Can vitiligo be completely cured?",
        answer: "While there is no permanent cure, modern treatments can successfully stabilize the disease and restore significant pigment, especially on the face and neck."
      },
      {
        question: "Are the treatments safe for long-term use?",
        answer: "Yes, we prioritize non-steroidal topical immunomodulators (like calcineurin inhibitors or JAK inhibitors) that are safe for extended use on delicate areas."
      }
    ],
    relatedSlugs: [
      "melasma",
      "hyperpigmentation",
      "alopecia-hair-loss"
    ],
    showBeforeAfter: true
  },
  {
    slug: "warts",
    department: "dermatology",
    name: "Warts",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Safe, effective removal of common and plantar warts using clinically proven methods.",
    heroSubtitle: "Eradicate stubborn warts safely and effectively with our clinical removal techniques.",
    duration: "15\u201320 mins/session",
    downtime: "3\u20137 days",
    resultsLast: "Permanent upon removal",
    overview: "Warts are stubborn, contagious skin growths caused by the Human Papillomavirus (HPV). We offer fast, effective clinical removal methods, including cryotherapy (freezing) and electrosurgery, to permanently eliminate warts while minimizing damage to the surrounding skin.",
    benefits: [
      "Permanently removes stubborn common, flat, or plantar warts",
      "Stops the virus from spreading to other parts of your body",
      "Offers quick, in-clinic procedures with minimal discomfort",
      "Far more effective than over-the-counter freezing kits"
    ],
    candidates: "Patients with rough, persistent bumps on the hands, feet, or body that haven't responded to home treatments.",
    procedureSteps: [
      "Consultation & Diagnosis: Confirming the lesion is a wart and not a callus or corn",
      "Assessment/Testing: Determining the best removal method based on wart size and location",
      "Treatment/Procedure: Application of liquid nitrogen (cryotherapy) or electrocautery",
      "Follow-up & Monitoring: Checking healing and performing a second session if the root persists"
    ],
    recovery: "The area may blister or scab over a few days before falling off. Keep the area clean and covered.",
    faqs: [
      {
        question: "Will the wart require more than one treatment?",
        answer: "Deep plantar warts on the feet often require 2 to 3 sessions, while smaller hand warts may resolve in a single treatment."
      },
      {
        question: "Is the freezing process painful?",
        answer: "It feels like a very cold sting for a few seconds. It is generally well-tolerated by adults and older children."
      }
    ],
    relatedSlugs: [
      "skin-tags",
      "contact-dermatitis",
      "fungal-skin-infections-tinea-ringworm"
    ],
    showBeforeAfter: false
  },
  {
    slug: "skin-tags",
    department: "dermatology",
    name: "Skin Tags",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Quick, minimally invasive removal of skin tags with minimal downtime.",
    heroSubtitle: "Quickly and painlessly remove bothersome skin tags in a single clinic visit.",
    duration: "10\u201315 mins",
    downtime: "2\u20133 days",
    resultsLast: "Permanent upon removal",
    overview: "Skin tags are harmless but annoying fleshy growths that often appear on the neck, underarms, or eyelids due to friction. We provide safe, sterile, and virtually painless removal in-clinic, leaving your skin smooth and comfortable instantly.",
    benefits: [
      "Instantly removes irritating growths snagging on clothes or jewelry",
      "Sterile, medical environment ensures no risk of infection",
      "Leaves minimal to no scarring",
      "Extremely quick 'lunchtime' procedure"
    ],
    candidates: "Anyone bothered cosmetically or physically by small, fleshy skin growths in fold areas.",
    procedureSteps: [
      "Consultation & Diagnosis: Examining the growths to confirm they are benign skin tags",
      "Assessment/Testing: Cleaning and prepping the skin area",
      "Treatment/Procedure: Nipping, electrocautery, or cryotherapy depending on size",
      "Follow-up & Monitoring: Simple post-care instructions provided; follow-up usually unnecessary"
    ],
    recovery: "Tiny scabs form and fall off within 2-4 days. You can return to normal activities immediately.",
    faqs: [
      {
        question: "Is it safe to cut skin tags off at home?",
        answer: "We strongly advise against this due to high risks of infection, excessive bleeding, and scarring. Clinical removal is fast and sterile."
      },
      {
        question: "Will removing them cause more to grow?",
        answer: "No, removing a skin tag does not cause more to grow. However, if you are prone to them due to genetics or friction, new ones may form independently over time."
      }
    ],
    relatedSlugs: [
      "warts",
      "acne-vulgaris",
      "rosacea"
    ],
    showBeforeAfter: false
  },
  {
    slug: "scabies",
    department: "dermatology",
    name: "Scabies",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Prompt diagnosis and treatment to eliminate scabies mites and relieve intense itching.",
    heroSubtitle: "Get immediate diagnostic care and eradicate scabies mites effectively.",
    duration: "Treatment course",
    downtime: "1\u20132 weeks",
    resultsLast: "Permanent upon eradication",
    overview: "Scabies is a highly contagious infestation of microscopic mites burrowing into the skin, causing severe, uncontrollable itching, especially at night. We provide immediate, accurate diagnosis and prescribe potent, full-body eradicating treatments for you and your household.",
    benefits: [
      "Kills the scabies mites and their eggs rapidly",
      "Provides prescription relief for the severe, sleep-disrupting itch",
      "Stops the highly contagious spread within households",
      "Guides you through essential home-cleaning protocols"
    ],
    candidates: "Patients experiencing sudden, severe, worsening itching\u2014often worse at night\u2014with tiny bumps or burrows.",
    procedureSteps: [
      "Consultation & Diagnosis: Clinical examination of characteristic burrows in web spaces and wrists",
      "Assessment/Testing: Microscopic skin scraping if necessary to confirm the mite",
      "Treatment/Procedure: Prescribing full-body topical scabicides and occasionally oral medication",
      "Follow-up & Monitoring: Treating family members simultaneously to prevent re-infestation"
    ],
    recovery: "The mites are killed after the first treatment, but post-scabies itching can persist for 1-2 weeks as the skin sheds the allergic debris.",
    faqs: [
      {
        question: "Why am I still itching after the treatment?",
        answer: "Even after the mites are dead, your immune system still reacts to their remnants in the skin. We prescribe soothing creams to help with this 'post-scabies itch' while your skin renews."
      },
      {
        question: "Does my whole family need treatment?",
        answer: "Yes, scabies is highly contagious through close contact. All household members and close physical contacts must be treated simultaneously, even if asymptomatic."
      }
    ],
    relatedSlugs: [
      "urticaria-hives",
      "fungal-skin-infections-tinea-ringworm",
      "contact-dermatitis"
    ],
    showBeforeAfter: false
  },
  {
    slug: "impetigo",
    department: "dermatology",
    name: "Impetigo",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Fast-acting antibacterial treatment for this contagious bacterial skin infection, common in children and adults.",
    heroSubtitle: "Halt the spread of this contagious bacterial infection with fast-acting clinical care.",
    duration: "7\u201310 day course",
    downtime: "1 week",
    resultsLast: "Resolved upon treatment",
    overview: "Impetigo is a highly contagious bacterial infection that causes honey-colored crusts or sores, often around the nose and mouth. We provide rapid diagnosis and prescribe effective topical or oral antibiotics to halt the infection and prevent scarring.",
    benefits: [
      "Quickly stops the spread of sores on the face or body",
      "Prevents transmission to other children or family members",
      "Heals the skin rapidly, reducing the risk of permanent scarring",
      "Clears underlying bacterial carriers (like staph or strep)"
    ],
    candidates: "Children or adults presenting with weeping, golden-crusted sores or blisters.",
    procedureSteps: [
      "Consultation & Diagnosis: Visual confirmation of the characteristic honey-colored crusts",
      "Assessment/Testing: Bacterial swab culture if the infection is widespread or recurring",
      "Treatment/Procedure: Prescribing targeted antibiotic ointments or a course of oral antibiotics",
      "Follow-up & Monitoring: Ensuring complete clearing of lesions within 7-10 days"
    ],
    recovery: "Sores become non-contagious 24-48 hours after starting antibiotics and usually heal fully within a week.",
    faqs: [
      {
        question: "How long is impetigo contagious?",
        answer: "It is contagious until the sores have completely dried and crusted over, or until you have been on appropriate antibiotics for 24 to 48 hours."
      },
      {
        question: "Will it leave scars?",
        answer: "Impetigo sores are usually superficial and heal without scarring if they are not picked or scratched aggressively."
      }
    ],
    relatedSlugs: [
      "folliculitis",
      "fungal-skin-infections-tinea-ringworm",
      "atopic-dermatitis-eczema"
    ],
    showBeforeAfter: false
  },
  {
    slug: "lichen-planus",
    department: "dermatology",
    name: "Lichen Planus",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Diagnosis and treatment for lichen planus affecting skin, nails, or mucous membranes.",
    heroSubtitle: "Manage the severe itch and inflammation of Lichen Planus with specialized therapies.",
    duration: "Ongoing management",
    downtime: "None",
    resultsLast: "Managed long-term",
    overview: "Lichen Planus is an inflammatory condition causing purplish, itchy, flat-topped bumps on the skin, or lacy white patches inside the mouth. We offer targeted immunomodulating treatments to control this intense immune response and relieve severe discomfort.",
    benefits: [
      "Significantly reduces intense, chronic itching",
      "Flattens and fades purplish inflammatory skin bumps",
      "Treats painful oral or genital mucosal involvement safely",
      "Prevents permanent scarring or nail destruction"
    ],
    candidates: "Patients with incredibly itchy, purple, flat bumps on their wrists/ankles, or painful mouth sores.",
    procedureSteps: [
      "Consultation & Diagnosis: Clinical evaluation; a small skin biopsy may be taken to confirm",
      "Assessment/Testing: Checking the mouth, nails, and scalp for widespread involvement",
      "Treatment/Procedure: Prescribing potent topical steroids, oral medications, or phototherapy",
      "Follow-up & Monitoring: Long-term follow-up to manage flare-ups and monitor oral lesions"
    ],
    recovery: "No procedural downtime, though resolving the bumps and dark post-inflammatory marks can take months.",
    faqs: [
      {
        question: "Is Lichen Planus contagious?",
        answer: "No. It is an autoimmune-mediated inflammatory condition, meaning your immune system is overreacting. It cannot be caught from or given to someone else."
      },
      {
        question: "Will the dark spots go away?",
        answer: "After the active purple bumps flatten, they often leave dark brown/gray marks. These do fade over time, and we can prescribe brightening agents to speed the process."
      }
    ],
    relatedSlugs: [
      "psoriasis",
      "atopic-dermatitis-eczema",
      "vitiligo"
    ],
    showBeforeAfter: true
  },
  {
    slug: "alopecia-hair-loss",
    department: "dermatology",
    name: "Alopecia (Hair Loss)",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Root-cause hair loss evaluation with medical and procedural treatment options to restore hair density.",
    heroSubtitle: "Identify the root cause of your hair loss and restore density with advanced medical therapies.",
    duration: "Ongoing (3\u20136 mo plan)",
    downtime: "None",
    resultsLast: "Managed long-term",
    overview: "Hair loss (Alopecia) can stem from genetics, hormones, stress, or autoimmune disease. We don't just treat the symptom; we conduct a deep root-cause evaluation using blood panels and trichoscopy to prescribe targeted medical therapies and PRP to restore your hair.",
    benefits: [
      "Accurately diagnoses the specific type of hair loss (e.g., Telogen Effluvium vs. Androgenetic)",
      "Halts active, excessive daily hair shedding",
      "Stimulates dormant follicles to regrow thicker, healthier hair",
      "Combines proven medications with advanced clinical PRP procedures"
    ],
    candidates: "Men and women experiencing sudden shedding, widening hair parts, or receding hairlines.",
    procedureSteps: [
      "Consultation & Diagnosis: Detailed scalp examination with digital trichoscopy",
      "Assessment/Testing: Comprehensive blood panels checking thyroid, iron, and hormone levels",
      "Treatment/Procedure: Initiating topical/oral hair growth medications or in-clinic PRP sessions",
      "Follow-up & Monitoring: Tracking hair density improvements at 3 and 6-month milestones"
    ],
    recovery: "No downtime. Medical therapies are integrated into your daily routine.",
    faqs: [
      {
        question: "How long does it take for hair to grow back?",
        answer: "Hair grows slowly. It typically takes 3 to 6 months of consistent treatment to see a noticeable reduction in shedding and visible new growth."
      },
      {
        question: "Is PRP effective for hair loss?",
        answer: "Yes, Platelet-Rich Plasma (PRP) is highly effective for stimulating hair follicles and increasing hair shaft thickness, especially when combined with medical therapy."
      }
    ],
    relatedSlugs: [
      "dandruff-seborrheic-dermatitis",
      "seborrheic-dermatitis",
      "psoriasis"
    ],
    showBeforeAfter: true
  },
  {
    slug: "dandruff-seborrheic-dermatitis",
    department: "dermatology",
    name: "Dandruff & Scalp Conditions",
    typeTag: "CLINICAL DERMATOLOGY",
    hasDedicatedPage: true,
    shortDescription: "Scalp-focused treatment to control flaking, itching, and underlying seborrheic dermatitis of the scalp.",
    heroSubtitle: "Achieve a healthy, flake-free scalp with specialized clinical treatments.",
    duration: "Ongoing management",
    downtime: "None",
    resultsLast: "Managed long-term",
    overview: "Severe dandruff and scalp itch are often signs of Seborrheic Dermatitis, an inflammatory reaction to naturally occurring scalp yeast. We prescribe specialized medical shampoos, scalp drops, and care routines to instantly relieve the itch and keep your scalp clear.",
    benefits: [
      "Eliminates embarrassing white flakes on hair and clothing",
      "Rapidly soothes intense scalp itching and redness",
      "Restores a healthy microbiome balance to the scalp",
      "Prevents inflammation-induced hair shedding"
    ],
    candidates: "Individuals frustrated by persistent scalp flakes, intense itching, or oily, crusty buildup in the hair.",
    procedureSteps: [
      "Consultation & Diagnosis: Scalp examination to rule out scalp psoriasis or fungal infections",
      "Assessment/Testing: Discussing current hair care routines and products",
      "Treatment/Procedure: Prescribing customized medicated shampoos and targeted steroid scalp drops",
      "Follow-up & Monitoring: Creating a step-down maintenance routine to prevent recurrence"
    ],
    recovery: "No downtime. Itching and flaking usually diminish significantly within the first few washes.",
    faqs: [
      {
        question: "Why doesn't anti-dandruff shampoo from the store work?",
        answer: "Over-the-counter shampoos often aren't strong enough for severe cases. We prescribe clinical-strength antifungals and anti-inflammatories to break the cycle."
      },
      {
        question: "Does dandruff cause hair loss?",
        answer: "Severe inflammation and aggressive scratching can lead to temporary hair shedding. Controlling the dandruff will allow the hair to recover."
      }
    ],
    relatedSlugs: [
      "alopecia-hair-loss",
      "seborrheic-dermatitis",
      "psoriasis"
    ],
    showBeforeAfter: true
  }
];
