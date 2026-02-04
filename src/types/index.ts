// Types pour 7 Ensemble

export type ConstellationType = 'triangulum' | 'pleiade';

export type PaymentMethod = 'carte' | 'paypal' | 'virement' | 'twint';

export type PaymentStatus = 'pending' | 'confirmed' | 'disputed';

export interface User {
  id: string;
  pseudo: string;
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  countryCode: string;
  paymentMethod: PaymentMethod;
  avatar?: string;
  createdAt: Date;
  isAdmin: boolean;
}

export interface SubAccount {
  id: string;
  userId: string;
  constellation: ConstellationType;
  alcyoneId: string | null;
  currentTour: number; // 1-7
  offerts: number;
  recus: number;
  solde: number;
  prochains: number;
  members: ConstellationMember[];
  status: 'active' | 'completed' | 'blocked';
  createdAt: Date;
}

export interface ConstellationMember {
  position: number;
  userId: string | null;
  pseudo: string | null;
  country: string | null;
  countryCode: string | null;
  hasPaid: boolean;
  joinedAt: Date | null;
}

export interface Payment {
  id: string;
  fromUserId: string;
  fromPseudo: string;
  toUserId: string;
  toPseudo: string;
  subAccountId: string;
  amount: number;
  tour: number;
  status: PaymentStatus;
  payerConfirmed: boolean;
  receiverConfirmed: boolean;
  createdAt: Date;
  confirmedAt: Date | null;
}

export interface CountryStats {
  countryCode: string;
  countryName: string;
  totalMembers: number;
  needsOne: number;
  needsTwo: number;
  needsThree: number;
  complete: number;
}

// Tableaux des montants par tour - Option 3 Personnes (Triangulum)
export const TRIANGULUM_AMOUNTS = {
  offert: [21, 63, 100, 200, 500, 1000, 2000],
  recu: [63, 189, 300, 600, 1500, 3000, 6000],
  prochain: [63, 100, 200, 500, 1000, 2000, 0], // 0 = FIN
  avoir: [0, 89, 100, 100, 500, 1000, 6000],
  gainTotal: 7789,
} as const;

// Tableaux des montants par tour - Option 7 Personnes (Pléiade)
export const PLEIADE_AMOUNTS = {
  offert: [21, 100, 500, 2000, 10000, 50000, 200000],
  recu: [147, 700, 3500, 14000, 70000, 350000, 1400000],
  prochain: [100, 500, 2000, 10000, 50000, 200000, 0], // 0 = FIN
  avoir: [47, 200, 1500, 4000, 20000, 150000, 1400000],
  gainTotal: 1575747,
} as const;

// Fonction pour obtenir les montants selon le tour et le type de constellation
export function getAmounts(tour: number, constellation: ConstellationType) {
  const amounts = constellation === 'triangulum' ? TRIANGULUM_AMOUNTS : PLEIADE_AMOUNTS;
  const index = tour - 1;
  return {
    offert: amounts.offert[index] || 0,
    recu: amounts.recu[index] || 0,
    prochain: amounts.prochain[index] || 0,
    avoir: amounts.avoir[index] || 0,
  };
}

// Montants simples pour compatibilité (premier tour)
export const TOUR_AMOUNTS = TRIANGULUM_AMOUNTS.offert;

// Calcul du montant reçu par tour
export function getReceivedAmount(tour: number, constellation: ConstellationType): number {
  const amounts = constellation === 'triangulum' ? TRIANGULUM_AMOUNTS : PLEIADE_AMOUNTS;
  return amounts.recu[tour - 1] || 0;
}

// Liste des pays
export const COUNTRIES = [
  { code: 'FR', name: 'France' },
  { code: 'CH', name: 'Suisse' },
  { code: 'BE', name: 'Belgique' },
  { code: 'CA', name: 'Canada' },
  { code: 'LU', name: 'Luxembourg' },
  { code: 'MC', name: 'Monaco' },
  { code: 'MA', name: 'Maroc' },
  { code: 'TN', name: 'Tunisie' },
  { code: 'SN', name: 'Sénégal' },
  { code: 'CI', name: "Côte d'Ivoire" },
  { code: 'CM', name: 'Cameroun' },
  { code: 'ML', name: 'Mali' },
  { code: 'BF', name: 'Burkina Faso' },
  { code: 'NE', name: 'Niger' },
  { code: 'BJ', name: 'Bénin' },
  { code: 'TG', name: 'Togo' },
  { code: 'GA', name: 'Gabon' },
  { code: 'CG', name: 'Congo' },
  { code: 'CD', name: 'RD Congo' },
  { code: 'MG', name: 'Madagascar' },
  { code: 'MU', name: 'Maurice' },
  { code: 'RE', name: 'Réunion' },
  { code: 'GP', name: 'Guadeloupe' },
  { code: 'MQ', name: 'Martinique' },
  { code: 'GF', name: 'Guyane' },
  { code: 'PF', name: 'Polynésie française' },
  { code: 'NC', name: 'Nouvelle-Calédonie' },
  { code: 'HT', name: 'Haïti' },
  { code: 'DE', name: 'Allemagne' },
  { code: 'ES', name: 'Espagne' },
  { code: 'IT', name: 'Italie' },
  { code: 'PT', name: 'Portugal' },
  { code: 'GB', name: 'Royaume-Uni' },
  { code: 'US', name: 'États-Unis' },
  { code: 'BR', name: 'Brésil' },
] as const;
