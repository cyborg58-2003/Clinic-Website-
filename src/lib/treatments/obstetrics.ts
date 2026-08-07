import { Treatment } from "./types";

export const obstetricsTreatments: Treatment[] = [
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
    duration: "Consultation Based",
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
    duration: "Consultation Based",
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
    duration: "Consultation Based",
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

];
