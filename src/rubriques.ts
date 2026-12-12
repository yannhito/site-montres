// Liste des rubriques du site. Pour en ajouter une : une ligne ici suffit (menu et pied de page se mettent à jour tout seuls).
export const RUBRIQUES = [
  { slug: 'montres', nom: 'Montres', description: 'Tests, comparatifs et guides d’achat de montres.' },
  { slug: 'economie', nom: 'Économie', description: 'Actualités et analyses économiques.' },
  { slug: 'lifestyle', nom: 'Lifestyle', description: 'Style de vie, objets et inspirations.' },
];

export const RUBRIQUE_SLUGS = RUBRIQUES.map((r) => r.slug) as [string, ...string[]];
