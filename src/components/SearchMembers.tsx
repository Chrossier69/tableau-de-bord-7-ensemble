"use client";

import React, { useState } from 'react';
import type { SubAccount, ConstellationType } from '@/types';

interface SearchMembersProps {
  onSearch: (missing: number, constellation: ConstellationType) => SubAccount[];
  allUsers: { id: string; pseudo: string; country: string }[];
}

export function SearchMembers({ onSearch, allUsers }: SearchMembersProps) {
  const [selectedMissing, setSelectedMissing] = useState<number | null>(null);
  const [selectedConstellation, setSelectedConstellation] = useState<ConstellationType>('triangulum');
  const [results, setResults] = useState<SubAccount[]>([]);

  const handleSearch = (missing: number) => {
    setSelectedMissing(missing);
    const found = onSearch(missing, selectedConstellation);
    setResults(found);
  };

  const getUserPseudo = (userId: string) => {
    const user = allUsers.find(u => u.id === userId);
    return user?.pseudo || 'Inconnu';
  };

  const getUserCountry = (userId: string) => {
    const user = allUsers.find(u => u.id === userId);
    return user?.country || '';
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">Rechercher des places</h3>
        <button className="text-sm text-gray-500 hover:text-[#2a9d8f] transition-colors">
          Ajouter zone de recherche
        </button>
      </div>

      {/* Sélection constellation - Tabs style */}
      <div className="flex mb-4 bg-gray-100 rounded-xl p-1">
        <button
          onClick={() => {
            setSelectedConstellation('triangulum');
            setResults([]);
            setSelectedMissing(null);
          }}
          className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-1 ${
            selectedConstellation === 'triangulum'
              ? 'bg-[#2a9d8f] text-white shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <span className="text-xs">🔺</span> Triangulum
        </button>
        <button
          onClick={() => {
            setSelectedConstellation('pleiade');
            setResults([]);
            setSelectedMissing(null);
          }}
          className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-1 ${
            selectedConstellation === 'pleiade'
              ? 'bg-[#f59e0b] text-white shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <span className="text-xs">⭐</span> Pléiade
        </button>
      </div>

      {/* Boutons de recherche */}
      <div>
        <p className="text-sm text-gray-500 mb-3">
          Chercher ceux qui ont besoin de :
        </p>
        <div className="flex gap-2">
          {Array.from({ length: selectedConstellation === 'triangulum' ? 3 : 7 }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              onClick={() => handleSearch(num)}
              className={`w-10 h-10 rounded-lg text-sm font-medium transition-all border ${
                selectedMissing === num
                  ? 'bg-[#2a9d8f] text-white border-[#2a9d8f]'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      {/* Résultats */}
      {selectedMissing !== null && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-sm text-gray-500 mb-3">
            {results.length} constellation(s) avec {selectedMissing} place(s) disponible(s)
          </p>
          {results.length > 0 && (
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {results.map((sa) => (
                <div
                  key={sa.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-red-500 text-sm">🔺</span>
                    <div>
                      <p className="font-medium text-sm text-gray-900">{getUserPseudo(sa.userId)}</p>
                      <p className="text-xs text-gray-500">{getUserCountry(sa.userId)}</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">Tour {sa.currentTour}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
