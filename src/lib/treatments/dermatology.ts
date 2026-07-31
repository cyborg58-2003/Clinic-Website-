import { Treatment } from "./types";

export const dermatologyTreatments: Treatment[] = [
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
