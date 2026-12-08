/**
 * Informations générales du site.
 * C'est le premier fichier à modifier pour mettre à jour vos coordonnées.
 */
export const site = {
  name: "KOFFI MIENSIE EZECHIEL AMANI",
  /** Nom affiché dans la barre de navigation et les titres d'onglet. */
  shortName: "KOFFI MIENSIE EZECHIEL AMANI",
  initials: "KMEA",
  title: "Ingénieur en chimie et génie des procédés",
  description:
    "Portfolio de KOFFI MIENSIE EZECHIEL AMANI, ingénieur en chimie et génie des procédés diplômé de l'INP-HB. Des projets qui mêlent mesure, modélisation, données et logiciel, et une démarche tournée vers l'ingénierie interdisciplinaire.",
  location: "Abidjan, Côte d'Ivoire",
  email: "koffimiensie@gmail.com",
  /** Laissé vide volontairement (propriété intellectuelle) : le lien est alors masqué. */
  github: "",
  /** Laisser vide tant que le profil n'existe pas : le lien est alors masqué. */
  linkedin: "",
  /** Fichier placé dans /public. S'il est absent, les boutons CV sont masqués automatiquement. */
  cvPath: "/cv/CV_Koffi_Amani.pdf",
  /** À ADAPTER : type de poste ou de mission recherché. */
  opportunities:
    "Je cherche un premier poste d'ingénieur où analyser des phénomènes liés aux procédés, aux matériaux ou à la mesure, puis mobiliser la modélisation et les outils adaptés pour résoudre des problèmes concrets.",
  /** URL publique, définie par la variable d'environnement NEXT_PUBLIC_SITE_URL. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
} as const;

export const navigation = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos/", label: "À propos" },
  { href: "/competences/", label: "Compétences" },
  { href: "/projets/", label: "Projets" },
  { href: "/vision/", label: "Vision" },
  { href: "/contact/", label: "Contact" },
] as const;

/** Pages présentes dans le pied de page et le sitemap, en plus de la navigation. */
export const secondaryPages = [{ href: "/solutions/", label: "Ce que j'apporte" }] as const;
