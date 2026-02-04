"use client";

import React, { useState } from 'react';
import type { CountryStats } from '@/types';
import { cn } from '@/lib/utils';

interface WorldMapProps {
  countryStats: CountryStats[];
  onCountryClick?: (countryCode: string) => void;
}

// Coordonnées simplifiées des pays sur une carte stylisée
const countryPositions: Record<string, { x: number; y: number; name: string }> = {
  FR: { x: 48, y: 35, name: 'France' },
  CH: { x: 50, y: 37, name: 'Suisse' },
  BE: { x: 49, y: 33, name: 'Belgique' },
  CA: { x: 20, y: 30, name: 'Canada' },
  MA: { x: 45, y: 45, name: 'Maroc' },
  SN: { x: 40, y: 52, name: 'Sénégal' },
  CI: { x: 43, y: 55, name: "Côte d'Ivoire" },
  CM: { x: 52, y: 55, name: 'Cameroun' },
  DE: { x: 51, y: 33, name: 'Allemagne' },
  ES: { x: 46, y: 40, name: 'Espagne' },
  IT: { x: 52, y: 38, name: 'Italie' },
  GB: { x: 47, y: 30, name: 'Royaume-Uni' },
  US: { x: 22, y: 40, name: 'États-Unis' },
  BR: { x: 30, y: 65, name: 'Brésil' },
  TN: { x: 51, y: 44, name: 'Tunisie' },
  ML: { x: 44, y: 50, name: 'Mali' },
  BF: { x: 45, y: 52, name: 'Burkina Faso' },
  NE: { x: 48, y: 50, name: 'Niger' },
  BJ: { x: 47, y: 55, name: 'Bénin' },
  TG: { x: 46, y: 55, name: 'Togo' },
  GA: { x: 52, y: 60, name: 'Gabon' },
  CG: { x: 54, y: 60, name: 'Congo' },
  CD: { x: 56, y: 62, name: 'RD Congo' },
  MG: { x: 65, y: 70, name: 'Madagascar' },
  HT: { x: 26, y: 50, name: 'Haïti' },
  LU: { x: 49, y: 34, name: 'Luxembourg' },
  PT: { x: 44, y: 40, name: 'Portugal' },
};

// Déterminer la couleur selon les besoins
function getCountryColor(stats: CountryStats | undefined): string {
  if (!stats) return '#64748b'; // Gris - pas de données

  const totalNeeds = stats.needsOne + stats.needsTwo + stats.needsThree;
  const ratio = totalNeeds / stats.totalMembers;

  if (ratio === 0) return '#22c55e'; // Vert - tout complet
  if (ratio < 0.1) return '#84cc16'; // Vert clair
  if (ratio < 0.2) return '#eab308'; // Jaune
  if (ratio < 0.3) return '#f97316'; // Orange
  return '#ef4444'; // Rouge - beaucoup de besoins
}

export function WorldMap({ countryStats, onCountryClick }: WorldMapProps) {
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const getStats = (code: string) => countryStats.find(s => s.countryCode === code);

  const handleMouseMove = (e: React.MouseEvent, code: string) => {
    setHoveredCountry(code);
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltipPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div className="relative w-full h-80 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 rounded-xl overflow-hidden">
      {/* Grille de fond */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full" style={{
          backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }} />
      </div>

      {/* Points des pays */}
      {Object.entries(countryPositions).map(([code, pos]) => {
        const stats = getStats(code);
        const color = getCountryColor(stats);
        const isHovered = hoveredCountry === code;
        const hasData = !!stats;

        return (
          <div
            key={code}
            className={cn(
              "absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200",
              isHovered && "z-20 scale-150"
            )}
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
            }}
            onMouseEnter={(e) => handleMouseMove(e, code)}
            onMouseLeave={() => setHoveredCountry(null)}
            onMouseMove={(e) => handleMouseMove(e, code)}
            onClick={() => onCountryClick?.(code)}
          >
            <div
              className={cn(
                "w-4 h-4 rounded-full shadow-lg transition-all duration-200",
                hasData && "animate-pulse"
              )}
              style={{
                backgroundColor: color,
                boxShadow: `0 0 ${hasData ? '10px' : '5px'} ${color}`,
              }}
            />
            {/* Petit label */}
            <span className={cn(
              "absolute left-1/2 -translate-x-1/2 top-5 text-[10px] font-medium whitespace-nowrap transition-opacity",
              isHovered ? "opacity-100" : "opacity-0"
            )}>
              {code}
            </span>
          </div>
        );
      })}

      {/* Tooltip */}
      {hoveredCountry && (
        <div
          className="absolute z-30 pointer-events-none"
          style={{
            left: tooltipPos.x + 15,
            top: tooltipPos.y - 10,
          }}
        >
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl border p-3 min-w-[150px]">
            {(() => {
              const stats = getStats(hoveredCountry);
              const pos = countryPositions[hoveredCountry];

              return (
                <>
                  <p className="font-bold text-sm">{pos?.name || hoveredCountry}</p>
                  {stats ? (
                    <>
                      <div className="mt-2 space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Total membres:</span>
                          <span className="font-medium">{stats.totalMembers}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Complets:</span>
                          <span className="font-medium text-green-500">{stats.complete}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Manque 1:</span>
                          <span className="font-medium text-blue-500">{stats.needsOne}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Manque 2:</span>
                          <span className="font-medium text-yellow-500">{stats.needsTwo}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Manque 3+:</span>
                          <span className="font-medium text-red-500">{stats.needsThree}</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <p className="text-xs text-muted-foreground mt-1">Pas de données</p>
                  )}
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Légende */}
      <div className="absolute bottom-3 left-3 bg-white/90 dark:bg-slate-800/90 rounded-lg p-2 text-xs">
        <p className="font-medium mb-1">Légende</p>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span>Complet</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-yellow-500" />
            <span>Manque</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <span>Besoin</span>
          </div>
        </div>
      </div>

      {/* Stats globales */}
      <div className="absolute top-3 right-3 bg-white/90 dark:bg-slate-800/90 rounded-lg p-2 text-xs">
        <p className="font-medium">Total mondial</p>
        <p className="text-lg font-bold text-emerald-600">
          {countryStats.reduce((sum, s) => sum + s.totalMembers, 0).toLocaleString()}
        </p>
        <p className="text-muted-foreground">membres</p>
      </div>
    </div>
  );
}
