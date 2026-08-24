import { Treatment } from "./types";

export const gynecologyTreatments: Treatment[] = [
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
    relatedSlugs: ["pmos", "hsg-tube-test", "endometriosis-adenomyosis"],
    highlights: ["IVF (In Vitro Fertilization)", "IUI (Intrauterine Insemination)", "Ovulation Induction"],
    concerns: ["Infertility", "Fertility Options"],
    showBeforeAfter: false
  },
  {
    slug: "pmos",
    department: "gynecology",
    name: "PMOS / PCOD Management",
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
    concerns: ["PMOS", "Irregular Periods", "Hormonal Imbalance"],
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
    relatedSlugs: ["pmos", "fibroids", "endometriosis-adenomyosis"],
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
    relatedSlugs: ["pmos", "laparoscopic-surgery", "endometriosis-adenomyosis"],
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
    duration: "Consultaion Based",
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
    duration: "45 mins",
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
    duration: "Consultaion Based",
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
    relatedSlugs: ["infertility", "laparoscopic-surgery", "pmos"],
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
    duration: "30 mins",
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

];
