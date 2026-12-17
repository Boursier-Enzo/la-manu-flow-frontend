export type Offre = {
  id: number;
  initials: string;
  color: string; // couleur de l'avatar de l'entreprise
  title: string;
  company: string;
  city: string;
  contract: string;
  rythm: string;
  match: number; // pourcentage de compatibilité
  deadline: Date;
  metier: string;
  favorite: boolean;
};

// Attention : dans new Date(année, mois, jour), les mois commencent à 0 (0 = janvier).
export const offres: Offre[] = [
  {
    id: 1,
    initials: "ND",
    color: "#3a66ea",
    title: "Développeur Full-Stack React / Symfony",
    company: "Nexa Digital",
    city: "Lille",
    contract: "Alternance",
    rythm: "3 j école / 2 j entreprise",
    match: 92,
    deadline: new Date(2027, 10, 15),
    metier: "Développement",
    favorite: true,
  },
  {
    id: 2,
    initials: "BV",
    color: "#3d8b6a",
    title: "Data Analyst junior",
    company: "Brasserie Vaulx",
    city: "Lyon",
    contract: "Alternance",
    rythm: "1 semaine / 2 semaines",
    match: 85,
    deadline: new Date(2027, 9, 30),
    metier: "Data",
    favorite: false,
  },
  {
    id: 3,
    initials: "AP",
    color: "#7c3aed",
    title: "Développeur Web front-end",
    company: "Atelier Pixel",
    city: "Paris",
    contract: "Alternance",
    rythm: "2 j école / 3 j entreprise",
    match: 78,
    deadline: new Date(2027, 10, 8),
    metier: "Développement",
    favorite: false,
  },
  {
    id: 4,
    initials: "HM",
    color: "#b83a3a",
    title: "Ingénieur Data Engineer",
    company: "Helix Mobility",
    city: "Villeneuve-d’Ascq",
    contract: "Professionnalisation",
    rythm: "3 semaines / 1 semaine",
    match: 88,
    deadline: new Date(2027, 11, 2),
    metier: "Data",
    favorite: false,
  },
];