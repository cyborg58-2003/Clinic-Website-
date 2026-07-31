export interface BlogPostBlock {
  type: "heading" | "paragraph" | "list";
  text?: string;
  items?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  category: "gynecology" | "aesthetics" | "obstetrics" | "aesthetic-gynecology";
  categoryLabel: string;
  publishedDate: string;
  author: string;
  readingTime: string;
  content: BlogPostBlock[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "understanding-pcos-early-signs",
    title: "Understanding PCOS: Early Signs to Watch For",
    excerpt:
      "PCOS affects millions of women worldwide. Learn the warning signs, metabolic impacts, and how early interventions can support your hormonal balance.",
    coverImage: "https://picsum.photos/seed/pcos/800/500",
    category: "gynecology",
    categoryLabel: "Gynecological Concerns",
    publishedDate: "June 28, 2026",
    author: "Dr. Farha Javaid",
    readingTime: "5 min read",
    content: [
      {
        type: "paragraph",
        text: "Polycystic Ovary Syndrome (PCOS) is one of the most common endocrine disorders in women of reproductive age. Despite its prevalence, many cases remain undiagnosed due to varying symptoms. Recognizing the signs early is essential to preventing long-term metabolic conditions.",
      },
      {
        type: "heading",
        text: "Common Warning Signs of PCOS",
      },
      {
        type: "paragraph",
        text: "PCOS presents through a range of physical indicators. The most prominent signs include:",
      },
      {
        type: "list",
        items: [
          "Irregular or Absent Cycles: Skipped, highly delayed, or heavy menstrual bleeding.",
          "Hirsutism: Excess hair growth on the face, chest, and back caused by androgen elevation.",
          "Hormonal Acne: Stubborn breakouts along the jawline that resist over-the-counter treatments.",
          "Weight Fluctuations: Difficulty losing weight, often coupled with sugar cravings due to insulin resistance.",
        ],
      },
      {
        type: "heading",
        text: "Why Early Management Matters",
      },
      {
        type: "paragraph",
        text: "Left unmanaged, PCOS is not just a cosmetic or cycle issue. It can increase risks for Type 2 Diabetes, hyperlipidemia, endometrial hyperplasia, and fertility barriers. Simple dietary adjustments, specific ovulation supports, and cycle-stabilizing plans can reverse these risks entirely.",
      },
    ],
  },
  {
    slug: "what-to-expect-first-botox",
    title: "What to Expect Before Your First Botox Session",
    excerpt:
      "Curious about Botox? Discover how the treatment works, pre-care steps, what the injection feels like, and how to maintain a natural, smooth result.",
    coverImage: "https://picsum.photos/seed/botoxpost/800/500",
    category: "aesthetics",
    categoryLabel: "Aesthetics",
    publishedDate: "July 02, 2026",
    author: "Dr. Farha Javaid",
    readingTime: "4 min read",
    content: [
      {
        type: "paragraph",
        text: "Botox remains the gold standard for non-surgical wrinkle correction. However, taking the step to get your first injection can trigger multiple questions. Understanding the science and the session structure can alleviate any anxiety.",
      },
      {
        type: "heading",
        text: "How Botox Works Under the Skin",
      },
      {
        type: "paragraph",
        text: "Botox blocks signals from nerves to muscles. The injected muscle can no longer contract forcefully, which allows the overlying skin to relax and smooth out dynamic creases.",
      },
      {
        type: "heading",
        text: "Step-by-Step of Your First Session",
      },
      {
        type: "list",
        items: [
          "Clinical Assessment: The physician maps your muscle movements during expressions (smiling, frowning).",
          "Anesthetic Prep: A local cooling pack or light topical numbing is applied.",
          "Injections: Using a micro-needle, precise units are delivered to target muscles.",
          "Post-Care Guide: Instructions include remaining upright for 4 hours and avoiding intense heat.",
        ],
      },
      {
        type: "paragraph",
        text: "The actual injections take less than 15 minutes, and full results settle organically within 5 to 7 days, giving a rested and healthy appearance.",
      },
    ],
  },
  {
    slug: "painless-delivery-myths-vs-facts",
    title: "Painless Delivery: Myths vs. Facts About Epidurals",
    excerpt:
      "Shattering common misconceptions about labor pain management. Learn how epidurals are safely administered to keep you comfortable and present.",
    coverImage: "https://picsum.photos/seed/delivery/800/500",
    category: "obstetrics",
    categoryLabel: "Obstetrics Care",
    publishedDate: "July 04, 2026",
    author: "Dr. Farha Javaid",
    readingTime: "6 min read",
    content: [
      {
        type: "paragraph",
        text: "Labor is a milestone event, but fear of pain remains a leading concern for expectant mothers. Modern obstetric science offers epidural analgesia, allowing mothers to deliver with comfort. Let us address common myths surrounding this option.",
      },
      {
        type: "heading",
        text: "Myth 1: Epidurals cause permanent back pain",
      },
      {
        type: "paragraph",
        text: "Fact: While you may feel localized soreness at the injection site for a day or two postpartum, clinical studies show no link between epidurals and chronic backache.",
      },
      {
        type: "heading",
        text: "Myth 2: An epidural harms the baby",
      },
      {
        type: "paragraph",
        text: "Fact: Epidural medication is delivered into the epidural space surrounding your spinal nerves. Very little enters maternal blood circulation, meaning it is completely safe for the baby.",
      },
      {
        type: "heading",
        text: "Why Choose Painless Delivery?",
      },
      {
        type: "paragraph",
        text: "A pain-managed birth reduces physical exhaustion, lowers high blood pressure spikes caused by stress, and preserves the mother's energy so she can push effectively and bond with her baby immediately.",
      },
    ],
  },
  {
    slug: "vaginal-rejuvenation-guide",
    title: "A Guide to Non-Surgical Vaginal Rejuvenation",
    excerpt:
      "Intimate health concerns are common but rarely discussed. Explore how safe, energy-based therapies restore pelvic muscle tone, moisture, and elasticity.",
    coverImage: "https://picsum.photos/seed/vaginalguide/800/500",
    category: "aesthetic-gynecology",
    categoryLabel: "Aesthetic Gynecology",
    publishedDate: "July 05, 2026",
    author: "Dr. Farha Javaid",
    readingTime: "5 min read",
    content: [
      {
        type: "paragraph",
        text: "Pelvic floor laxity, dryness, and mild urinary leakage are common issues women experience after childbirth or during menopause. While once considered taboo, modern aesthetic gynecology offers highly effective, non-surgical restorative paths.",
      },
      {
        type: "heading",
        text: "How Energy-Based Tightening Works",
      },
      {
        type: "paragraph",
        text: "Laser and radiofrequency (RF) energy probes deliver gentle, controlled heat to the vaginal mucosal walls. This heat stimulates deep fibroblasts, promoting the production of fresh collagen and elastin. The outcome is tightened tissue and improved blood flow.",
      },
      {
        type: "heading",
        text: "Key Restorative Benefits",
      },
      {
        type: "list",
        items: [
          "Improved Elasticity: Restores tone to stretched vaginal walls.",
          "Enhanced Hydration: Increases natural moisture, relieving painful intercourse.",
          "Incontinence Relief: Strengthens sub-urethral tissue to minimize leaks when coughing.",
          "Zero Downtime: Walk in and walk out with no surgical wounds.",
        ],
      },
    ],
  },
  {
    slug: "c-section-recovery-tips",
    title: "Essential Tips for a Smooth C-Section Recovery",
    excerpt:
      "Understanding postpartum surgical recovery. Practical medical advice on wound care, pain relief, and restoring abdominal wall strength safely.",
    coverImage: "https://picsum.photos/seed/csection/800/500",
    category: "obstetrics",
    categoryLabel: "Obstetrics Care",
    publishedDate: "July 06, 2026",
    author: "Dr. Farha Javaid",
    readingTime: "5 min read",
    content: [
      {
        type: "paragraph",
        text: "A Cesarean delivery is a major abdominal surgery. Proper rest, wound management, and progressive mobility are crucial to ensuring a complete recovery without pelvic complications.",
      },
      {
        type: "heading",
        text: "Wound Care Protocols",
      },
      {
        type: "paragraph",
        text: "Keep the incision clean and completely dry. Avoid scrubbing the scar area; allow soapy water to run over it and pat dry gently with a clean towel. Wear loose cotton garments to prevent friction.",
      },
      {
        type: "heading",
        text: "Safe Mobility and Lifting",
      },
      {
        type: "list",
        items: [
          "Avoid lifting anything heavier than your baby for the first 6 weeks.",
          "Support your abdomen with a pillow when coughing, sneezing, or laughing.",
          "Take light, regular walks around the house to prevent blood clots.",
        ],
      },
    ],
  },
  {
    slug: "combating-stubborn-acne-scars",
    title: "Combating Stubborn Acne Scars: RF Microneedling vs. Chemical Peels",
    excerpt:
      "Deep pitted scars require deep remodeling. Compare advanced microneedling heat and peeling acids to find the best pathway for your skin.",
    coverImage: "https://picsum.photos/seed/acnescars/800/500",
    category: "aesthetics",
    categoryLabel: "Aesthetics",
    publishedDate: "July 07, 2026",
    author: "Dr. Farha Javaid",
    readingTime: "4 min read",
    content: [
      {
        type: "paragraph",
        text: "Acne can leave long-lasting marks. Flat dark spots (hyperpigmentation) and pitted indentations (scars) require very different clinical approaches to clear.",
      },
      {
        type: "heading",
        text: "Chemical Peels for Pigment and Fine Scars",
      },
      {
        type: "paragraph",
        text: "Chemical peels use specialized acids to shed the superficial skin layer, revealing brighter skin beneath. They are highly effective for surface scars and dark spots.",
      },
      {
        type: "heading",
        text: "RF Microneedling for Deep Pitted Scars",
      },
      {
        type: "paragraph",
        text: "Radiofrequency (RF) Microneedling penetrates deeper, releasing heat energy to break down fibrous scar tissue and trigger dramatic collagen renewal. This lifts pitted scars from the inside out.",
      },
    ],
  },
];
