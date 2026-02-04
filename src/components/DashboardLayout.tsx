"use client";

import React from 'react';
import type { User, SubAccount } from '@/types';

interface DashboardLayoutProps {
  user: User;
  subAccounts: SubAccount[];
  currentSubAccount: SubAccount | null;
  onSelectSubAccount: (id: string) => void;
  onLogout: () => void;
  onAdminClick?: () => void;
  children: React.ReactNode;
}

export function DashboardLayout({
  user,
  subAccounts,
  currentSubAccount,
  onSelectSubAccount,
  onLogout,
  onAdminClick,
  children
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2a9d8f] to-[#1d7a6e] flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">7</span>
              </div>
              <div>
                <h1 className="font-bold text-lg text-gray-900">7 Ensemble</h1>
                <p className="text-xs text-gray-500">Tableau de bord</p>
              </div>
            </div>

            {/* Current constellation indicator */}
            <div className="hidden md:flex items-center gap-4">
              {currentSubAccount && (
                <>
                  <div className="flex items-center gap-2">
                    <span className="text-lg">
                      {currentSubAccount.constellation === 'triangulum' ? '🔺' : '⭐'}
                    </span>
                    <span className="font-medium text-gray-700">
                      {currentSubAccount.constellation === 'triangulum' ? 'Triangulum' : 'Pléiade'}
                    </span>
                  </div>
                  <div className="px-3 py-1 bg-[#2a9d8f] text-white text-sm font-medium rounded-lg">
                    Tour {currentSubAccount.currentTour}/7
                  </div>
                  <span className="text-gray-500">{user.country}</span>
                </>
              )}
            </div>

            {/* User menu */}
            <div className="flex items-center gap-2">
              <div className="relative group">
                <button className="flex items-center gap-2 p-1 rounded-lg hover:bg-gray-100 transition-all">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2a9d8f] to-[#1d7a6e] flex items-center justify-center">
                    <span className="text-white font-bold">
                      {user.pseudo.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-medium text-gray-900">{user.pseudo}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                </button>

                {/* Dropdown */}
                <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="p-3 border-b border-gray-100">
                    <p className="font-medium text-gray-900">{user.firstName} {user.lastName}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                  <div className="p-2">
                    <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-all">
                      Mon profil
                    </button>
                    <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-all">
                      Paramètres
                    </button>
                    {user.isAdmin && (
                      <button
                        onClick={onAdminClick}
                        className="w-full text-left px-3 py-2 text-sm text-[#f59e0b] hover:bg-amber-50 rounded-lg transition-all"
                      >
                        Admin
                      </button>
                    )}
                    <hr className="my-2 border-gray-100" />
                    <button
                      onClick={onLogout}
                      className="w-full text-left px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded-lg transition-all"
                    >
                      Déconnexion
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-4 text-center text-sm text-gray-500 bg-white">
        <p>7 Ensemble © 2025 - L'entraide qui fait la différence</p>
      </footer>
    </div>
  );
}
