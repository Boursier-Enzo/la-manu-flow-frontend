export type FooterKind = "relance" | "interview" | "success" | "feedback";

export type Candidature = {
  id: number;
  company: string;
  color: string; // pastille de l'entreprise
  title: string;
  footer: { kind: FooterKind; text: string };
  highlighted?: boolean;
};

export type Column = {
  id: string;
  label: string;
  items: Candidature[];
};

export const columns: Column[] = [
  {
    id: "a-contacter",
    label: "À contacter",
    items: [
      { id: 1, company: "Mairie de Roubaix", color: "#a87424", title: "Chargé de projet numérique", footer: { kind: "relance", text: "Relance : —" } },
    ],
  },
  {
    id: "envoyee",
    label: "Candidature envoyée",
    items: [
      { id: 2, company: "Atelier Pixel", color: "#7c3aed", title: "Développeur Web front-end", footer: { kind: "relance", text: "Relance : 1 nov." } },
    ],
  },
  {
    id: "en-attente",
    label: "En attente",
    items: [
      { id: 3, company: "Helix Mobility", color: "#b83a3a", title: "Ingénieur Data Engineer", footer: { kind: "relance", text: "Relance : 26 oct." } },
    ],
  },
  {
    id: "entretien",
    label: "Entretien",
    items: [
      { id: 4, company: "Brasserie Vaulx", color: "#3d8b6a", title: "Data Analyst junior", footer: { kind: "interview", text: "Entretien : 29 oct. 14h" }, highlighted: true },
    ],
  },
  {
    id: "acceptee",
    label: "Acceptée",
    items: [
      { id: 5, company: "Lumen Software", color: "#3d8b6a", title: "Développeur Symfony", footer: { kind: "success", text: "Contrat à signer" } },
    ],
  },
  {
    id: "refusee",
    label: "Refusée",
    items: [
      { id: 6, company: "Groupe Ardoise", color: "#6b6f85", title: "Analyste BI", footer: { kind: "feedback", text: "Feedback reçu" } },
    ],
  },
];