"use client";

import React, { useState } from 'react';
import type { Payment, SubAccount } from '@/types';
import { getAmounts } from '@/types';

interface PaymentSectionProps {
  subAccount: SubAccount | null;
  payments: Payment[];
  alcyonePseudo: string | null;
  alcyonePaymentMethod: string | null;
  onConfirmSent: (paymentId: string) => void;
  onConfirmReceived: (paymentId: string) => void;
  currentUserId: string;
}

export function PaymentSection({
  subAccount,
  payments,
  alcyonePseudo,
  alcyonePaymentMethod,
  onConfirmSent,
  onConfirmReceived,
  currentUserId
}: PaymentSectionProps) {
  const [isPayDialogOpen, setIsPayDialogOpen] = useState(false);

  if (!subAccount) {
    return null;
  }

  const amounts = getAmounts(subAccount.currentTour, subAccount.constellation);
  const pendingPaymentsToMe = payments.filter(
    p => p.toUserId === currentUserId && p.status === 'pending' && !p.receiverConfirmed
  );

  return (
    <>
      {/* Prochain versement - Compact card */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">💳</span>
          <h3 className="font-semibold text-gray-900">Prochain versement</h3>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-3xl font-bold text-[#f59e0b]">{amounts.prochain} €</p>
            <p className="text-sm text-gray-500">Tour {subAccount.currentTour}/7</p>
          </div>
          <button
            onClick={() => setIsPayDialogOpen(true)}
            className="px-5 py-2.5 bg-[#f59e0b] hover:bg-[#d97706] text-white font-medium rounded-xl transition-all shadow-sm"
          >
            Payer maintenant
          </button>
        </div>
      </div>

      {/* Modal de paiement */}
      {isPayDialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Effectuer le paiement</h3>
              <button
                onClick={() => setIsPayDialogOpen(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                &times;
              </button>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm text-gray-500 mb-1">Payez à :</p>
                <p className="text-lg font-bold text-gray-900">{alcyonePseudo || 'Non défini'}</p>
                <p className="text-sm text-gray-500">
                  Méthode : {alcyonePaymentMethod || 'Non spécifiée'}
                </p>
              </div>

              <div className="p-6 bg-[#f59e0b]/10 rounded-xl text-center">
                <p className="text-4xl font-bold text-[#f59e0b]">{amounts.prochain} €</p>
              </div>

              <div className="space-y-2 text-sm text-gray-500">
                <p>1. Effectuez le paiement via {alcyonePaymentMethod || 'la méthode choisie'}</p>
                <p>2. Cliquez sur "J'ai payé" ci-dessous</p>
                <p>3. Attendez que {alcyonePseudo} confirme la réception</p>
              </div>

              <button
                onClick={() => setIsPayDialogOpen(false)}
                className="w-full py-3 bg-[#2a9d8f] hover:bg-[#248a7e] text-white font-medium rounded-xl transition-all"
              >
                J'ai payé {amounts.prochain} €
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Paiements en attente de ma confirmation */}
      {pendingPaymentsToMe.length > 0 && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border-2 border-[#2a9d8f]">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg">📥</span>
            <h3 className="font-semibold text-gray-900">Paiements à confirmer</h3>
            <span className="px-2 py-0.5 bg-[#2a9d8f] text-white text-xs font-medium rounded-full">
              {pendingPaymentsToMe.length}
            </span>
          </div>
          <div className="space-y-2">
            {pendingPaymentsToMe.map((payment) => (
              <div
                key={payment.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
              >
                <div>
                  <p className="font-medium text-gray-900">{payment.fromPseudo}</p>
                  <p className="text-sm text-gray-500">{payment.amount} €</p>
                </div>
                <button
                  onClick={() => onConfirmReceived(payment.id)}
                  className="px-4 py-2 bg-[#2a9d8f] hover:bg-[#248a7e] text-white text-sm font-medium rounded-lg transition-all"
                >
                  Confirmer
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
