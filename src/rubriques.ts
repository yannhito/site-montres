// Liste des rubriques du site. Pour en ajouter une : une ligne ici suffit (menu et pied de page se mettent à jour tout seuls).
export const RUBRIQUES = [
  { slug: 'montres', nom: 'Montres', description: 'Présentations, comparatifs et actualités horlogères.' },
  { slug: 'economie', nom: 'Économie', description: 'Vulgarisation de concepts économiques.' },
  { slug: 'lifestyle', nom: 'Lifestyle', description: 'Style de vie, objets et inspirations.' },
];

export const RUBRIQUE_SLUGS = RUBRIQUES.map((r) => r.slug) as [string, ...string[]];
