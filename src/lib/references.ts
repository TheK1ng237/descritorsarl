export type Reference = {
  name: string;
  kind: { fr: string; en: string };
  detail: { fr: string; en: string };
};

/* Références identifiées à partir des documents internes (transcriptions
   Descriptor SARL) et de la fiche Africa Digital Campus. Aucune statistique
   n'a été inventée. */
export const references: Reference[] = [
  {
    name: 'Hôtel Narita',
    kind: { fr: 'Communication digitale', en: 'Digital communication' },
    detail: {
      fr: 'Accompagnement de longue durée sur la communication digitale de l’établissement.',
      en: 'Long-term support for the hotel’s digital communication.',
    },
  },
  {
    name: 'PAD',
    kind: { fr: 'Études de marché', en: 'Market studies' },
    detail: {
      fr: 'Étude de marché — l’un de nos premiers contrats significatifs.',
      en: 'Market study — one of our first significant contracts.',
    },
  },
  {
    name: 'Savants Sanette',
    kind: { fr: 'Accompagnement internet', en: 'Internet support' },
    detail: {
      fr: 'Prise en charge complète de la présence internet du client.',
      en: 'Full management of the client’s internet presence.',
    },
  },
  {
    name: 'Comptoir Fermier',
    kind: { fr: 'Étude de marquage', en: 'Branding study' },
    detail: {
      fr: 'Étude régionale de marquage et de recherche, pilotée sur site à Libreville.',
      en: 'Regional branding and research study, led on site in Libreville.',
    },
  },
  {
    name: 'Voratis · Numéroshop',
    kind: { fr: 'Partenariat produit', en: 'Product partnership' },
    detail: {
      fr: 'Accompagnement d’une entreprise canadienne en déploiement : outils de santé et plateforme numérique Numéroshop.',
      en: 'Support for a Canadian company in rollout: health tools and the Numéroshop digital platform.',
    },
  },
];
