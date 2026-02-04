"use client";

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import type { ConstellationType, PaymentMethod } from '@/types';
import { COUNTRIES } from '@/types';
import { toast } from 'sonner';

export function AuthPage() {
  const { login, register } = useApp();

  // Mode: login or register
  const [mode, setMode] = useState<'login' | 'register'>('login');

  // Login state
  const [loginPseudo, setLoginPseudo] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Register state - all fields persistent
  const [alcyonePseudo, setAlcyonePseudo] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('carte');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [constellation, setConstellation] = useState<ConstellationType | null>(null);
  const [pseudo, setPseudo] = useState('');
  const [password, setPassword] = useState('');
  const [registerError, setRegisterError] = useState('');

  const handleLogin = () => {
    setLoginError('');
    if (!loginPseudo || !loginPassword) {
      setLoginError('Veuillez remplir tous les champs');
      return;
    }
    const success = login(loginPseudo, loginPassword);
    if (!success) {
      setLoginError('Pseudo ou mot de passe incorrect');
    } else {
      toast.success('Connexion réussie !');
    }
  };

  const handleRegister = () => {
    setRegisterError('');

    // Validations
    if (!alcyonePseudo.trim()) {
      setRegisterError("Veuillez entrer le pseudo de votre Alcyone (invitant)");
      return;
    }
    if (!firstName || !lastName || !email || !country) {
      setRegisterError('Veuillez remplir tous les champs obligatoires');
      return;
    }
    if (!email.includes('@')) {
      setRegisterError('Email invalide');
      return;
    }
    if (!acceptTerms) {
      setRegisterError("Veuillez accepter le système d'entraide");
      return;
    }
    if (!constellation) {
      setRegisterError('Veuillez choisir votre option (3 ou 7 personnes)');
      return;
    }
    if (!pseudo || !password) {
      setRegisterError('Veuillez entrer votre pseudo et mot de passe');
      return;
    }
    if (password.length < 4) {
      setRegisterError('Le mot de passe doit contenir au moins 4 caractères');
      return;
    }

    const selectedCountry = COUNTRIES.find(c => c.code === country);
    const result = register({
      firstName,
      lastName,
      email,
      country: selectedCountry?.name || country,
      countryCode: country,
      paymentMethod,
      pseudo,
      password,
      constellation,
      alcyonePseudo,
    });

    if (result.success) {
      toast.success('Bienvenue dans 7 Ensemble ! Votre aventure commence !');
    } else {
      setRegisterError(result.error || "Erreur lors de l'inscription");
    }
  };

  // Login Page
  if (mode === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[#2a9d8f] to-[#1d7a6e] mb-4 shadow-lg">
              <span className="text-white font-bold text-4xl">7</span>
            </div>
            <h1 className="text-3xl font-bold text-[#2a9d8f]">
              7 Ensemble
            </h1>
            <p className="text-gray-500 mt-2">L'entraide qui fait la différence</p>
          </div>

          {/* Login Card */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            {/* Tabs */}
            <div className="flex mb-6 bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setMode('login')}
                className="flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all bg-white text-gray-900 shadow-sm"
              >
                Connexion
              </button>
              <button
                onClick={() => setMode('register')}
                className="flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all text-gray-500 hover:text-gray-700"
              >
                Inscription
              </button>
            </div>

            <h2 className="text-xl font-bold text-gray-900 mb-1">Connexion</h2>
            <p className="text-gray-500 text-sm mb-6">Accédez à votre tableau de bord</p>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Pseudo
                </label>
                <input
                  type="text"
                  value={loginPseudo}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLoginPseudo(e.target.value)}
                  placeholder="Votre pseudo"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#2a9d8f] focus:outline-none focus:ring-2 focus:ring-[#2a9d8f]/20 transition-all"
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Mot de passe
                </label>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#2a9d8f] focus:outline-none focus:ring-2 focus:ring-[#2a9d8f]/20 transition-all"
                />
              </div>

              {loginError && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-red-600 text-sm">
                  {loginError}
                </div>
              )}

              <button
                onClick={handleLogin}
                className="w-full bg-[#2a9d8f] hover:bg-[#248a7e] text-white font-semibold py-3 rounded-xl transition-all shadow-sm"
              >
                Se connecter
              </button>

              {/* Demo accounts */}
              <div className="pt-4 border-t border-gray-100">
                <p className="text-xs text-center text-gray-400 mb-3">Comptes de démonstration :</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => { setLoginPseudo('Marie_CH'); setLoginPassword('demo'); }}
                    className="flex-1 bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 text-sm py-2 rounded-lg transition-all"
                  >
                    Marie_CH
                  </button>
                  <button
                    onClick={() => { setLoginPseudo('Admin'); setLoginPassword('admin'); }}
                    className="flex-1 bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 text-sm py-2 rounded-lg transition-all"
                  >
                    Admin
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Footer text */}
          <p className="text-center text-gray-400 text-sm mt-6">
            En vous inscrivant, vous acceptez les conditions d'utilisation de 7 Ensemble
          </p>
        </div>
      </div>
    );
  }

  // Register Page
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2a9d8f] to-[#1d7a6e] mb-4 shadow-lg">
            <span className="text-white font-bold text-3xl">7</span>
          </div>
          <h1 className="text-2xl font-bold text-[#2a9d8f]">7 Ensemble</h1>
        </div>

        {/* Register Card */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          {/* Tabs */}
          <div className="flex mb-6 bg-gray-100 rounded-xl p-1">
            <button
              onClick={() => setMode('login')}
              className="flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all text-gray-500 hover:text-gray-700"
            >
              Connexion
            </button>
            <button
              onClick={() => setMode('register')}
              className="flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all bg-white text-gray-900 shadow-sm"
            >
              Inscription
            </button>
          </div>

          <h2 className="text-xl font-bold text-gray-900 mb-1">Inscription</h2>
          <p className="text-gray-500 text-sm mb-6">Rejoignez la communauté 7 Ensemble</p>

          <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
            {/* Alcyone (Invitant) - EN HAUT */}
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2">
                Pseudo de l'invitant (Alcyone) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={alcyonePseudo}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAlcyonePseudo(e.target.value)}
                placeholder="Pseudo de la personne qui vous a invité"
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#2a9d8f] focus:outline-none focus:ring-2 focus:ring-[#2a9d8f]/20 transition-all"
              />
            </div>

            {/* Prénom et Nom en ligne */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Prénom <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFirstName(e.target.value)}
                  placeholder="Prénom"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#2a9d8f] focus:outline-none focus:ring-2 focus:ring-[#2a9d8f]/20 transition-all"
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Nom <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLastName(e.target.value)}
                  placeholder="Nom"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#2a9d8f] focus:outline-none focus:ring-2 focus:ring-[#2a9d8f]/20 transition-all"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                placeholder="votre@email.com"
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#2a9d8f] focus:outline-none focus:ring-2 focus:ring-[#2a9d8f]/20 transition-all"
              />
            </div>

            {/* Pays et Mode de paiement en ligne */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Pays <span className="text-red-500">*</span>
                </label>
                <select
                  value={country}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setCountry(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:border-[#2a9d8f] focus:outline-none focus:ring-2 focus:ring-[#2a9d8f]/20 transition-all"
                >
                  <option value="">Choisir</option>
                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Paiement <span className="text-red-500">*</span>
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setPaymentMethod(e.target.value as PaymentMethod)}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:border-[#2a9d8f] focus:outline-none focus:ring-2 focus:ring-[#2a9d8f]/20 transition-all"
                >
                  <option value="carte">Carte</option>
                  <option value="paypal">PayPal</option>
                  <option value="virement">Virement</option>
                  <option value="twint">Twint</option>
                </select>
              </div>
            </div>

            {/* Accepter les termes */}
            <div className="flex items-start gap-3 pt-2">
              <input
                type="checkbox"
                id="acceptTerms"
                checked={acceptTerms}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAcceptTerms(e.target.checked)}
                className="mt-1 w-5 h-5 rounded border-gray-300 text-[#2a9d8f] focus:ring-[#2a9d8f]/20"
              />
              <label htmlFor="acceptTerms" className="text-gray-600 text-sm">
                J'accepte le système d'entraide 7 Ensemble <span className="text-red-500">*</span>
              </label>
            </div>

            {/* Choisir mon option */}
            <div className="pt-2">
              <p className="text-gray-700 font-medium mb-3 text-sm">
                Choisir mon option
              </p>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setConstellation('triangulum')}
                  className={`py-4 rounded-xl border-2 transition-all duration-300 ${
                    constellation === 'triangulum'
                      ? 'border-[#2a9d8f] bg-[#2a9d8f]/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-center">
                    <p className="text-2xl mb-1">🔺</p>
                    <p className="text-sm font-medium text-gray-900">TRIANGULUM
3 personnes</p>
                    <p className="text-xs text-gray-500">21€</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setConstellation('pleiade')}
                  className={`py-4 rounded-xl border-2 transition-all duration-300 ${
                    constellation === 'pleiade'
                      ? 'border-[#f59e0b] bg-[#f59e0b]/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-center">
                    <p className="text-2xl mb-1">⭐</p>
                    <p className="text-sm font-medium text-gray-900">LA PLÉIADE 7 personnes</p>
                    <p className="text-xs text-gray-500">21€</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Pseudo et Mot de passe */}
            {constellation && (
              <div className="pt-4 space-y-4 border-t border-gray-100">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2">
                      Pseudo <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={pseudo}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPseudo(e.target.value)}
                      placeholder="Votre pseudo"
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#2a9d8f] focus:outline-none focus:ring-2 focus:ring-[#2a9d8f]/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2">
                      Mot de passe <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#2a9d8f] focus:outline-none focus:ring-2 focus:ring-[#2a9d8f]/20 transition-all"
                    />
                  </div>
                </div>
              </div>
            )}

            {registerError && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-red-600 text-sm">
                {registerError}
              </div>
            )}

            {/* Submit Button */}
            <button
              onClick={handleRegister}
              className="w-full bg-[#2a9d8f] hover:bg-[#248a7e] text-white font-semibold py-3 rounded-xl transition-all shadow-sm"
            >
              S'inscrire
            </button>
          </div>
        </div>

        {/* Footer text */}
        <p className="text-center text-gray-400 text-sm mt-6">
          En vous inscrivant, vous acceptez les conditions d'utilisation de 7 Ensemble
        </p>
      </div>
    </div>
  );
}
