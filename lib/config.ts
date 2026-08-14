// ─────────────────────────────────────────────────────────────
// Toute la personnalisation du site se fait ICI.
// Pour l'adapter à un autre livre : modifie cet objet, le reste
// du site s'adapte automatiquement.
// ─────────────────────────────────────────────────────────────

export const book = {
  title: "Gagner de l'argent en regardant des vidéos",
  shortTitle: "VidéoCash",
  format: "PDF",

  heroKicker: "Guide numérique · 2026",
  heroHeadline: "Transforme ton temps d'écran en revenu.",
  heroSub:
    "La méthode complète, étape par étape, pour être payé à regarder des vidéos.",

  stats: [
    { value: "100%", label: "Légal" },
    { value: "35 min", label: "Lecture" },
    { value: "0€", label: "Pour démarrer" },
  ],

  whatsInside: [
    {
      title: "Plateformes qui payent",
      desc: "Les sites et apps qui rémunèrent réellement.",
    },
    {
      title: "Méthode pas à pas",
      desc: "Démarre aujourd'hui, sans expérience.",
    },
    {
      title: "Pièges à éviter",
      desc: "Repère les arnaques, ne perds pas de temps.",
    },
    {
      title: "Optimiser tes gains",
      desc: "Cumule les sources pour gagner plus vite.",
    },
  ],

  steps: [
    { title: "Tu candidates", desc: "Nom et email, 15 secondes." },
    { title: "On valide", desc: "Chaque demande est vérifiée." },
    { title: "Tu reçois le PDF", desc: "Directement par email." },
  ],

  testimonials: [
    {
      name: "Amine R.",
      time: "3 jours",
      comment: "Les plateformes citées sont réelles. Testé dès le week-end.",
    },
    {
      name: "Sofia B.",
      time: "1 semaine",
      comment: "Simple, direct, sans blabla.",
    },
    {
      name: "Yassine K.",
      time: "2 semaines",
      comment: "Le chapitre sur les arnaques m'a évité deux pièges.",
    },
  ],

  futureBooks: [
    { title: "Revenus passifs pour débutants" },
    { title: "Vendre sans montrer son visage" },
    { title: "Automatiser son temps libre" },
  ],

  ownerNotifyEmail: process.env.OWNER_EMAIL || "ton-email@example.com",
};

export type Book = typeof book;
