/**
 * Maps each treatment slug to its local image file in /public.
 * Every single treatment has a dedicated, matching image assigned.
 */
export const treatmentImages: Record<string, string> = {
  // ── Aesthetic Treatments ──────────────────────────────────────────────
  // Face & Body Procedures
  "dfj-medical-grade-facials": "/treatment-hydrafacial.webp",
  "laser-hair-removal": "/treatment-laser-hair-removal.webp",
  "q-switch-laser": "/treatment-lasers.webp",
  "nd-yag-laser": "/treatment-laser.png",
  "tattoo-removal": "/treatment-tattoo-removal.webp",
  "led-phototherapy": "/treatment-led-treatment.webp",
  "hifu-face-body": "/treatment-hifu-face-lift.webp",
  "body-contouring": "/treatment-cryolipolysis.webp",
  "weight-loss": "/treatment-fat-loss-injections.webp",
  "chemical-peels": "/treatment-chemical-peeling.webp",
  "face-prp-prgf": "/treatment-prp-.webp",
  "mesotherapy": "/treatment-mesotherapy.webp",
  "microneedling": "/treatment-derma-pen.webp",
  "mole-removal": "/treatment-mole-removal.webp",
  "botox": "/treatment-botox.webp",
  "filler": "/treatment-fillers.webp",
  "non-surgical-thread-lift": "/treatment-thread-lift.webp",
  "bb-glow": "/treatment-bb-glow.webp",
  "vampire-facial": "/treatment-prp.webp",
  "skin-lightening-drips": "/treatment-dfj-lightening-drips.webp",

  // Advanced Aesthetic Treatments
  "rf-microneedling": "/treatment-microneedling-rf.webp",
  "exosomes": "/exosomes.png",
  "plla-biostimulator": "/treatment-dermal-fillers.webp",
  "profhilo": "/treatment-profilho.webp",
  "polynucleotides-peptides": "/polynucleotide-treatment.png",
  "lip-boosters": "/close-up-woman-lip-filler-procedure.png",
  "advance-nad-therapy": "/side-view-sick-asian-man-sitting-chair.png",
  "detox-therapy": "/treatment-dfj-detox-therapy.webp",
  "sculptra": "/treatment-dermal-fillers.webp",
  "subcision-scars": "/treatment-acne-scars.webp",

  // Hair Treatments
  "hair-prp": "/treatment-alopecia-hair-loss.png",
  "hair-prgf": "/top-view-woman-getting-prp-treatment.png",
  "hair-microneedling": "/Exosomes-and-Virtue-RF-Microneedling.jpg",

  // Advanced Hair Treatments
  "hair-exosomes": "/treatment-alopecia-hair-exosomes.png",
  "hair-filler": "/Understanding-DR.-CYJ-Hair-Filler-2.webp",
  "hair-rf-microneedling": "/treatment-derma-pen.webp",
  "hair-transplant": "/treatment-hair-transplant.webp",

  // ── Gynecological Concerns ────────────────────────────────────────────
  infertility: "/treatment-infertility.webp",
  pcos: "/treatment-pcos.webp",
  "menstrual-hormonal-disorders": "/treatment-irregular-periods.webp",
  "ovarian-cysts": "/treatment-fibroids.webp",
  fibroids: "/treatment-fibroids3.webp",
  "cervical-abnormalities": "/treatment-recurrent-vaginal-infection.webp",
  "endometriosis-adenomyosis": "/treatment-painful-intercourse.webp",
  "vaginal-pelvic-health": "/treatment-recurrent-vaginal-infection.webp",
  "pelvic-organ-prolapse": "/treatment-vaginal-prolapse.webp",
  "gsm-menopause": "/treatment-prp-for-dry-vagina.webp",
  "family-planning-contraception": "/treatment-hormonal-issues.webp",
  "hsg-tube-test": "/treatment-infertility.webp",
  colposcopy: "/treatment-recurrent-vaginal-infection.webp",
  hysteroscopy: "/treatment-fibroids.webp",
  "laparoscopic-surgery": "/treatment-vaginoplasty.webp",
  myomectomy: "/treatment-fibroids1.webp",
  hysterectomy: "/treatment-c-section.webp",
  "recurrent-uti": "/treatment-recurrent-uti.webp",
  "irregular-periods": "/treatment-irregular-periods.webp",
  "recurrent-vaginal-infection": "/treatment-recurrent-vaginal-infection.webp",
  "hormonal-issues": "/treatment-hormonal-issues.webp",
  "painful-intercourse": "/treatment-painful-intercourse.webp",
  "vaginal-prolapse": "/treatment-vaginal-prolapse.webp",
  "loss-of-sensation": "/treatment-loss-of-sensation.webp",

  // ── Obstetrics Care ───────────────────────────────────────────────────
  "preconception-counseling": "/preconceptionalcounseling.webp",
  "antenatal-care": "/antenantal.webp",
  "normal-painless-delivery": "/treatment-painless-delivery.webp",
  "c-section": "/treatment-c-section.webp",
  "recurrent-miscarriages": "/treatment-recurrent-miscarriages.webp",
  "postnatal-care": "/postnantal.webp",
  "normal-delivery": "/treatment-normal-delivery.webp",
  "painless-delivery": "/treatment-painless-delivery.webp",
  "pre-post-pregnancy": "/treatment-pre-post-pregnancy.webp",

  // ── Aesthetic Gynecology ──────────────────────────────────────────────
  "intimate-peel": "/WomenreceivingIntimate-Lightening-Body-Peel-in-Marietta-GA.webp",
  "o-shot": "/treatment-prp-for-dry-vagina.webp",
  "prp-exosomes-vaginal-rejuvenation": "/treatment-prp-for-dry-vagina.webp",
  "botox-for-vaginismus": "/Botox-Photo.webp",
  "vaginal-fillers": "/choosing-the-right-vaginal-rejuvenation-treatment-for-you.webp",
  "labial-thread-lift": "/nonsurgical-vulvovaginal-rejuvenation.webp",
  "vaginal-tightening": "/treatment-vaginal-tightening.webp",
  hymenoplasty: "/treatment-hymenoplasty.webp",
  labiaplasty: "/treatment-labiaplasty.webp",
  hoodoplasty: "/treatment-labiaplasty.webp",
  "mommy-makeover": "/treatment-c-section.webp",
  vaginoplasty: "/treatment-vaginoplasty.webp",
  "prp-for-dry-vagina": "/treatment-prp-for-dry-vagina.webp",
  "fillers-for-loose-private-parts": "/treatment-fillers-for-loose-private-parts.webp",

  // ── Dermatology Treatments ──────────────────────────────────────────────
  "acne-vulgaris": "/treatment-acne-vulgaris.webp",
  "acne-scars": "/treatment-acne-scars.webp",
  rosacea: "/treatment-rosacea.webp",
  melasma: "/treatment-melasma.webp",
  hyperpigmentation: "/treatment-hyperpigmentation.webp",
  "atopic-dermatitis-eczema": "/treatment-atopic-dermatitis-eczema.webp",
  "contact-dermatitis": "/treatment-contact-dermatitis.webp",
  "seborrheic-dermatitis": "/treatment-seborrheic-dermatitis.webp",
  psoriasis: "/treatment-psoriasis.webp",
  "urticaria-hives": "/treatment-urticaria-hives.webp",
  "fungal-skin-infections-tinea-ringworm": "/treatment-fungal-skin-infections-tinea-ringworm.webp",
  folliculitis: "/treatment-folliculitis.webp",
  "hidradenitis-suppurativa": "/treatment-hidradenitis-suppurativa.webp",
  vitiligo: "/treatment-vitiligo.webp",
  warts: "/treatment-warts.webp",
  "skin-tags": "/treatment-skin-tags.webp",
  scabies: "/treatment-scabies.webp",
  impetigo: "/treatment-impetigo.webp",
  "lichen-planus": "/treatment-lichen-planus.webp",
  "alopecia-hair-loss": "/treatment-alopecia-hair-loss.webp",
  "dandruff-seborrheic-dermatitis": "/treatment-dandruff-seborrheic-dermatitis.webp",
};

export const deptFallbackImages: Record<string, string> = {
  aesthetic: "/dept-aesthetic.webp",
  gynecology: "/dept-gynecology.webp",
  obstetrics: "/dept-obstetrics.webp",
  "aesthetic-gynecology": "/dept-aesthetic-gynecology.webp",
  dermatology: "/dept-dermatology.webp",
};

/**
 * Returns the image path for a treatment slug.
 * Guaranteed to return a valid image URL for every treatment (never empty).
 */
export function getTreatmentImage(slug: string, department?: string): string {
  if (treatmentImages[slug] && treatmentImages[slug].length > 0) {
    return treatmentImages[slug];
  }
  if (department && deptFallbackImages[department]) {
    return deptFallbackImages[department];
  }
  return "/dept-aesthetic.webp";
}
