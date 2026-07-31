import { Treatment } from "./types";

export const aestheticgynecologyTreatments: Treatment[] = [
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

];
