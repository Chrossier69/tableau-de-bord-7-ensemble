"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User, SubAccount, Payment, CountryStats, ConstellationType, PaymentMethod } from '@/types';
import { TOUR_AMOUNTS } from '@/types';

interface AppContextType {
  // Auth
  currentUser: User | null;
  isLoggedIn: boolean;
  login: (pseudo: string, password: string) => boolean;
  logout: () => void;
  register: (data: RegisterData) => { success: boolean; error?: string };

  // Sub-accounts
  subAccounts: SubAccount[];
  currentSubAccount: SubAccount | null;
  setCurrentSubAccount: (id: string) => void;
  createSubAccount: (constellation: ConstellationType, alcyoneId?: string) => void;

  // Payments
  payments: Payment[];
  confirmPaymentSent: (paymentId: string) => void;
  confirmPaymentReceived: (paymentId: string) => void;

  // Admin
  allUsers: User[];
  allPayments: Payment[];
  allSubAccounts: SubAccount[];
  countryStats: CountryStats[];
  blockUser: (userId: string) => void;
  unblockUser: (userId: string) => void;

  // Search
  searchByMissing: (missing: number, constellation: ConstellationType) => SubAccount[];
}

interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  countryCode: string;
  paymentMethod: PaymentMethod;
  pseudo: string;
  password: string;
  constellation: ConstellationType;
  alcyonePseudo: string;
}

const AppContext = createContext<AppContextType | null>(null);

