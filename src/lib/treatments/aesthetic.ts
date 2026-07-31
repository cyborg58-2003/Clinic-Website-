import { Treatment } from "./types";

export const aestheticTreatments: Treatment[] = [
  // ==========================================
  // AESTHETIC TREATMENTS (4 Categories - 37 Treatments)
  // ==========================================

  // --- Category 1: Face & Body Procedures (20 Treatments) ---
  {
    slug: "dfj-medical-grade-facials",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "DFJ Medical Grade Hydra Facials",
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
    highlights: ["Signature HydraFacial", "Hydra Fresh Facial", "Radiant Glow Facial", "Collagen Booster Facial", "Black Diamond Facial", "Micro Crystal Facial", "Skin Rejuvenation Facial", "Skin Booster Facial"],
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
    highlights: ["Permanent Hair Reduction", "Painless Cooling", "All Skin Phototypes"],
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
    highlights: ["Melasma & Sun Spots", "Hyperpigmentation", "Skin Toning"],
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
    highlights: ["Facial Spider Veins", "Vascular Lesions", "Deep Collagen"],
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
    highlights: ["Ink Shattering", "Multi-Color Tattoo Fade", "Laser Photo-Acoustic"],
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
    highlights: ["Blue 415nm (Acne)", "Red 633nm (Collagen)", "Near-Infrared Repair"],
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
    highlights: ["SMAS Layer Lift", "Jawline & Neck Tightening", "Non-Surgical Lifting"],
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
    highlights: ["Weight Reduction Drips", "FDA Approved Weight Loss Injection", "Lipolytic Injection for Targeted Area"],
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
    highlights: ["Glow Peel", "Acne Peel", "Combination Peel", "Green Sea Peel", "Intimate Peel"],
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
    highlights: ["Growth Factor Plasma", "Autologous Bio-Rejuvenation", "Skin Elasticity"],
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
    highlights: ["Pigmentation", "Acne & Scars", "Under Eye Dark Circles", "Meso for Glow", "Hands Rejuvenation"],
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
    highlights: ["Collagen Induction Therapy", "Acne Scar Smoothing", "Pore Size Reduction"],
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
    highlights: ["RF Ablation", "Warts & Skin Tags", "Scarless Removal"],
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
    highlights: ["Hyperhidrosis", "Migraine", "Anti-Wrinkle"],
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
    highlights: ["Under Eye Filler", "Chin Filler", "Lip Filler", "Liquid Rhinoplasty / Nose Filler", "Jawline Filler", "Breast Filler", "Glute Enhancement"],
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
    highlights: ["PDO Barbed Threads", "Instant Jowl Elevation", "Sub-dermal Vector Lift"],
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
    highlights: ["Semi-Permanent Glow", "Tone Discolouration", "Niacinamide Infusion"],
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
    highlights: ["PRP + Microneedling", "Anti-Aging Regeneration", "Stem Cell Activation"],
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
    highlights: ["IV Glutathione", "High-Dose Vitamin C", "Whole-Body Brightening"],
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
    highlights: ["Fractional Thermal RF", "Deep Scar Remodeling", "Subdermal Tightening"],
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
    highlights: ["Billion Stem Nanovesicles", "Cellular DNA Repair", "Rapid Scar Healing"],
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
    highlights: ["Poly-L-Lactic Acid", "2-Year Collagen Build", "Foundation Volume"],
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
    highlights: ["5 BAP Injection Points", "High Concentration HA Bio-Remodeling", "Crepey Skin Tightening"],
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
    highlights: ["Face", "Neck", "Hands", "Under Eye"],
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
    highlights: ["Lightweight HA Hydration", "Smooth Lip Lines", "Non-Plumping Soft Shine"],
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
    highlights: ["NAD+ Coenzyme IV", "Sirtuin Longevity Activation", "Mental Clarity & Energy"],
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
    highlights: ["Heavy Metal & Toxin Flush", "Alpha Lipoic Acid", "Liver & Cellular Reset"],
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
    highlights: ["FDA Approved PLLA", "Facial Skeletal Volume", "Deep Nasolabial Smooth"],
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
    highlights: ["Severing Tethered Bands", "Permanent Scar Release", "Depressed Scar Elevation"],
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
    highlights: ["Autologous Platelets", "Arrests Hair Fall", "Follicle Revival"],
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
    highlights: ["Leukocyte-Free Plasma", "Zero Inflammation", "Pure Growth Factors"],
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
    highlights: ["Scalp Wnt Signaling", "5x Serum Absorption", "Stem Cell Activation"],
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
    highlights: ["miRNA Signal Nanoparticles", "Reverses Miniaturization", "Dense Hair Growth"],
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
    highlights: ["7 Peptide Complex", "Sustained 14-Day Release", "DHT Inhibition"],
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
    highlights: ["Thermal Scalp Remodeling", "Dermal Papilla Heat", "Micro-Vascular Flow"],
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
    highlights: ["FUE Follicular Unit Extraction", "Permanent Hairline Restoration", "Natural Hair Density"],
    showBeforeAfter: true,
  },

];
