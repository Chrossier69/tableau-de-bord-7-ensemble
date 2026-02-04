"use client";

import React from 'react';
import type { ConstellationMember, ConstellationType } from '@/types';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface ConstellationDisplayProps {
  members: ConstellationMember[];
  constellation: ConstellationType;
  userPseudo: string;
  userCountry: string;
}

export function ConstellationDisplay({ members, constellation, userPseudo, userCountry }: ConstellationDisplayProps) {
  const isTriangulum = constellation === 'triangulum';
  const maxMembers = isTriangulum ? 3 : 7;

  // Positions pour le triangle (Triangulum)
  const trianglePositions = [
    { top: '70%', left: '50%' }, // Bas centre
    { top: '70%', left: '20%' }, // Bas gauche
    { top: '70%', left: '80%' }, // Bas droite
  ];

  // Positions pour la Pléiade (7 étoiles en formation)
  const pleiadePositions = [
    { top: '70%', left: '50%' }, // Bas centre
    { top: '70%', left: '25%' }, // Bas gauche
    { top: '70%', left: '75%' }, // Bas droite
    { top: '55%', left: '15%' }, // Milieu gauche
    { top: '55%', left: '85%' }, // Milieu droite
    { top: '55%', left: '35%' }, // Milieu centre gauche
    { top: '55%', left: '65%' }, // Milieu centre droite
  ];

  const positions = isTriangulum ? trianglePositions : pleiadePositions;

  // Compter les membres actifs
  const activeMembers = members.filter(m => m.userId !== null).length;

  return (
    <div className="relative w-full h-64 bg-gradient-to-b from-slate-900 to-slate-800 rounded-xl overflow-hidden">
      {/* Étoiles de fond */}
      <div className="absolute inset-0">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-0.5 bg-white rounded-full opacity-30"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Utilisateur principal (Alcyone - au sommet) */}
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div
              className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
              style={{ top: '20%', left: '50%' }}
            >
              <div className="relative">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/50 animate-pulse">
                  <span className="text-white font-bold text-lg">
                    {userPseudo.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center">
                  <span className="text-[10px]">⭐</span>
                </div>
              </div>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <div className="text-center">
              <p className="font-bold">{userPseudo}</p>
              <p className="text-xs text-muted-foreground">{userCountry}</p>
              <p className="text-xs text-amber-400">Votre étoile</p>
            </div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      {/* Lignes de connexion */}
      <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
        {members.map((member, index) => {
          const pos = positions[index];
          if (!pos) return null;

          // Convertir les pourcentages en coordonnées
          const x1 = 50; // Centre (utilisateur)
          const y1 = 20;
          const x2 = Number.parseFloat(pos.left);
          const y2 = Number.parseFloat(pos.top);

          return (
            <line
              key={index}
              x1={`${x1}%`}
              y1={`${y1}%`}
              x2={`${x2}%`}
              y2={`${y2}%`}
              stroke={member.userId ? '#22c55e' : '#475569'}
              strokeWidth="2"
              strokeDasharray={member.userId ? 'none' : '5,5'}
              opacity={member.userId ? 0.8 : 0.4}
            />
          );
        })}
      </svg>

      {/* Membres de la constellation */}
      <TooltipProvider>
        {members.map((member, index) => {
          const pos = positions[index];
          if (!pos) return null;

          const isActive = member.userId !== null;
          const hasPaid = member.hasPaid;

          return (
            <Tooltip key={index}>
              <TooltipTrigger asChild>
                <div
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer"
                  style={{ top: pos.top, left: pos.left }}
                >
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
                    isActive
                      ? hasPaid
                        ? "bg-gradient-to-br from-green-400 to-emerald-500 shadow-lg shadow-green-500/50"
                        : "bg-gradient-to-br from-yellow-400 to-amber-500 shadow-lg shadow-yellow-500/50"
                      : "bg-slate-600 border-2 border-dashed border-slate-500"
                  )}>
                    {isActive ? (
                      <span className="text-white font-bold text-sm">
                        {member.pseudo?.charAt(0).toUpperCase()}
                      </span>
                    ) : (
                      <span className="text-slate-400 text-lg">+</span>
                    )}
                  </div>
                  {isActive && hasPaid && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 flex items-center justify-center">
                      <span className="text-white text-[8px]">✓</span>
                    </div>
                  )}
                </div>
              </TooltipTrigger>
              <TooltipContent>
                {isActive ? (
                  <div className="text-center">
                    <p className="font-bold">{member.pseudo}</p>
                    <p className="text-xs text-muted-foreground">{member.country}</p>
                    <p className={cn(
                      "text-xs",
                      hasPaid ? "text-green-400" : "text-yellow-400"
                    )}>
                      {hasPaid ? "Paiement confirmé" : "En attente de paiement"}
                    </p>
                  </div>
                ) : (
                  <div className="text-center">
                    <p className="text-muted-foreground">Place disponible</p>
                    <p className="text-xs text-slate-400">Position {index + 1}</p>
                  </div>
                )}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </TooltipProvider>

      {/* Légende */}
      <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center text-xs text-slate-400">
        <span>{isTriangulum ? '🔺 Triangulum' : '⭐ Pléiade'}</span>
        <span>{activeMembers}/{maxMembers} membres</span>
      </div>
    </div>
  );
}