// Données de démonstration
const generateDemoData = () => {
  const users: User[] = [
    {
      id: '1',
      pseudo: 'Admin',
      firstName: 'Admin',
      lastName: 'System',
      email: 'admin@7ensemble.com',
      country: 'Suisse',
      countryCode: 'CH',
      paymentMethod: 'carte',
      createdAt: new Date('2025-01-01'),
      isAdmin: true,
    },
    {
      id: '2',
      pseudo: 'Marie_CH',
      firstName: 'Marie',
      lastName: 'Dupont',
      email: 'marie@example.com',
      country: 'Suisse',
      countryCode: 'CH',
      paymentMethod: 'twint',
      createdAt: new Date('2025-01-10'),
      isAdmin: false,
    },
    {
      id: '3',
      pseudo: 'Pierre_FR',
      firstName: 'Pierre',
      lastName: 'Martin',
      email: 'pierre@example.com',
      country: 'France',
      countryCode: 'FR',
      paymentMethod: 'carte',
      createdAt: new Date('2025-01-12'),
      isAdmin: false,
    },
    {
      id: '4',
      pseudo: 'Sophie_BE',
      firstName: 'Sophie',
      lastName: 'Leroy',
      email: 'sophie@example.com',
      country: 'Belgique',
      countryCode: 'BE',
      paymentMethod: 'paypal',
      createdAt: new Date('2025-01-14'),
      isAdmin: false,
    },
    {
      id: '5',
      pseudo: 'Lucas_FR',
      firstName: 'Lucas',
      lastName: 'Bernard',
      email: 'lucas@example.com',
      country: 'France',
      countryCode: 'FR',
      paymentMethod: 'virement',
      createdAt: new Date('2025-01-15'),
      isAdmin: false,
    },
  ];

  const subAccounts: SubAccount[] = [
    {
      id: 'sa1',
      userId: '2',
      constellation: 'triangulum',
      alcyoneId: '1',
      currentTour: 2,
      offerts: 21,
      recus: 42, // 2 personnes ont payé sur 3
      solde: 0,
      prochains: 63,
      members: [
        { position: 1, userId: '3', pseudo: 'Pierre_FR', country: 'France', countryCode: 'FR', hasPaid: true, joinedAt: new Date('2025-01-13') },
        { position: 2, userId: '4', pseudo: 'Sophie_BE', country: 'Belgique', countryCode: 'BE', hasPaid: true, joinedAt: new Date('2025-01-14') },
        { position: 3, userId: null, pseudo: null, country: null, countryCode: null, hasPaid: false, joinedAt: null },
      ],
      status: 'active',
      createdAt: new Date('2025-01-10'),
    },
    {
      id: 'sa2',
      userId: '3',
      constellation: 'triangulum',
      alcyoneId: '2',
      currentTour: 1,
      offerts: 21,
      recus: 0,
      solde: 0,
      prochains: 21,
      members: [
        { position: 1, userId: '5', pseudo: 'Lucas_FR', country: 'France', countryCode: 'FR', hasPaid: false, joinedAt: new Date('2025-01-16') },
        { position: 2, userId: null, pseudo: null, country: null, countryCode: null, hasPaid: false, joinedAt: null },
        { position: 3, userId: null, pseudo: null, country: null, countryCode: null, hasPaid: false, joinedAt: null },
      ],
      status: 'active',
      createdAt: new Date('2025-01-12'),
    },
  ];

  const payments: Payment[] = [
    {
      id: 'p1',
      fromUserId: '3',
      fromPseudo: 'Pierre_FR',
      toUserId: '2',
      toPseudo: 'Marie_CH',
      subAccountId: 'sa1',
      amount: 21,
      tour: 1,
      status: 'confirmed',
      payerConfirmed: true,
      receiverConfirmed: true,
      createdAt: new Date('2025-01-13'),
      confirmedAt: new Date('2025-01-13'),
    },
    {
      id: 'p2',
      fromUserId: '4',
      fromPseudo: 'Sophie_BE',
      toUserId: '2',
      toPseudo: 'Marie_CH',
      subAccountId: 'sa1',
      amount: 21,
      tour: 1,
      status: 'confirmed',
      payerConfirmed: true,
      receiverConfirmed: true,
      createdAt: new Date('2025-01-14'),
      confirmedAt: new Date('2025-01-14'),
    },
    {
      id: 'p3',
      fromUserId: '5',
      fromPseudo: 'Lucas_FR',
      toUserId: '3',
      toPseudo: 'Pierre_FR',
      subAccountId: 'sa2',
      amount: 21,
      tour: 1,
      status: 'pending',
      payerConfirmed: true,
      receiverConfirmed: false,
      createdAt: new Date('2025-01-16'),
      confirmedAt: null,
    },
  ];

  const countryStats: CountryStats[] = [
    { countryCode: 'FR', countryName: 'France', totalMembers: 2400, needsOne: 120, needsTwo: 85, needsThree: 45, complete: 2150 },
    { countryCode: 'CH', countryName: 'Suisse', totalMembers: 890, needsOne: 45, needsTwo: 30, needsThree: 15, complete: 800 },
    { countryCode: 'BE', countryName: 'Belgique', totalMembers: 650, needsOne: 35, needsTwo: 25, needsThree: 10, complete: 580 },
    { countryCode: 'CA', countryName: 'Canada', totalMembers: 420, needsOne: 25, needsTwo: 15, needsThree: 8, complete: 372 },
    { countryCode: 'MA', countryName: 'Maroc', totalMembers: 380, needsOne: 22, needsTwo: 18, needsThree: 12, complete: 328 },
    { countryCode: 'SN', countryName: 'Sénégal', totalMembers: 290, needsOne: 18, needsTwo: 12, needsThree: 8, complete: 252 },
    { countryCode: 'CI', countryName: "Côte d'Ivoire", totalMembers: 245, needsOne: 15, needsTwo: 10, needsThree: 5, complete: 215 },
  ];

  return { users, subAccounts, payments, countryStats };
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [subAccounts, setSubAccounts] = useState<SubAccount[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [countryStats, setCountryStats] = useState<CountryStats[]>([]);
  const [currentSubAccountId, setCurrentSubAccountId] = useState<string | null>(null);

  // Charger les données de démo au démarrage
  useEffect(() => {
    const data = generateDemoData();
    setUsers(data.users);
    setSubAccounts(data.subAccounts);
    setPayments(data.payments);
    setCountryStats(data.countryStats);

    // Vérifier si un utilisateur est déjà connecté (localStorage)
    const savedUserId = localStorage.getItem('currentUserId');
    if (savedUserId) {
      const user = data.users.find(u => u.id === savedUserId);
      if (user) {
        setCurrentUser(user);
        const userSubAccounts = data.subAccounts.filter(sa => sa.userId === user.id);
        if (userSubAccounts.length > 0) {
          setCurrentSubAccountId(userSubAccounts[0].id);
        }
      }
    }
  }, []);

  const login = (pseudo: string, password: string): boolean => {
    // Pour la démo, on accepte n'importe quel mot de passe
    const user = users.find(u => u.pseudo.toLowerCase() === pseudo.toLowerCase());
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('currentUserId', user.id);
      const userSubAccounts = subAccounts.filter(sa => sa.userId === user.id);
      if (userSubAccounts.length > 0) {
        setCurrentSubAccountId(userSubAccounts[0].id);
      }
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    setCurrentSubAccountId(null);
    localStorage.removeItem('currentUserId');
  };

  const register = (data: RegisterData): { success: boolean; error?: string } => {
    // Vérifier si le pseudo existe déjà
    if (users.some(u => u.pseudo.toLowerCase() === data.pseudo.toLowerCase())) {
      return { success: false, error: 'Ce pseudo est déjà utilisé' };
    }

    // Vérifier si l'email existe déjà
    if (users.some(u => u.email.toLowerCase() === data.email.toLowerCase())) {
      return { success: false, error: 'Cet email est déjà utilisé' };
    }

    // Vérifier si l'Alcyone existe
    const alcyone = users.find(u => u.pseudo.toLowerCase() === data.alcyonePseudo.toLowerCase());
    if (!alcyone) {
      return { success: false, error: "L'Alcyone spécifié n'existe pas" };
    }

    // Créer le nouvel utilisateur
    const newUser: User = {
      id: `user_${Date.now()}`,
      pseudo: data.pseudo,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      country: data.country,
      countryCode: data.countryCode,
      paymentMethod: data.paymentMethod,
      createdAt: new Date(),
      isAdmin: false,
    };

    // Créer le premier sous-compte
    const maxMembers = data.constellation === 'triangulum' ? 3 : 7;
    const emptyMembers = Array.from({ length: maxMembers }, (_, i) => ({
      position: i + 1,
      userId: null,
      pseudo: null,
      country: null,
      countryCode: null,
      hasPaid: false,
      joinedAt: null,
    }));

    const newSubAccount: SubAccount = {
      id: `sa_${Date.now()}`,
      userId: newUser.id,
      constellation: data.constellation,
      alcyoneId: alcyone.id,
      currentTour: 1,
      offerts: 0,
      recus: 0,
      solde: 0,
      prochains: TOUR_AMOUNTS[0],
      members: emptyMembers,
      status: 'active',
      createdAt: new Date(),
    };

    setUsers(prev => [...prev, newUser]);
    setSubAccounts(prev => [...prev, newSubAccount]);
    setCurrentUser(newUser);
    setCurrentSubAccountId(newSubAccount.id);
    localStorage.setItem('currentUserId', newUser.id);

    return { success: true };
  };

  const createSubAccount = (constellation: ConstellationType, alcyoneId?: string): void => {
    if (!currentUser) {
      return;
    }

    const maxMembers = constellation === 'triangulum' ? 3 : 7;
    const emptyMembers = Array.from({ length: maxMembers }, (_, i) => ({
      position: i + 1,
      userId: null,
      pseudo: null,
      country: null,
      countryCode: null,
      hasPaid: false,
      joinedAt: null,
    }));

    const newSubAccount: SubAccount = {
      id: `sa_${Date.now()}`,
      userId: currentUser.id,
      constellation,
      alcyoneId: alcyoneId || null,
      currentTour: 1,
      offerts: 0,
      recus: 0,
      solde: 0,
      prochains: TOUR_AMOUNTS[0],
      members: emptyMembers,
      status: 'active',
      createdAt: new Date(),
    };

    setSubAccounts(prev => [...prev, newSubAccount]);
    setCurrentSubAccountId(newSubAccount.id);
  };

  const setCurrentSubAccount = (id: string) => {
    setCurrentSubAccountId(id);
  };

  const confirmPaymentSent = (paymentId: string) => {
    setPayments(prev => prev.map(p =>
      p.id === paymentId
        ? { ...p, payerConfirmed: true, status: p.receiverConfirmed ? 'confirmed' : 'pending' }
        : p
    ));
  };

  const confirmPaymentReceived = (paymentId: string) => {
    setPayments(prev => prev.map(p => {
      if (p.id === paymentId) {
        const newStatus = p.payerConfirmed ? 'confirmed' : 'pending';
        return {
          ...p,
          receiverConfirmed: true,
          status: newStatus,
          confirmedAt: newStatus === 'confirmed' ? new Date() : null
        };
      }
      return p;
    }));
  };

  const blockUser = (userId: string) => {
    setSubAccounts(prev => prev.map(sa =>
      sa.userId === userId ? { ...sa, status: 'blocked' } : sa
    ));
  };

  const unblockUser = (userId: string) => {
    setSubAccounts(prev => prev.map(sa =>
      sa.userId === userId && sa.status === 'blocked' ? { ...sa, status: 'active' } : sa
    ));
  };

  const searchByMissing = (missing: number, constellation: ConstellationType): SubAccount[] => {
    return subAccounts.filter(sa => {
      if (sa.constellation !== constellation) return false;
      const emptySlots = sa.members.filter(m => m.userId === null).length;
      return emptySlots === missing;
    });
  };

  const userSubAccounts = currentUser
    ? subAccounts.filter(sa => sa.userId === currentUser.id)
    : [];

  const currentSubAccount = currentSubAccountId
    ? subAccounts.find(sa => sa.id === currentSubAccountId) || null
    : null;

  const userPayments = currentUser
    ? payments.filter(p => p.fromUserId === currentUser.id || p.toUserId === currentUser.id)
    : [];

  return (
    <AppContext.Provider value={{
      currentUser,
      isLoggedIn: !!currentUser,
      login,
      logout,
      register,
      subAccounts: userSubAccounts,
      currentSubAccount,
      setCurrentSubAccount,
      createSubAccount,
      payments: userPayments,
      confirmPaymentSent,
      confirmPaymentReceived,
      allUsers: users,
      allPayments: payments,
      allSubAccounts: subAccounts,
      countryStats,
      blockUser,
      unblockUser,
      searchByMissing,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
