import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/* ==========================================================================
   SECTION SCHEMAS — umowa.io
   Discriminated union keyed on `component`. Each variant types one section.
   ========================================================================== */

const statSchema = z.object({
  emoji: z.string(),
  label: z.string(),
  rotation: z.string(),
  position: z.string(),
  bg: z.string().optional(),
  tape: z.object({
    width: z.string(),
    height: z.string(),
    position: z.string(),
    rotation: z.string(),
  }),
});

const bentoCardSchema = z.object({
  title: z.string(),
  body: z.string(),
  highlightText: z.string().optional(),
  vandalism: z
    .object({
      text: z.string(),
      rotation: z.string(),
    })
    .optional(),
});

const stepSchema = z.object({
  number: z.number(),
  title: z.string(),
  body: z.string(),
});

const invoiceRowSchema = z.object({
  label: z.string(),
  value: z.string(),
  highlight: z.boolean().optional(),
});

const perkSchema = z.object({
  emoji: z.string(),
  label: z.string(),
  rotation: z.string(),
});

const partnerSchema = z.object({
  name: z.string(),
  rotation: z.string(),
  bg: z.string().optional(),
  fontFamily: z.string().optional(),
  tape: z
    .object({
      width: z.string(),
      height: z.string(),
      position: z.string(),
      rotation: z.string(),
    })
    .optional(),
});

const sectionSchema = z.discriminatedUnion("component", [
  /* ---- Hero ---- */
  z.object({
    component: z.literal("Hero"),
    headingPrefix: z.string(),
    headingCrossed: z.string(),
    headingReplacement: z.string(),
    body: z.string(),
    primaryCta: z.string(),
    primaryHref: z.string(),
    magneticNote: z.string(),
    stats: z.array(statSchema),
  }),

  /* ---- BentoGrid ---- */
  z.object({
    component: z.literal("BentoGrid"),
    heading: z.string(),
    cards: z.array(bentoCardSchema),
  }),

  /* ---- HowItWorks ---- */
  z.object({
    component: z.literal("HowItWorks"),
    heading: z.string(),
    steps: z.array(stepSchema),
    cta: z.string(),
    ctaHref: z.string(),
  }),

  /* ---- InvoiceMockup ---- */
  z.object({
    component: z.literal("InvoiceMockup"),
    invoiceLabel: z.string(),
    rows: z.array(invoiceRowSchema),
    totalLabel: z.string(),
    totalValue: z.string(),
    totalNote: z.string(),
    heading: z.string(),
    body: z.string(),
  }),

  /* ---- Perks ---- */
  z.object({
    component: z.literal("Perks"),
    heading: z.string(),
    perks: z.array(perkSchema),
  }),

  /* ---- TrustBoard ---- */
  z.object({
    component: z.literal("TrustBoard"),
    heading: z.string(),
    partners: z.array(partnerSchema),
  }),

  /* ---- Pricing ---- */
  z.object({
    component: z.literal("Pricing"),
    headingPrefix: z.string(),
    price: z.string(),
    headingSuffix: z.string(),
    body: z.string(),
    cta: z.string(),
    ctaHref: z.string(),
  }),
]);

/* ==========================================================================
   PAGES COLLECTION
   ========================================================================== */

const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    seo: z.object({
      title: z.string(),
      description: z.string(),
      canonical: z.string().optional(),
      ogImage: z.string().optional(),
      noindex: z.boolean().optional(),
    }),
    sections: z.array(sectionSchema),
  }),
});

export const collections = { pages };
