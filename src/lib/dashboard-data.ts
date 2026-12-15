export const user = {
  firstName: "Mathilde",
  fullName: "Mathilde Martin",
  initials: "LM",
  level: "BUT Informatique · 3e année",
  dateLabel: "Mardi 24 octobre",
};

export const stats = [
  { label: "Candidatures envoyées", value: "5", hint: "+2 cette semaine", icon: "briefcase", tone: "blue" },
  { label: "Entretiens programmés", value: "1", hint: "Prochain : 29 oct.", icon: "calendar", tone: "blue" },
  { label: "Réponses reçues", value: "4", hint: "Taux de réponse 67 %", icon: "check", tone: "green" },
  { label: "Parcours administratif", value: "60 %", progress: 60, icon: "file", tone: "amber" },
] as const;

export const deadlines = [
  { day: "29", title: "Entretien RH — Brasserie Vaulx", meta: "Jeudi 14:00 · visioconférence", metaIcon: "clock", tag: "Entretien", tone: "blue" },
  { day: "30", title: "Rendu du test technique — Helix", meta: "Vendredi 09:00 · à rendre", metaIcon: "clock", tag: "Échéance", tone: "amber" },
  { day: "28", title: "Rendez-vous conseiller alternance", meta: "Mercredi 10:30 · Bâtiment B", metaIcon: "pin", tag: "École", tone: "green" },
] as const;

export const searchSummary = [
  { label: "À contacter", count: 1, dot: "bg-slate-500" },
  { label: "Candidature envoyée", count: 1, dot: "bg-blue-600" },
  { label: "En attente", count: 1, dot: "bg-orange-600" },
  { label: "Entretien", count: 1, dot: "bg-blue-600" },
  { label: "Acceptée", count: 1, dot: "bg-emerald-600" },
  { label: "Refusée", count: 1, dot: "bg-red-600" },
];

export const tasks = [
  { id: 1, label: "Inscription administrative 2026-2027", done: true },
  { id: 2, label: "Déposer la convention d’alternance", done: false },
  { id: 3, label: "Signer le contrat d’apprentissage", done: false },
  { id: 4, label: "Fournir l’attestation de sécurité sociale", done: false },
  { id: 5, label: "Compléter le profil de compétences", done: true },
];

export const notifications = [
  { title: "Entretien confirmé", text: "Brasserie Vaulx, le 29 octobre à 14h.", icon: "check", tone: "green" },
  { title: "Document à corriger", text: "Convention d’alternance à corriger.", icon: "file", tone: "amber" },
  { title: "Nouvelle offre compatible", text: "Nexa Digital · 92 % de compatibilité.", icon: "briefcase", tone: "blue" },
] as const;