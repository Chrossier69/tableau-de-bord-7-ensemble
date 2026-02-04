"use client";

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { AuthPage } from '@/components/AuthPage';
import { DashboardLayout } from '@/components/DashboardLayout';
import { StatsCards } from '@/components/StatsCards';
import { ConstellationDisplay } from '@/components/ConstellationDisplay';
import { SubAccountSelector } from '@/components/SubAccountSelector';
import { WorldMap } from '@/components/WorldMap';
import { PaymentSection } from '@/components/PaymentSection';
import { SearchMembers } from '@/components/SearchMembers';
import { AdminPanel } from '@/components/AdminPanel';
import { getAmounts } from '@/types';

export default function Home() {
  const {
    currentUser,
    isLoggedIn,
    logout,
    subAccounts,
    currentSubAccount,
    setCurrentSubAccount,
    createSubAccount,
    payments,
    confirmPaymentSent,
    confirmPaymentReceived,
    allUsers,
    countryStats,
    searchByMissing,
    allPayments,
    allSubAccounts,
    blockUser,
    unblockUser,
  } = useApp();

  const [showAdmin, setShowAdmin] = useState(false);

  // Si pas connecté, afficher la page d'authentification
  if (!isLoggedIn || !currentUser) {
    return <AuthPage />;
  }

  // Si admin et mode admin activé
  if (showAdmin && currentUser.isAdmin) {
    return (
      <DashboardLayout
        user={currentUser}
        subAccounts={subAccounts}
        currentSubAccount={currentSubAccount}
        onSelectSubAccount={setCurrentSubAccount}
        onLogout={logout}
        onAdminClick={() => setShowAdmin(false)}
      >
        <AdminPanel
          users={allUsers}
          payments={allPayments}
          subAccounts={allSubAccounts}
          countryStats={countryStats}
          onBlockUser={blockUser}
          onUnblockUser={unblockUser}
          onBack={() => setShowAdmin(false)}
        />
      </DashboardLayout>
    );
  }

  // Trouver l'Alcyone
  const alcyone = currentSubAccount?.alcyoneId
    ? allUsers.find(u => u.id === currentSubAccount.alcyoneId)
    : null;

  // Calculer les montants selon le tour actuel
  const currentTour = currentSubAccount?.currentTour || 1;
  const constellation = currentSubAccount?.constellation || 'triangulum';
  const amounts = getAmounts(currentTour, constellation);

  return (
    <DashboardLayout
      user={currentUser}
      subAccounts={subAccounts}
      currentSubAccount={currentSubAccount}
      onSelectSubAccount={setCurrentSubAccount}
      onLogout={logout}
      onAdminClick={() => setShowAdmin(true)}
    >
      <div className="space-y-6">
        {/* Stats - avec vrais montants du tableau */}
        <StatsCards
          offerts={amounts.offert}
          recus={amounts.recu}
          prochains={amounts.prochain}
          solde={amounts.avoir}
        />

        {/* Main content grid - 2 colonnes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Colonne gauche - Constellation et carte */}
          <div className="lg:col-span-2 space-y-6">
            {/* Ma constellation */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-red-500">🔺</span>
                Ma Constellation
              </h3>
              {currentSubAccount ? (
                <ConstellationDisplay
                  members={currentSubAccount.members}
                  constellation={currentSubAccount.constellation}
                  userPseudo={currentUser.pseudo}
                  userCountry={currentUser.country}
                />
              ) : (
                <div className="text-center py-8 text-gray-400">
                  <p>Créez votre première constellation pour commencer</p>
                </div>
              )}
            </div>

            {/* Carte mondiale */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-lg">🌍</span>
                Communauté mondiale
              </h3>
              <WorldMap countryStats={countryStats} />
            </div>
          </div>

          {/* Colonne droite - Paiement, sous-comptes, recherche, Alcyone */}
          <div className="space-y-6">
            {/* Prochain versement */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">💳</span>
                <h3 className="font-semibold text-gray-900">Prochain versement</h3>
              </div>
              <p className="text-3xl font-bold text-[#f59e0b] mb-1">
                {amounts.prochain > 0 ? `${amounts.prochain.toLocaleString('fr-CH')} €` : 'FIN'}
              </p>
              <p className="text-sm text-gray-500 mb-4">
                Tour {currentTour}/7
              </p>
              {amounts.prochain > 0 && (
                <button className="w-full py-2.5 bg-[#f59e0b] hover:bg-[#d97706] text-white font-medium rounded-xl transition-all">
                  Payer maintenant
                </button>
              )}
            </div>

            {/* Sélecteur de sous-comptes */}
            <SubAccountSelector
              subAccounts={subAccounts}
              currentSubAccount={currentSubAccount}
              onSelect={setCurrentSubAccount}
              onCreate={createSubAccount}
            />

            {/* Recherche de places */}
            <SearchMembers
              onSearch={searchByMissing}
              allUsers={allUsers.map(u => ({ id: u.id, pseudo: u.pseudo, country: u.country }))}
            />

            {/* Infos Alcyone */}
            {alcyone && (
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-lg">⭐</span>
                  Mon Alcyone
                </h3>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#f59e0b] to-[#d97706] flex items-center justify-center shadow-md">
                    <span className="text-white font-bold text-lg">
                      {alcyone.pseudo.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{alcyone.pseudo}</p>
                    <p className="text-sm text-gray-500">{alcyone.country}</p>
                    <p className="text-xs text-gray-400">
                      Paiement via {alcyone.paymentMethod}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
