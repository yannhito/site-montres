import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { RUBRIQUE_SLUGS } from './rubriques';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    // Rubrique : montres, economie ou lifestyle (voir src/rubriques.ts)
    rubrique: z.enum(RUBRIQUE_SLUGS).default('montres'),
    // Photo principale (fichier placé dans le dossier public/images/)
    image: z.string().optional(),
    imageAlt: z.string().default(''),
    // Auteur affiché (facultatif) et mots-clés (marque, thème...)
    auteur: z.string().optional(),
    tags: z.array(z.string()).default([]),
    // Sources citées en fin d'article
    sources: z.array(z.object({ nom: z.string(), url: z.string() })).default([]),
    // Liens vers les boutiques ou pages officielles
    liens_achat: z.array(z.object({ nom: z.string(), url: z.string().url() })).default([]),
    // Fiche technique de la montre
    fiche: z
      .object({
        marque: z.string(),
        modele: z.string(),
        reference: z.string().optional(),
        prix: z.string().optional(),
        caracteristiques: z.array(z.object({ label: z.string(), valeur: z.string() })).default([]),
      })
      .optional(),
    // Points forts / points faibles, note et verdict
    pour: z.array(z.string()).default([]),
    contre: z.array(z.string()).default([]),
    note: z.number().min(0).max(10).optional(),
    verdict: z.string().optional(),
  }),
});

export const collections = { articles };
