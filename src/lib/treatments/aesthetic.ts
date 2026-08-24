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
      "Physician-formulated clinical facial therapies combining deep vortex extraction, hydro-dermabrasion, chemical exfoliation, and targeted bioactive serum infusions.",
    heroSubtitle:
      "Deeply clean, refresh, and hydrate your skin for an instant, healthy glow.",
    duration: "45–60 mins",
    downtime: "None",
    resultsLast: "3–4 weeks",
    overview:
      "DFJ Medical Grade Hydra Facials combine hydro-dermabrasion, diamond micro-crystal exfoliation, clinical chemical peeling, and electroporation serum infusion with targeted LED phototherapy. This multi-step protocol removes follicular impactions, accelerates epidermal cell turnover, and delivers bioactive hyaluronic acid, antioxidants, and growth factors into the dermal matrix.",
    subTreatments: [
      { title: "Signature HydraFacial", description: "3-step vortex cleansing, gentle AHA/BHA exfoliation, automated extraction, and antioxidant hydration." },
      { title: "Hydra Fresh Facial", description: "Oxygenating hydration infusion designed for instant skin revival, ideal before special events." },
      { title: "Radiant Glow Facial", description: "High-potency Vitamin C and Niacinamide brightening therapy to target hyperpigmentation and dullness." },
      { title: "Collagen Booster Facial", description: "Peptide-rich micro-infusion paired with radiofrequency thermal energy to enhance dermal elasticity." },
      { title: "Black Diamond Carbon Facial", description: "Activated carbon lotion application followed by Q-Switched laser pulses to purge deep sebum and tighten pores." },
      { title: "Micro Crystal Facial", description: "Medical-grade diamond microdermabrasion buffing away superficial stratum corneum for refined texture." },
      { title: "Cellular Rejuvenation Facial", description: "Stem-cell growth factor infusion accelerating post-environmental skin repair." },
      { title: "Skin Booster Facial", description: "Transdermal micro-infusion of non-crosslinked hyaluronic acid for deep cutaneous water retention." },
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
    highlights: ["Signature HydraFacial", "Hydra Fresh Facial", "Radiant Glow Facial", "Collagen Booster Facial", "Black Diamond Carbon Facial", "Micro Crystal Facial", "Cellular Rejuvenation Facial", "Skin Booster Facial"],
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
      "Advanced multi-wavelength medical laser technology for painless, permanent reduction of unwanted hair across all skin phototypes.",
    heroSubtitle:
      "Get smooth, hair-free skin with gentle, painless laser technology.",
    duration: "15–60 mins",
    downtime: "None",
    resultsLast: "Permanent reduction",
    overview:
      "Medical Laser Hair Removal utilizes selective photothermolysis to target melanin (eumelanin) in hair follicles during the active anagen growth phase. Laser energy converts to thermal heat, destroying the hair germinal matrix and bulb while leaving surrounding dermal tissue unharmed. Integrated sapphire contact cooling ensures maximum patient safety and comfort across Fitzpatrick skin types I–VI.",
    subTreatments: [
      { title: "Facial Hair Laser Removal", description: "Precision targeting for upper lip, chin, jawline, sideburns, and full beard line shaping." },
      { title: "Body Hair Laser Removal", description: "Fast, uniform hair clearance for underarms, full arms, chest, back, abdomen, and legs." },
      { title: "Bikini & Intimate Laser Removal", description: "Gentle, comfortable hair reduction for bikini line, extended bikini, and Brazilian areas." },
      { title: "Full Body Laser Package", description: "Comprehensive full-body medical laser sessions tailored for total permanent hair clearance." },
    ],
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
    highlights: ["Permanent Hair Reduction", "Strong Cooling","Painless", "All Skin Phototypes"],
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
      "High-peak nanosecond Q-Switch-Laser laser for treating melasma, hyperpigmentation, freckles, age spots, and skin toning.",
    heroSubtitle:
      "Clear dark spots, sun freckles, and uneven skin tone for a brighter complexion.",
    duration: "15-20 mins",
    downtime: "None to 1 day",
    resultsLast: "Long-lasting clarity",
    overview:
      "The Q-Switched Nd:YAG Laser (1064nm & 532nm) delivers high-peak laser pulses in nanoseconds. Its photo-acoustic (photomechanical) shockwave shatters microscopic melanin clusters in the epidermis and dermis into micro-particles. These particles are naturally phagocytosed by tissue macrophages and eliminated via the lymphatic system without thermal damage to surrounding skin.",
    subTreatments: [
      { title: "Carbon Laser Peel (Hollywood Peel)", description: "Activated carbon lotion laser pass for pore tightening, acne control, and instant red-carpet radiance." },
      { title: "Melasma & Pigmentation Toning", description: "Low-fluence sub-thermolytic Q-switched laser toning to fade stubborn dermal melasma and PIH." },
      { title: "Freckle & Solar Lentigines Removal", description: "Targeted dual-wavelength pulses to eliminate epidermal sun spots, age spots, and freckles." },
      { title: "Laser Skin Bleaching & Toning", description: "Full-face pigment dispersion pass for uniform skin lightening and texture refinement." },
    ],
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
    highlights: ["Melasma ","Sun Spots", "Post Inflammatory HyperPigmentation"],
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
      "Deep-penetrating 1064nm long-pulsed laser for treating subspot, pigementing spot and tatoo removal",
    heroSubtitle:
      "Remove facial spider veins and boost collagen for firmer, clearer skin.",
    duration: "15-20 mins",
    downtime: "None to 1 day",
    resultsLast: "Long-lasting results",
    overview:
      "The 1064nm long-pulsed Nd:YAG Laser penetrates deeply into skin tissue (up to 4-6mm), making hemoglobin its primary target chromophore. It selectively coagulates broken facial capillary veins, telangiectasias, rosacea vascularity, and superficial spider veins while stimulating deep dermal collagen synthesis in darker skin phototypes (Fitzpatrick IV–VI).",
    subTreatments: [
      { title: "Facial Spider Vein & Telangiectasia Clearance", description: "Targeted laser coagulation of visible facial broken capillaries, nasal redness, and spider veins." },
      { title: "Superficial Vascular & Rosacea Therapy", description: "Diffuse vascular pass to reduce facial flushing, rosacea erythema, and cherry angiomas." },
      { title: "Deep Dermal Laser Rejuvenation", description: "Non-ablative 1064nm thermal pass stimulating deep collagen remodeling and skin firming." },
    ],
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
    highlights: ["Freckles","Improve skin texture and tone", "Deep Pigmentation"],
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
      "Advanced dual-wavelength laser photo-acoustic shattering of professional, amateur, and cosmetic tattoo ink pigments.",
    heroSubtitle:
      "Safely fade and remove unwanted tattoos with advanced laser care.",
    duration: "15-20 mins",
    downtime: "2–4 days",
    resultsLast: "Permanent removal",
    overview:
      "Medical Laser Tattoo Removal uses nanosecond ultra-short laser pulses (1064nm for black/dark blue inks; 532nm for red/orange inks) to break encapsulated tattoo ink particles beneath the dermis into microscopic fragments. Macrophages engulf these micro-particles, which are then naturally cleared by the lymphatic system.",
    subTreatments: [
      { title: "Black & Dark Ink Laser Removal", description: "High-penetration 1064nm laser targeting black, dark blue, and dark green tattoo inks." },
      { title: "Colored Tattoo Removal", description: "532nm wavelength laser targeting red, orange, and purple tattoo pigments." },
      { title: "Cosmetic & Eyebrow Tattoo Removal", description: "Gentle, precise pigment clearance for microblading and semi-permanent cosmetic makeup." },
    ],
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
      "Non-invasive Low-Level Light Therapy (LLLT) using clinical narrow-band wavelengths for acne clearance, wound healing, and collagen repair.",
    heroSubtitle:
      "Painless light therapy to clear active acne, calm redness, and heal your skin.",
    duration: "15-20 mins",
    downtime: "None",
    resultsLast: "Ongoing benefit",
    overview:
      "Medical LED Phototherapy delivers narrow-band non-thermal light emitting diode wavelengths. Blue light (415nm) excites endogenous porphyrins in Cutibacterium acnes, generating singlet oxygen that destroys bacteria. Red light (633nm) stimulates mitochondrial cytochrome c oxidase, boosting ATP production and collagen synthesis. Near-Infrared (830nm) penetrates deep tissue to suppress neurogenic inflammation and accelerate wound healing.",
    subTreatments: [
      { title: "Blue Light Acne Clearance (415nm)", description: "Targeted antibacterial phototherapy destroying active P. acnes bacteria without medication." },
      { title: "Red Light Collagen Rejuvenation (633nm)", description: "Mitochondrial stimulation boosting cellular ATP, collagen synthesis, and skin firmness." },
      { title: "Near-Infrared Healing & Recovery (830nm)", description: "Deep-tissue anti-inflammatory light therapy accelerating post-procedure wound repair." },
    ],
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
    highlights: ["Blue 415nm (Acne)", "Red 633nm (Collagen)" , "Green 525nm (Redness)"],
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
      "High-Intensity Focused Ultrasound delivering micro-thermal coagulation points into SMAS and dermal layers for non-surgical face lifting and body tightening.",
    heroSubtitle:
      "Lift and firm sagging skin on your face, neck, and body without surgery.",
    duration: "45–90 mins",
    downtime: "None",
    resultsLast: "12–18 months",
    overview:
      "HIFU (High-Intensity Focused Ultrasound) delivers micro-focused ultrasound energy to exact target depths: 4.5mm (Superficial Muscular Aponeurotic System - SMAS), 3.0mm (deep dermis), and 1.5mm (upper dermis) for facial lifting, as well as 6mm to 13mm for body subcutaneous fat and skin tightening. Thermal coagulation points (60-70°C) contract collagen fibers and trigger long-term neocollagenesis.",
    subTreatments: [
      { title: "HIFU SMAS Face & Jawline Lift", description: "Deep SMAS layer targeting to lift sagging jowls, sharpen jawline contours, and elevate mid-face." },
      { title: "HIFU Neck & Decolletage Tightening", description: "Firming loose neck skin, reducing double chin laxity, and smoothing horizontal necklace lines." },
      { title: "HIFU Body Sculpting & Firming", description: "Subcutaneous fat layer heating and skin tightening for abdomen, arms, flanks, and thighs." },
    ],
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
      "Multi-modality body sculpting integrating Cryolipolysis fat freezing, Ultrasonic Cavitation, Body RF skin tightening, and EMSculpt muscle building.",
    heroSubtitle:
      "Freeze stubborn fat, smooth cellulite, and tone your muscles with zero downtime.",
    duration: "45–60 mins",
    downtime: "None",
    resultsLast: "Long-lasting with stable weight",
    overview:
      "Our Body Contouring department combines 4 clinical technology platforms: Cryolipolysis (sub-zero controlled fat cell apoptosis), Ultrasonic Cavitation (30-40kHz sound waves rupturing fat cell membranes), Radiofrequency Body Tightening (dermal RF collagen contraction), and EMSculpt / HIFEM (High-Intensity Focused Electromagnetic fields inducing 20,000 supramaximal muscle contractions per session).",
    subTreatments: [
      { title: "Cryolipolysis (Fat Freezing)", description: "Targeted sub-zero cooling inducing permanent fat cell apoptosis for belly fat, love handles, double chin, and arms." },
      { title: "Ultrasonic Cavitation (Fat Melting)", description: "Low-frequency acoustic waves liquefying localized subcutaneous fat deposits for lymphatic drainage." },
      { title: "Body RF Skin Tightening", description: "Thermal radiofrequency heating to smooth stubborn cellulite and firm loose body skin." },
      { title: "EMSculpt (HIFEM Muscle Sculpting)", description: "Electromagnetic supramaximal contractions to build abdominal muscle definition and lift gluteal contours." },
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
      "Physician-supervised medical weight reduction programs combining lipotropic IV infusions, FDA-approved GLP-1 therapy, and targeted lipolytic injections.",
    heroSubtitle:
      "Lose weight safely with doctor-guided plans, metabolic drips, and appetite control.",
    duration: "15-20 mins",
    downtime: "None",
    resultsLast: "Sustained lifestyle result",
    overview:
      "Our Medical Weight Loss program delivers evidence-based metabolic protocols tailored to your baseline health profile. Interventions include GLP-1 / GIP receptor agonist prescription therapies (mimicking natural satiety incretin hormones to delay gastric emptying and control central appetite), Lipotropic IV Drips (MIC + L-Carnitine for hepatic lipid oxidation), and Mesotherapy Lipolysis (targeted fat-dissolving injections).",
    subTreatments: [
      { title: "Lipotropic Weight Reduction Drips", description: "Metabolic IV infusions of Methionine, Inositol, Choline (MIC), L-Carnitine, and B-complex for fat metabolism." },
      { title: "Prescriptive GLP-1 Metabolic Therapy", description: "Doctor-monitored GLP-1/GIP receptor agonist therapy to regulate appetite, reduce cravings, and reset metabolism." },
      { title: "Lipolytic Dissolving Injections", description: "Targeted Phosphatidylcholine / Deoxycholate (PC/DC) micro-injections to dissolve stubborn localized fat deposits." },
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
    highlights: ["Lipotropic Weight Reduction Drips", "Prescriptive GLP-1 Metabolic Therapy", "Lipolytic Dissolving Injections"],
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
      "Medical-grade chemical exfoliations using AHAs, BHAs, TCA, and natural spicules to purge pores, lighten hyperpigmentation, and smooth skin texture.",
    heroSubtitle:
      "Gently shed dull skin layers to reveal fresh, smooth, and spot-free skin.",
    duration: "10-20 mins",
    downtime: "None to 3 days",
    resultsLast: "Long-lasting clarity",
    overview:
      "Medical Chemical Peels utilize controlled clinical concentrations of Alpha-Hydroxy Acids (Glycolic/Lactic AHA for superficial cell renewal), Beta-Hydroxy Acid (Salicylic BHA for lipophilic pore penetration and comedolytic acne control), Trichloroacetic Acid (TCA for medium-depth dermal scar & pigment remodeling), and Natural Sea Spicules (bio-microneedles accelerating epidermal turnover).",
    subTreatments: [
      { title: "Glow & Brightening Peel", description: "Gentle Lactic & Glycolic AHA exfoliation restoring instant luminosity and event-ready radiance." },
      { title: "Salicylic Acne & Pore Peel", description: "Deep lipophilic BHA peel dissolving sebum impactions, unblocking pores, and clearing active acne." },
      { title: "Combination & TCA Pigmentation Peel", description: "Multi-acid blend targeting stubborn melasma, post-inflammatory hyperpigmentation, and sun damage." },
      { title: "Green Sea Spicule Bio-Peel", description: "100% natural algae spicule peel providing bio-microneedling cell turnover without synthetic chemicals." },
      { title: "Intimate Area Brightening Peel", description: "Specialized non-irritating depigmenting formulation for delicate intimate and underarm zones." },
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
    highlights: ["Glow & Brightening Peel", "Salicylic Acne Peel", "TCA Pigmentation Peel", "Green Sea Spicule Bio-Peel", "Intimate Area Brightening Peel"],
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
      "Autologous Platelet-Rich Plasma and Plasma Rich in Growth Factors for natural facial rejuvenation and collagen synthesis.",
    heroSubtitle:
      "Rejuvenate your face and lighten dark under-eyes using your body's natural healing power.",
    duration: "45–60 mins",
    downtime: "1 day",
    resultsLast: "6–12 months",
    overview:
      "Facial PRP and PRGF utilize concentrated autologous platelets harvested from your own blood sample. Rich in PDGF, TGF-β, VEGF, and EGF growth factors, micro-papule intradermal injections activate dermal fibroblasts, boost Type I collagen and elastin production, and accelerate ECM repair. PRGF technology specifically removes leukocytes to eliminate post-procedure swelling.",
    subTreatments: [
      { title: "Autologous Face PRP Rejuvenation", description: "Full-face micro-injections of concentrated platelet growth factors for skin elasticity and line smoothing." },
      { title: "Advanced PRGF Bio-Therapy", description: "Leukocyte-free growth factor plasma delivering anti-inflammatory skin repair with zero edema." },
      { title: "Periorbital PRP / Under-Eye Refresh", description: "Targeted growth factor micro-droplets to thicken delicate infraorbital skin and fade dark circles." },
    ],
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
    highlights: ["Autologous Face PRP", "Advanced PRGF Bio-Therapy" ,"Collagen & Tissue Regeneration"],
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
      "Targeted intradermal micro-injections of pharmaceutical-grade hyaluronic acid, vitamins, peptides, and depigmenting agents into the mesoderm.",
    heroSubtitle:
      "Feed your skin essential vitamins, hydration, and peptides for an instant glass-skin glow.",
    duration: "30–45 mins",
    downtime: "None to 1 day",
    resultsLast: "4–6 months",
    overview:
      "Mesotherapy involves precision intradermal micro-injections into the mesoderm layer (1–4mm depth). Formulated pharmaceutical cocktails containing Hyaluronic Acid, Tranexamic Acid, Glutathione, Niacinamide, Biomimetic Peptides, and Organic Silanol are delivered directly to skin cells, achieving up to 90% higher local absorption than topical formulations.",
    subTreatments: [
      { title: "Meso-Pigmentation & Whitening", description: "Targeted depigmenting blend with Tranexamic Acid, Glutathione, and Vitamin C to erase dark spots." },
      { title: "Meso-Acne & Sebum Control", description: "Anti-inflammatory botanical, zinc, and niacinamide micro-injections to suppress active acne breakouts." },
      { title: "Meso-Scar Remodeling", description: "Cell-regenerative peptide micro-injections stimulating collagen synthesis to elevate depressed acne scars." },
      { title: "Meso-Under Eye Dark Circles", description: "Vasoactive peptides and hyaluronic acid boosting periorbital micro-circulation to fade dark circles." },
      { title: "Meso-Glow & Glass Skin", description: "Non-crosslinked Hyaluronic Acid and multivitamin cocktail for immediate glass-skin hydration." },
      { title: "Meso-Hand Rejuvenation", description: "Intradermal hydration micro-droplets restoring volume and smoothness to aging hands." },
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
    highlights: ["Pigmentation & Whitening", "Acne & Sebum Control", "Under Eye Dark Circles", "Glow & Glass Skin", "Hand Rejuvenation"],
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
      "Automated Percutaneous Collagen Induction Therapy triggering natural wound healing, neocollagenesis, and skin remodeling.",
    heroSubtitle:
      "Smooth out acne scars, shrink enlarged pores, and firm your skin naturally.",
    duration: "45 mins",
    downtime: "1–2 days",
    resultsLast: "6–12 months",
    overview:
      "Medical Microneedling uses an automated motorized device with sterile micro-needles to create thousands of controlled micro-punctures into the papillary dermis (0.25mm–2.5mm depth). This triggers the three-phase wound healing cascade (inflammation, proliferation, remodeling), stimulating dermal fibroblasts to synthesize new Type I and III collagen and elastin while enhancing serum transdermal penetration.",
    subTreatments: [
      { title: "Collagen Induction Therapy", description: "Full-face automated microneedling pass for overall skin firmness, fine line reduction, and pore refinement." },
      { title: "Acne Scar Remodeling Microneedling", description: "Targeted depth microneedling breaking up fibrotic scar tissue to smooth rolling and boxcar scars." },
      { title: "Radiance & Pigmentation Microneedling", description: "Microneedling combined with transdermal depigmenting serums for uniform skin tone." },
    ],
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
    highlights: ["Collagen Induction Therapy", "Acne Scar Remodeling", "Radiance & Pigmentation Microneedling"],
    showBeforeAfter: true,
  },
  {
    slug: "mole-removal",
    department: "aesthetic",
    category: "Face & Body Procedures",
    name: "Mole Removal",
    typeTag: "NON SURGICAL PROCEDURE",
    hasDedicatedPage: true,
    shortDescription:
      "Painless radiofrequency ablation or micro-excision of benign facial and body moles, skin tags, warts, and seborrheic keratoses.",
    heroSubtitle:
      "Quickly and painlessly remove unwanted moles, warts, and skin tags.",
    duration: "15–20 mins",
    downtime: "3–5 days (small scab)",
    resultsLast: "Permanent removal",
    overview:
      "Our clinical Mole Removal procedure utilizes High-Frequency Radiofrequency (RF) micro-electrocautery ablation or sterile shave excision under local anesthesia. RF energy vaporizes benign skin lesions layer-by-layer flush with the skin surface, minimizing thermal collateral damage and promoting optimal scarless re-epithelialization.",
    subTreatments: [
      { title: "Radiofrequency Mole Ablation", description: "Precision thermal vaporization of raised or flat benign moles with minimal risk of scar formation." },
      { title: "Skin Tag & Acrochordon Removal", description: "Rapid RF micro-ablation of annoying skin tags on neck, underarms, and body flexures." },
      { title: "Wart & Seborrheic Keratosis Removal", description: "Complete ablation of viral warts, verrucae, and raised seborrheic keratosis lesions." },
    ],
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
    highlights: ["Radiofrequency Mole Ablation", "Skin Tag Removal", "Wart & Keratosis Removal"],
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
      "FDA-approved Botulinum Toxin micro-injections for dynamic wrinkle smoothing, masseter facial slimming, hyperhidrosis, and chronic migraine relief.",
    heroSubtitle:
      "Smooth wrinkles on your forehead and eyes, slim your jawline, or stop heavy sweating.",
    duration: "15–30 mins",
    downtime: "None",
    resultsLast: "4–6 months",
    overview:
      "Botox (Botulinum Toxin Type A) works by cleaving SNAP-25 protein, temporarily blocking acetylcholine release at neuromuscular and neuroglandular junctions. Injected by experienced physicians, it relaxes hyperactive facial expression muscles to smooth dynamic wrinkles, slims masseter muscles for jawline refinement, inhibits eccrine sweat gland hyperhidrosis, and relieves chronic pericranial tension migraines.",
    subTreatments: [
      { title: "Dynamic Anti-Wrinkle Botox", description: "Precision micro-injections relaxing facial expression muscles to smooth forehead, glabella frown, and crow's feet lines." },
      { title: "Masseter Botox & Jaw Slimming", description: "Targeted masseter muscle relaxation to achieve V-line facial slimming and relieve teeth grinding (bruxism)." },
      { title: "Hyperhidrosis Sweat Control", description: "Sympathetic cholinergic block providing 85%+ reduction in axillary underarm, palmar, or plantar sweating." },
      { title: "Chronic Migraine Relief Protocol", description: "Physician-guided pericranial micro-injections alleviating chronic tension and migraine headaches." },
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
    highlights: ["Dynamic Anti-Wrinkle Botox", "Masseter Botox & Jaw Slimming", "Hyperhidrosis Sweat Control", "Chronic Migraine Relief"],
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
      "Premium cross-linked Hyaluronic Acid fillers to restore lost facial volume, refine feature symmetry, and sculpt natural contours.",
    heroSubtitle:
      "Restore lost volume and shape your lips, chin, jawline, or cheeks naturally.",
    duration: "30–60 mins",
    downtime: "1–2 days",
    resultsLast: "9–24 months",
    overview:
      "Dermal & Body Fillers utilize biocompatible cross-linked Hyaluronic Acid (HA) gel to replace age-related structural volume loss, refine facial proportions, smooth deep nasolabial folds, and contour anatomical features. Fillers integrate naturally into dermal tissue and are fully reversible using Hyaluronidase enzyme.",
    subTreatments: [
      { title: "Tear Trough & Under Eye Filler", description: "Smooths infraorbital hollows and eliminates dark under-eye shadowing for a refreshed look." },
      { title: "Lip Augmentation & Contouring", description: "Enhances lip volume, defines vermilion borders, corrects asymmetry, and smooths lip texture." },
      { title: "Chin & Jawline Sculpting", description: "Projects weak chin profiles, corrects micrognathia, and sharpens mandibular jawline angles." },
      { title: "Liquid Rhinoplasty (Nose Filler)", description: "Smooths dorsal humps and elevates nasal tip non-surgically with instant results." },
      { title: "Cheek & Midface Volumization", description: "Restores malar volume loss and elevates cheekbones for a lifted facial structure." },
      { title: "Non-Surgical Body Contour Filler", description: "High-density hyaluronic acid body fillers for subtle volume sculpting." },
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
    highlights: ["Tear Trough & Under Eye Filler", "Lip Augmentation & Contouring", "Chin & Jawline Sculpting", "Liquid Rhinoplasty", "Cheek & Midface Volumization"],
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
      "Absorbable PDO/PLLA barbed thread vectors inserted sub-dermally to mechanically elevate sagging cheeks, jowls, and neck skin.",
    heroSubtitle:
      "Instantly lift sagging cheeks, jowls, and neck skin with absorbable threads.",
    duration: "45–60 mins",
    downtime: "3–5 days",
    resultsLast: "12–24 months",
    overview:
      "Non-Surgical Thread Lifting involves placing absorbable Polydioxanone (PDO) or Poly-L-Lactic Acid (PLLA) barbed threads beneath the skin using atraumatic blunt cannulas. Micro-barbs anchor into lax subdermal tissue to provide immediate mechanical vector elevation. As threads dissolve over 6–8 months, they stimulate long-term neocollagenesis along insertion pathways.",
    subTreatments: [
      { title: "Midface & Cheek Vector Thread Lift", description: "Mechanical elevation of sagging cheek fat pads and softening of deep nasolabial folds." },
      { title: "Lower Face & Jowl Definition Thread Lift", description: "Lifting lax lower jawline jowls and sharpening mandibular neck-jawline angles." },
      { title: "Fox Eye & Eyebrow Lift Threads", description: "Lateral temporal vector lifting for elevated brows and refreshed eye contour." },
      { title: "Neck Tightening Thread Lift", description: "Submental and neck vector elevation to smooth lax neck skin and double chin." },
    ],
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
    highlights: ["Midface & Cheek Vector Lift", "Aptos", "Lower Face & Jowl Definition", "Fox Eye & Eyebrow Lift Threads", "Neck Tightening Thread Lift"],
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
      "Micro-needling transdermal infusion of nutrient serums and natural mineral pigments for a semi-permanent radiant foundation glow.",
    heroSubtitle:
      "Enjoy an even, makeup-free foundation glow that lasts for months.",
    duration: "45 mins",
    downtime: "None",
    resultsLast: "3–4 months (after course)",
    overview:
      "BB-Glow combines nano-microneedling with botanical nutrient serums, niacinamide, and natural mineral pigments (titanium dioxide/iron oxide). The non-invasive transdermal infusion evens skin tone discolouration, camouflages dark circles and redness, and delivers a luminous, semi-permanent foundation effect.",
    subTreatments: [
      { title: "Full Face BB-Glow Radiance", description: "Transdermal mineral pigment infusion for uniform skin tone brightening and foundation effect." },
      { title: "Under-Eye Camouflage BB-Glow", description: "Targeted pigment micro-infusion to lighten dark periorbital circles and shadows." },
      { title: "Intensive Niacinamide & Peptide BB-Glow", description: "Combines tone evening with antioxidant peptide hydration for active skin nourishment." },
    ],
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
    highlights: ["Full Face BB-Glow Radiance", "Under-Eye Camouflage BB-Glow", "Intensive Niacinamide & Peptide BB-Glow"],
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
      "Synergistic clinical procedure combining medical microneedling with concentrated autologous PRP growth factors for deep tissue repair.",
    heroSubtitle:
      "Combine microneedling with natural blood plasma to smooth deep scars and wrinkles.",
    duration: "60 mins",
    downtime: "1–2 days",
    resultsLast: "9–12 months",
    overview:
      "The Vampire Facial pairs automated medical microneedling with topically applied autologous Platelet-Rich Plasma (PRP). Microneedling micro-channels allow PRP growth factors (PDGF, VEGF, EGF, TGF-β) to penetrate directly into active dermal stem cell layers, accelerating collagen synthesis, scar remodeling, and dermal thickening.",
    subTreatments: [
      { title: "Classic Vampire Facial", description: "Full-face microneedling bathed in autologous PRP growth factor plasma for anti-aging and texture." },
      { title: "Vampire Acne Scar Remodeling", description: "Targeted deep microneedling and PRP drive to elevate pitted acne scars and smooth roughness." },
      { title: "Vampire Periorbital & Lip Refresh", description: "Gentle microneedling with PRP focusing on under-eye lines, dark circles, and fine lip creases." },
    ],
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
    highlights: ["Classic Vampire Facial", "Vampire Acne Scar Remodeling", "Vampire Periorbital & Lip Refresh"],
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
      "Intravenous master antioxidant Glutathione and high-dose Vitamin C infusions for systemic skin brightening and cellular detoxification.",
    heroSubtitle:
      "Brighten your full-body skin tone and detoxify from within with Glutathione IV drips.",
    duration: "15-20 mins",
    downtime: "None",
    resultsLast: "Ongoing with maintenance",
    overview:
      "High-dose Glutathione IV Therapy delivers the body's master antioxidant directly into the bloodstream combined with L-Ascorbic Acid (Vitamin C). Glutathione inhibits the tyrosinase enzyme (converting dark eumelanin to lighter pheomelanin), neutralizes systemic free radicals, and supports hepatic Phase II detox for whole-body skin brightening.",
    subTreatments: [
      { title: "Master Glutathione Brightening Drip", description: "High-potency Glutathione + Vitamin C IV drip for systemic skin tone lightening." },
      { title: "Advanced Radiance & Alpha-Lipoic Drip", description: "Glutathione combined with Alpha-Lipoic Acid for enhanced antioxidant synergy and liver detox." },
      { title: "Maintenance Skin Brightening Therapy", description: "Periodic IV infusion sessions maintaining whole-body glow and immune resilience." },
    ],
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
    highlights: ["Master Glutathione Brightening Drip", "Advanced Radiance & Alpha-Lipoic Drip", "Maintenance Skin Brightening Therapy"],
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
      "Fractional technology delivering thermal radiofrequency energy through insulated gold-plated micro-needles into deep subdermal layers.",
    heroSubtitle:
      "Combine tiny needles with warm radiofrequency heat to tighten loose skin and erase deep acne scars.",
    duration: "45–60 mins",
    downtime: "2–3 days",
    resultsLast: "12–18 months",
    overview:
      "Radiofrequency Microneedling combines gold-plated micro-needles with fractional thermal RF energy. Needles penetrate to precise depths (0.5mm–4.0mm), delivering controlled electro-thermal energy directly into the dermis while sparing the epidermis. This induces deep dermal thermal coagulation, collagen fiber contraction, and powerful remodeling of fibrotic acne scars and lax tissue.",
    subTreatments: [
      { title: "Deep Acne Scar RF Remodeling", description: "High-energy fractional RF targeting severe boxcar, rolling, and icepick acne scars." },
      { title: "Lower Face & Jawline RF Tightening", description: "Subdermal thermal RF energy tightening jowls, double chin laxity, and neck skin." },
      { title: "Pore & Texture Refinement RF", description: "Superficial fractional RF pass smoothing enlarged pores and fine skin crepiness." },
    ],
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
    highlights: ["Deep Acne Scar RF Remodeling", "Lower Face & Jawline RF Tightening", "Pore & Texture Refinement RF"],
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
      "Cutting-edge stem cell nanovesicle therapy containing billions of growth factors, microRNAs, and peptides for cellular skin regeneration.",
    heroSubtitle:
      "Next-generation cell repair to heal scars fast and reverse signs of aging.",
    duration: "45 mins",
    downtime: "1 day",
    resultsLast: "12+ months",
    overview:
      "Exosomes are purified stem-cell derived extracellular nanovesicles (30–150nm) encapsulating billions of growth factors, microRNAs, and signaling peptides. Delivered transdermally via microneedling, exosomes reprogram damaged recipient cells, downregulate pro-inflammatory cytokines, accelerate tissue repair, and stimulate potent neocollagenesis.",
    subTreatments: [
      { title: "Facial Regenerative Bio-Exosome Therapy", description: "Full-face cellular signaling pass restoring youthful density, elasticity, and radiance." },
      { title: "Exosome Post-Acne Scar Remodeling", description: "Targeted bio-exosome infusion accelerating deep scar matrix repair and wound healing." },
      { title: "Exosome & RF Microneedling Synergy", description: "Combining deep thermal RF stimulation with exosome cell signaling for maximum anti-aging." },
    ],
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
    highlights: ["Facial Bio-Exosome Therapy", "Exosome Post-Acne Scar Remodeling", "Stimulate Collagen & Elastin"],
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
      "Poly-L-Lactic Acid micro-particles that stimulate your body's own tissue to build natural structural collagen over time.",
    heroSubtitle:
      "Help your skin rebuild its own natural collagen for smooth, youthful volume that lasts over 2 years.",
    duration: "45 mins",
    downtime: "1–2 days",
    resultsLast: "24+ months",
    overview:
      "PLLA Biostimulators utilize micro-particles of Poly-L-Lactic Acid suspended in sterile water. Injected into the deep sub-dermal plane, PLLA triggers a controlled sub-clinical neocollagenesis response. Fibroblasts deposit new Type I collagen over 4–12 weeks, gradually rebuilding lost facial volume and restoring structural support with results lasting over 2 years.",
    subTreatments: [
      { title: "Mid-Face & Temple Volume Restoration", description: "Gradual collagen volumization filling hollow cheeks, mid-face deficits, and sunken temples." },
      { title: "Lower Face & Jawline Sculpting", description: "Improving skin thickness, firming jowl laxity, and defining lower facial architecture." },
      { title: "Decolletage & Neck Biostimulation", description: "Rebuilding structural collagen in crepey neck skin and chest lines." },
    ],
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
    highlights: ["Mid-Face & Temple Volume Restoration", "Lower Face & Jawline Sculpting", "Decolletage & Neck Biostimulation" ],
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
      "High-concentration thermally cross-linked Hyaluronic Acid injected across 5 BAP points to bio-remodel crepey, lax skin on face & neck.",
    heroSubtitle:
      "Deeply hydrate and firm thin, aging skin on your face and neck with pure Hyaluronic Acid.",
    duration: "45 mins",
    downtime: "None (small bumps for 12 hours)",
    resultsLast: "6–9 months",
    overview:
      "Profhilo is an injectable skin bio-remodeler containing 64mg of ultra-pure Hyaluronic Acid (H-HA & L-HA hybrid cooperative complexes). Administered via the Bio-Aesthetic Points (BAP) technique (5 strategic injection sites per side), Profhilo diffuses through tissue, stimulating 4 types of collagen and elastin to firm crepey skin without adding unnatural artificial volume.",
    subTreatments: [
      { title: "Profhilo BAP Face Bio-Remodeling", description: "5-point injection protocol per side delivering deep hydration, elasticity, and skin tightening." },
      { title: "Profhilo Neck & Decolletage Lift", description: "Strategic BAP protocol smoothing horizontal neck lines and firming lax neck skin." },
      { title: "Profhilo Body & Hand Bio-Remodeling", description: "Bio-remodeling crepey skin on aging hands, arms, and knees." },
    ],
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
    highlights: ["Profhilo BAP Face Bio-Remodeling", "Profhilo Neck & Decolletage Lift", "Profhilo Body & Hand Bio-Remodeling" ,"Deeply hydrates & Rejuvenate Skin"],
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
      "Purified DNA polynucleotide chains (PDRN/PN) to repair cellular damage, thicken delicate skin, and eliminate under-eye dark circles.",
    heroSubtitle:
      "Repair thin skin and lighten dark under-eye circles naturally without puffiness.",
    duration: "15-20 mins",
    downtime: "1 day",
    resultsLast: "6–12 months",
    overview:
      "Polynucleotides (PN/PDRN) are purified DNA fractions derived from natural salmon DNA. They bind to cell adenosine A2A receptors, stimulating fibroblast proliferation, ECM repair, angiogenesis, and anti-inflammatory pathways. Polynucleotides are ideal for delicate zones like the under-eye area, thickening thin periorbital skin without attracting excess water.",
    subTreatments: [
      { title: "Periorbital Dark Circle & Tear Trough Therapy", description: "Thickens delicate under-eye skin and fades dark circles without fluid retention or puffiness." },
      { title: "Full Face Polynucleotide Bio-Regeneration", description: "Repairs cellular DNA damage, boosts elasticity, and restores skin resilience." },
      { title: "Neck & Decolletage Repair", description: "Smooths horizontal necklace lines and improves lax neck skin density." },
      { title: "Hand Bio-Rejuvenation Therapy", description: "Restores hydration and skin thickness to thinning, vein-prominent hands." },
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
    highlights: ["Periorbital Dark Circle Therapy", "Full Face Polynucleotide Bio-Regeneration", "Neck & Decolletage Repair", "Hand Bio-Rejuvenation"],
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
      "Lightweight micro-droplet Hyaluronic Acid injections to deeply hydrate lip tissue and smooth fine lines without adding heavy volume.",
    heroSubtitle:
      "Deeply hydrate dry lips and smooth fine lip lines without making them look puffy or oversized.",
    duration: "20 mins",
    downtime: "None to 1 day",
    resultsLast: "4–6 months",
    overview:
      "Lip Boosters utilize ultra-lightweight, non-crosslinked or low-viscosity Hyaluronic Acid micro-droplet injections. Designed to deeply hydrate dry lip mucosa, smooth fine vertical lip creases, and restore soft, natural shine without creating rigid structural projection or unnatural volume.",
    subTreatments: [
      { title: "Deep Lip Mucosa Hydration", description: "Intense moisture replenishment for dry, chapped lips from within." },
      { title: "Perioral & Smoker's Line Smoothing", description: "Softening fine vertical lines and creases around lip borders." },
      { title: "Lip Texture & Natural Sheen Refresh", description: "Restoring smooth, pillowy lip texture and soft natural shine." },
    ],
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
    highlights: ["Deep Lip Mucosa Hydration", "Perioral Line Smoothing", "Lip Texture Refresh"],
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
      "Intravenous Coenzyme NAD+ infusions to repair mitochondrial DNA, activate Sirtuin longevity enzymes, and combat cellular fatigue.",
    heroSubtitle:
      "Boost your energy, clear brain fog, and recharge your body cells with NAD+ IV therapy.",
    duration: "15-20 mins",
    downtime: "None",
    resultsLast: "Cumulative longevity benefits",
    overview:
      "Nicotinamide Adenine Dinucleotide (NAD+) is an essential cellular coenzyme present in all living cells. IV NAD+ Therapy directly fuels mitochondrial ATP synthesis, activates Sirtuin enzymes (SIRT1–SIRT7) for DNA repair and longevity, regulates PARP enzymes, and reverses cellular fatigue, brain fog, and metabolic decline.",
    subTreatments: [
      { title: "Longevity & Cellular Anti-Aging Drip", description: "500mg NAD+ infusion fueling mitochondria, repairing DNA, and activating Sirtuin longevity pathways." },
      { title: "Neuro-Clarity & Brain Fog Reset", description: "Targeted NAD+ protocol enhancing mental focus, memory, and cognitive clarity." },
      { title: "Executive Metabolic Recovery Drip", description: "High-dose NAD+ therapy restoring physical energy, athletic recovery, and burnout resilience." },
    ],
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
    highlights: ["Longevity Anti-Aging Drip", "Neuro-Clarity & Brain Fog Reset", "Executive Metabolic Recovery Drip"],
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
      "Comprehensive systemic IV detox infusion featuring Alpha-Lipoic Acid, Glutathione, and minerals to clear free radicals and liver toxins.",
    heroSubtitle:
      "Flush out harmful toxins, boost your energy, and refresh tired skin with IV antioxidants.",
    duration: "15-20 mins",
    downtime: "None",
    resultsLast: "Immediate wellness",
    overview:
      "DFJ Medical Detox Therapy combines potent intracellular free-radical scavengers (Alpha-Lipoic Acid, Reduced Glutathione, Selenium, High-Dose Vitamin C, and Essential Minerals). It supports Phase I and Phase II liver detoxification pathways, neutralizes heavy metal oxidants, and restores systemic cellular vitality.",
    subTreatments: [
      { title: "Hepatic & Cellular Detox Drip", description: "Alpha-Lipoic Acid and Glutathione infusion optimizing liver detoxification and clearing dull skin." },
      { title: "Heavy Metal & Environmental Flush", description: "Antioxidant and mineral IV protocol neutralizing free radicals and environmental toxins." },
      { title: "Radiance & Burnout Reset Drip", description: "Revitalizing detox blend combating physical fatigue, stress, and skin sluggishness." },
    ],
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
    highlights: ["Hepatic & Cellular Detox Drip", "Heavy Metal & Environmental Flush", "Radiance & Burnout Reset Drip"],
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
      "FDA-approved Poly-L-Lactic Acid (PLLA-SCA) collagen biostimulator to rebuild deep facial structural volume for over 2 years.",
    heroSubtitle:
      "Restore lost cheek and facial volume gradually with long-lasting collagen stimulation.",
    duration: "45 mins",
    downtime: "1–2 days",
    resultsLast: "2+ years",
    overview:
      "Sculptra Aesthetic is an FDA-approved biostimulatory injectable containing micro-particles of Poly-L-Lactic Acid (PLLA-SCA). Injected into the deep sub-dermal plane, Sculptra gradually replaces lost structural collagen over 2–3 sessions, restoring mid-face volume, hollow temples, and deep nasolabial folds for over 24 months.",
    subTreatments: [
      { title: "Facial Structural Foundation Restoration", description: "Deep collagen replacement filling hollow cheeks, mid-face volume loss, and sunken temples." },
      { title: "Lower Face & Jawline Architecture", description: "Firming lower facial laxity, defining jawline structure, and improving skin density." },
      { title: "Nasolabial & Marionette Fold Softening", description: "Gradual biostimulatory softening of deep facial smile lines and marionette creases." },
    ],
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
    highlights: ["Facial Structural Volume Restoration", "Lower Face & Jawline Architecture", "Nasolabial Fold Softening","Enhances Facial Contours"],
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
      "Minor surgical release of tethered fibrotic bands underneath depressed acne scars to permanently elevate skin.",
    heroSubtitle:
      "Release deep, pulled-down acne scars so your skin surface becomes smooth again.",
    duration: "30–45 mins",
    downtime: "3–5 days (mild bruising)",
    resultsLast: "Permanent scar release",
    overview:
      "Subcision for Scars utilizes a specialized Nokor needle or blunt micro-cannula inserted subcutaneously beneath tethered scars (rolling acne scars, surgical scars, post-traumatic scars). Severing the fibrotic bands pulling the skin downward releases the depression, while the resulting sub-dermal blood pooling stimulates new collagen formation.",
    subTreatments: [
      { title: "Tethered Acne Scar Subcision", description: "Severing deep fibrous bands beneath rolling and boxcar acne scars for permanent elevation." },
      { title: "Surgical & Post-Traumatic Scar Release", description: "Subcutaneous release of fibrotic tethered surgical or injury scar tissue." },
      { title: "Combined Subcision + PRP / Filler Elevation", description: "Subcision paired with autologous PRP or hyaluronic filler to immediately fill the released cavity." },
    ],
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
    highlights: ["Tethered Acne Scar Subcision", "Surgical & Post-Traumatic Scar Release", "Combined Subcision + PRP / Filler Elevation"],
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
      "Platelet-Rich Plasma scalp injections to arrest hair fall, awaken dormant follicles, and increase hair density.",
    heroSubtitle:
      "Stop hair fall and thicken thinning hair using natural growth factors from your own blood.",
    duration: "45 mins",
    downtime: "1 day",
    resultsLast: "6–12 months",
    overview:
      "Hair PRP concentrates active autologous growth factors (PDGF, VEGF, bFGF, IGF-1) from your blood sample and injects them into scalp dermal papilla tissue. Growth factors stimulate follicular micro-circulation, activate Wnt/β-catenin pathways, prolong the active anagen growth phase, and convert miniaturized hairs into thick terminal hair shafts.",
    subTreatments: [
      { title: "Scalp Hair Loss & Thinning PRP", description: "Targeted scalp micro-injections for androgenetic alopecia and telogen effluvium hair fall." },
      { title: "Hairline & Crown Density PRP", description: "Concentrated PRP injections targeting receding temples, hairline, and crown balding." },
      { title: "Post-Hair Transplant PRP Booster", description: "Accelerating graft healing, blood supply integration, and early hair growth post-transplant." },
    ],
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
    highlights: ["Scalp Hair Loss PRP", "Hairline & Crown Density PRP", "Post-Transplant PRP Booster"],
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
      "Advanced Plasma Rich in Growth Factors specifically formulated for leukocyte-free, anti-inflammatory scalp hair regeneration.",
    heroSubtitle:
      "Supercharge hair growth and nourish weak hair roots with gentle, pain-free growth plasma.",
    duration: "45 mins",
    downtime: "None",
    resultsLast: "6–12 months",
    overview:
      "PRGF (Endoret) is a refined autologous plasma protocol that isolates specific hair growth factors while eliminating pro-inflammatory white blood cells and erythrocytes. It stimulates hair follicle stem cell division and dermal papilla vascularization without causing post-injection scalp inflammation or pain.",
    subTreatments: [
      { title: "Leukocyte-Free Scalp PRGF Therapy", description: "Pure anti-inflammatory growth factor injections ideal for sensitive scalps and androgenetic hair loss." },
      { title: "Hair Follicle Stem Cell Activation", description: "Re-activating dormant miniaturized hair bulbs and prolonging anagen growth." },
      { title: "Preventive Hair Loss Maintenance PRGF", description: "Periodic maintenance protocol to preserve scalp health, hair thickness, and follicle density." },
    ],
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
    highlights: ["Leukocyte-Free Scalp PRGF", "Hair Follicle Stem Cell Activation", "Preventive Maintenance PRGF"],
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
      "Automated scalp microneedling to stimulate hair growth factors, activate Wnt signaling, and boost peptide absorption.",
    heroSubtitle:
      "Wake up sleeping hair follicles and help hair serums absorb up to 5 times better.",
    duration: "15-20 mins",
    downtime: "1 day",
    resultsLast: "Cumulative boost",
    overview:
      "Scalp Microneedling uses motorized micro-needles to create controlled micro-punctures into the scalp dermis (0.5mm–1.5mm depth). This activates localized Wnt3a/β-catenin hair growth signaling pathways, recruits dermal papilla stem cells, and increases transdermal absorption of topical hair peptides and growth serums by up to 5x.",
    subTreatments: [
      { title: "Wnt-Signaling Scalp Microneedling", description: "Automated micro-perforation triggering localized hair growth signaling and stem cell recruitment." },
      { title: "Serum Absorption Booster Microneedling", description: "Enhancing transdermal penetration of active hair growth peptides, minoxidil, and stem cell serums." },
      { title: "Scalp Micro-Circulation & Collagen Induction", description: "Improving scalp blood supply, vascularity, and dermal matrix thickness." },
    ],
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
    highlights: ["Wnt-Signaling Scalp Microneedling", "Serum Absorption Booster", "Scalp Micro-Circulation Induction"],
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
      "Biotech stem-cell nanovesicle scalp therapy containing billions of growth factors and microRNAs for advanced hair regeneration.",
    heroSubtitle:
      "Turn fine, thinning hair back into thick, healthy hair with powerful biotech cell signals.",
    duration: "45 mins",
    downtime: "None",
    resultsLast: "12+ months",
    overview:
      "Hair Exosomes deliver billions of purified stem-cell derived extracellular nanovesicles directly to hair papilla cells. Rich in hair-specific miRNAs (miRNA-21, miRNA-125b) and growth factors, exosomes downregulate DHT-induced follicle apoptosis, reverse follicle miniaturization, and promote dense terminal hair growth.",
    subTreatments: [
      { title: "Advanced Scalp Bio-Exosome Regeneration", description: "Billions of stem nanovesicles targeting genetic pattern hair loss and diffuse thinning." },
      { title: "Follicle Miniaturization Reversal Exosomes", description: "Converting fine, miniaturized vellus hairs back into thick, healthy terminal hair shafts." },
      { title: "Non-Surgical Hair Density Restoration", description: "High-potency exosome micro-infusion for comprehensive scalp hair restoration." },
    ],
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
    highlights: ["Advanced Scalp Bio-Exosomes", "Follicle Miniaturization Reversal", "Non-Surgical Hair Density Restoration"],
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
      "Sustained-release peptide and Hyaluronic Acid complex injected into scalp tissue to revitalize weak hair follicles and block DHT.",
    heroSubtitle:
      "Nourish weak scalp roots continuously for 14 days to stop hair loss and boost density.",
    duration: "45 mins",
    downtime: "None",
    resultsLast: "6–9 months",
    overview:
      "Hair Filler is a specialized scalp injectable combining non-crosslinked Hyaluronic Acid with 7 biomimetic hair-growth peptides (e.g., Decapeptide-18, Oligopeptide-54). It provides a 14-day continuous slow release of nutrients into scalp tissue, promoting scalp angiogenesis, hydrating hair bulbs, and inhibiting local 5-alpha reductase (DHT enzyme).",
    subTreatments: [
      { title: "Sustained-Release Peptide Scalp Injection", description: "14-day continuous growth peptide release nourishing weak hair follicles and boosting density." },
      { title: "DHT Blockade & Follicle Revitalization", description: "Biomimetic peptide complex targeting local 5-alpha reductase to combat hormone-induced hair loss." },
      { title: "Scalp Hydration & Micro-Circulation Complex", description: "Hyaluronic acid and peptide infusion improving scalp micro-blood vessel flow and tissue health." },
    ],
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
    highlights: ["Sustained-Release Peptide Injection", "DHT Blockade Revitalization", "Scalp Hydration & Micro-Circulation"],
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
      "Thermal radiofrequency microneedling delivering heat energy into the scalp dermis to stimulate dermal papilla cells and vascularity.",
    heroSubtitle:
      "Use gentle warmth and micro-needles to strengthen hair roots and boost scalp blood flow.",
    duration: "45 mins",
    downtime: "1 day",
    resultsLast: "12+ months",
    overview:
      "Hair RF Microneedling delivers controlled thermal radiofrequency energy into the scalp dermal matrix (1.0mm–2.0mm depth). Thermal heat shock proteins (HSP) activate hair dermal papilla cells, stimulate micro-vascular blood supply around hair bulbs, and enhance scalp dermal thickness.",
    subTreatments: [
      { title: "Thermal Scalp Remodeling RF", description: "Fractional RF thermal energy stimulating hair dermal papilla cells and scalp matrix repair." },
      { title: "Scalp Dermal Matrix & Vascular RF", description: "Increasing scalp micro-vascular blood supply and strengthening hair follicle anchoring." },
      { title: "Synergistic Scalp RF + Exosome Infusion", description: "Combining scalp thermal RF stimulation with regenerative exosome nanovesicles for maximum growth." },
    ],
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
    highlights: ["Thermal Scalp Remodeling RF", "Scalp Dermal Matrix & Vascular RF", "Scalp RF + Exosome Synergy"],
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
      "Permanent surgical hair restoration using microscopic Follicular Unit Extraction (FUE) techniques.",
    heroSubtitle:
      "Permanently restore your hairline and balding crown with natural FUE hair transplantation.",
    duration: "4–8 hours",
    downtime: "5–7 days",
    resultsLast: "Permanent",
    overview:
      "Follicular Unit Extraction (FUE) is a permanent surgical hair restoration technique. Individual DHT-resistant follicular units (containing 1–4 hair shafts) are micro-harvested from the donor occipital scalp using precision micro-punches (0.7mm–0.9mm) under local anesthesia. Grafts are meticulously implanted into micro-channels in the recipient hairline or crown at natural growth angles and direction.",
    subTreatments: [
      { title: "FUE Hairline Design & Reconstruction", description: "Precision natural hairline restoration using single-hair follicular units for seamless aesthetics." },
      { title: "Crown & Vertex Density FUE Transplant", description: "Dense packing of multi-hair follicular units to permanently restore crown balding zones." },
      { title: "Beard & Eyebrow FUE Transplantation", description: "Micro-graft FUE transplantation for sparse facial beard lines, sideburns, or eyebrows." },
      { title: "Unshaven / Long Hair FUE Transplant", description: "Discreet graft harvesting and placement without shaving the entire target recipient area." },
    ],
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
    highlights: ["FUE Hairline Reconstruction", "Crown Density FUE Transplant", "Beard & Eyebrow FUE", "Unshaven FUE Transplant"],
    showBeforeAfter: true,
  },
];
