/**
 * Source-of-truth for projects. Add new entries here and they appear on the
 * homepage Selected Work + the /work index automatically.
 *
 * Once you drop real images into /public/projects/{slug}/, replace the
 * gradient placeholders by setting `image: '/projects/{slug}/hero.jpg'`.
 */

export type Project = {
  slug: string;
  year: number;
  title: { en: string; fr: string };
  client: string;
  role: { en: string; fr: string };
  summary: { en: string; fr: string };
  stack: string[];
  /** path to hero image — null = use placeholder gradient */
  image: string | null;
  /** Tailwind gradient classes used when image is null */
  placeholderGradient: string;
  /** mark the lead project so it gets a bigger card on the homepage */
  featured?: boolean;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    slug: 'prospectiq',
    year: 2025,
    title: {
      en: 'ProspectIQ — AI prospection platform',
      fr: 'ProspectIQ — plateforme de prospection IA',
    },
    client: 'Co-founder',
    role: {
      en: 'Product Designer & Co-founder',
      fr: 'Product Designer & Co-fondateur',
    },
    summary: {
      en: 'Five-module sales prospection platform. Compresses weeks of manual research into minutes. End-to-end: discovery, design, prototyping, frontend.',
      fr: 'Plateforme de prospection commerciale en 5 modules. Compresse des semaines de recherche manuelle en quelques minutes. Bout en bout : discovery, design, prototypage, frontend.',
    },
    stack: ['Next.js', 'TypeScript', 'Cloudflare Workers', 'Supabase', 'Tailwind', 'Leaflet'],
    image: null,
    placeholderGradient:
      'bg-gradient-to-br from-orange-500/30 via-amber-700/20 to-zinc-900',
    featured: true,
  },
  {
    slug: 'canal-plus',
    year: 2024,
    title: {
      en: 'Canal+ — UX audit & design system',
      fr: 'Canal+ — audit UX & design system',
    },
    client: 'Personal project',
    role: {
      en: 'UX Researcher & Design Systems Designer',
      fr: 'Chercheur UX & Designer Design System',
    },
    summary: {
      en: 'Full UX audit of Canal+ — navigation, login, mobile, customer reviews, heatmap analysis. Built a complete design system: tokens, atoms, molecules, organisms, documentation.',
      fr: 'Audit UX complet de Canal+ — navigation, connexion, mobile, avis clients, analyse heatmap. Construction d\'un design system complet : tokens, atoms, molecules, organisms, documentation.',
    },
    stack: ['Figma', 'FigJam', 'Hotjar', 'Design Tokens'],
    image: null,
    placeholderGradient:
      'bg-gradient-to-br from-zinc-700 via-zinc-900 to-black',
  },
  {
    slug: 'pdfforge',
    year: 2024,
    title: {
      en: 'PDFForge — privacy-first PDF tools',
      fr: 'PDFForge — outils PDF respectueux de la vie privée',
    },
    client: 'Side project',
    role: {
      en: 'Designer & Developer',
      fr: 'Designer & Développeur',
    },
    summary: {
      en: 'Built because I didn\'t trust the alternatives with my data. Local-first PDF editing, merging, OCR — without sending anything to a server.',
      fr: 'Construit parce que je ne faisais pas confiance aux alternatives avec mes données. Édition, fusion, OCR de PDF en local — sans rien envoyer à un serveur.',
    },
    stack: ['React', 'TypeScript', 'pdf-lib', 'Tesseract.js'],
    image: null,
    placeholderGradient:
      'bg-gradient-to-br from-emerald-700/40 via-teal-900/30 to-zinc-900',
  },
];
