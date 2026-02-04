"use client";

import React, { useState } from 'react';
import type { SubAccount, ConstellationType } from '@/types';

interface SubAccountSelectorProps {
  subAccounts: SubAccount[];
  currentSubAccount: SubAccount | null;
  onSelect: (id: string) => void;
  onCreate: (constellation: ConstellationType, alcyoneId?: string) => void;
}

export function SubAccountSelector({
  subAccounts,
  currentSubAccount,
  onSelect,
  onCreate,
}: SubAccountSelectorProps) {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedType, setSelectedType] = useState<ConstellationType>('triangulum');

  const handleCreate = () => {
    onCreate(selectedType);
    setShowCreateModal(false);
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">Mes constellations</h3>
        <button
          onClick={() => setShowCreateModal(true)}
          className="text-sm text-gray-500 hover:text-[#2a9d8f] transition-colors"
        >
          + Nouvelle
        </button>
      </div>

      <div className="space-y-2">
        {subAccounts.map((sa) => (
          <button
            key={sa.id}
            onClick={() => onSelect(sa.id)}
            className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${
              currentSubAccount?.id === sa.id
                ? 'bg-gray-50 border-2 border-[#2a9d8f]'
                : 'bg-gray-50 border-2 border-transparent hover:border-gray-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">
                {sa.constellation === 'triangulum' ? '🔺' : '⭐'}
              </span>
              <div className="text-left">
                <p className="font-medium text-gray-900">
                  {sa.constellation === 'triangulum' ? 'Triangulum' : 'Pléiade'}
                </p>
                <p className="text-xs text-gray-500">
                  Tour {sa.currentTour}/7
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">
                {sa.members.filter(m => m !== null).length}/{sa.constellation === 'triangulum' ? 3 : 7}
              </p>
              {currentSubAccount?.id === sa.id && (
                <span className="text-xs text-[#2a9d8f] font-medium">Actif</span>
              )}
            </div>
          </button>
        ))}

        {subAccounts.length === 0 && (
          <div className="text-center py-6 text-gray-400">
            <p className="text-sm">Aucune constellation</p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="mt-2 text-[#2a9d8f] text-sm font-medium"
            >
              Créer ma première
            </button>
          </div>
        )}
      </div>

      {/* Modal de création */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm mx-4 shadow-xl">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Nouvelle constellation
            </h3>

            <div className="space-y-3 mb-6">
              <button
                onClick={() => setSelectedType('triangulum')}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                  selectedType === 'triangulum'
                    ? 'border-[#2a9d8f] bg-[#2a9d8f]/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🔺</span>
                  <div>
                    <p className="font-semibold text-gray-900">Triangulum</p>
                    <p className="text-xs text-gray-500">3 membres • 21€/tour</p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setSelectedType('pleiade')}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                  selectedType === 'pleiade'
                    ? 'border-[#f59e0b] bg-[#f59e0b]/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">⭐</span>
                  <div>
                    <p className="font-semibold text-gray-900">La Pléiade</p>
                    <p className="text-xs text-gray-500">7 membres • 9€/tour</p>
                  </div>
                </div>
              </button>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 px-4 py-3 text-gray-600 bg-gray-100 rounded-xl font-medium hover:bg-gray-200 transition-all"
              >
                Annuler
              </button>
              <button
                onClick={handleCreate}
                className="flex-1 px-4 py-3 text-white bg-[#2a9d8f] rounded-xl font-medium hover:bg-[#248a7e] transition-all"
              >
                Créer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
