"use client";

import React, { useState } from 'react';
import type { User, Payment, SubAccount, CountryStats } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';

interface AdminPanelProps {
  users: User[];
  payments: Payment[];
  subAccounts: SubAccount[];
  countryStats: CountryStats[];
  onBlockUser: (userId: string) => void;
  onUnblockUser: (userId: string) => void;
  onBack: () => void;
}

export function AdminPanel({
  users,
  payments,
  subAccounts,
  countryStats,
  onBlockUser,
  onUnblockUser,
  onBack
}: AdminPanelProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTab, setSelectedTab] = useState('overview');

  // Stats
  const totalUsers = users.length;
  const totalPayments = payments.length;
  const pendingPayments = payments.filter(p => p.status === 'pending').length;
  const confirmedPayments = payments.filter(p => p.status === 'confirmed').length;
  const totalAmount = payments.filter(p => p.status === 'confirmed').reduce((sum, p) => sum + p.amount, 0);

  // Filtrer les utilisateurs
  const filteredUsers = users.filter(u =>
    u.pseudo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Trouver le statut d'un utilisateur
  const getUserStatus = (userId: string) => {
    const userSubAccounts = subAccounts.filter(sa => sa.userId === userId);
    if (userSubAccounts.some(sa => sa.status === 'blocked')) return 'blocked';
    if (userSubAccounts.some(sa => sa.status === 'active')) return 'active';
    return 'inactive';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={onBack}>
            ← Retour
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Panneau d'administration</h1>
            <p className="text-muted-foreground">Gérez les utilisateurs et les transactions</p>
          </div>
        </div>
        <Badge className="bg-amber-600 text-lg px-4 py-1">Admin</Badge>
      </div>

      {/* Stats overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Utilisateurs</p>
            <p className="text-2xl font-bold">{totalUsers}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Transactions</p>
            <p className="text-2xl font-bold">{totalPayments}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">En attente</p>
            <p className="text-2xl font-bold text-yellow-600">{pendingPayments}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Confirmés</p>
            <p className="text-2xl font-bold text-green-600">{confirmedPayments}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Volume total</p>
            <p className="text-2xl font-bold text-emerald-600">{totalAmount} €</p>
          </CardContent>
        </Card>
      </div>

      {/* Main content */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList>
          <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
          <TabsTrigger value="users">Utilisateurs</TabsTrigger>
          <TabsTrigger value="payments">Transactions</TabsTrigger>
          <TabsTrigger value="countries">Pays</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Paiements en attente */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span>⏳</span>
                  Paiements en attente
                  {pendingPayments > 0 && (
                    <Badge className="bg-yellow-600">{pendingPayments}</Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {payments.filter(p => p.status === 'pending').length === 0 ? (
                    <p className="text-muted-foreground text-center py-4">Aucun paiement en attente</p>
                  ) : (
                    payments.filter(p => p.status === 'pending').map((payment) => (
                      <div
                        key={payment.id}
                        className="p-3 rounded-lg border bg-yellow-50 dark:bg-yellow-950"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">{payment.fromPseudo} → {payment.toPseudo}</p>
                            <p className="text-sm text-muted-foreground">
                              {payment.amount} € - {new Date(payment.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="flex gap-1">
                            <Badge variant="outline" className={payment.payerConfirmed ? "text-green-600" : "text-yellow-600"}>
                              {payment.payerConfirmed ? "Envoyé" : "Non envoyé"}
                            </Badge>
                            <Badge variant="outline" className={payment.receiverConfirmed ? "text-green-600" : "text-yellow-600"}>
                              {payment.receiverConfirmed ? "Reçu" : "Non reçu"}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Derniers inscrits */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span>👥</span>
                  Derniers inscrits
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {users.slice(-5).reverse().map((user) => (
                    <div
                      key={user.id}
                      className="p-3 rounded-lg border flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                          <span className="text-white font-bold">
                            {user.pseudo.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium">{user.pseudo}</p>
                          <p className="text-xs text-muted-foreground">{user.country}</p>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-4">
          <div className="flex gap-4">
            <Input
              placeholder="Rechercher un utilisateur..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pseudo</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Pays</TableHead>
                    <TableHead>Paiement</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead>Inscrit le</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => {
                    const status = getUserStatus(user.id);
                    return (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                              <span className="text-white text-sm font-bold">
                                {user.pseudo.charAt(0).toUpperCase()}
                              </span>
                            </div>
                            {user.pseudo}
                            {user.isAdmin && <Badge className="bg-amber-600 text-xs">Admin</Badge>}
                          </div>
                        </TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{user.country}</TableCell>
                        <TableCell className="capitalize">{user.paymentMethod}</TableCell>
                        <TableCell>
                          <Badge className={cn(
                            status === 'active' ? 'bg-green-600' :
                            status === 'blocked' ? 'bg-red-600' : 'bg-gray-600'
                          )}>
                            {status === 'active' ? 'Actif' :
                             status === 'blocked' ? 'Bloqué' : 'Inactif'}
                          </Badge>
                        </TableCell>
                        <TableCell>{new Date(user.createdAt).toLocaleDateString()}</TableCell>
                        <TableCell>
                          {!user.isAdmin && (
                            status === 'blocked' ? (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => onUnblockUser(user.id)}
                              >
                                Débloquer
                              </Button>
                            ) : (
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => onBlockUser(user.id)}
                              >
                                Bloquer
                              </Button>
                            )
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payments Tab */}
        <TabsContent value="payments" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>De</TableHead>
                    <TableHead>Vers</TableHead>
                    <TableHead>Montant</TableHead>
                    <TableHead>Tour</TableHead>
                    <TableHead>Envoyé</TableHead>
                    <TableHead>Reçu</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-medium">{payment.fromPseudo}</TableCell>
                      <TableCell>{payment.toPseudo}</TableCell>
                      <TableCell>{payment.amount} €</TableCell>
                      <TableCell>{payment.tour}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={payment.payerConfirmed ? "text-green-600" : "text-yellow-600"}>
                          {payment.payerConfirmed ? "Oui" : "Non"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={payment.receiverConfirmed ? "text-green-600" : "text-yellow-600"}>
                          {payment.receiverConfirmed ? "Oui" : "Non"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={cn(
                          payment.status === 'confirmed' ? 'bg-green-600' :
                          payment.status === 'pending' ? 'bg-yellow-600' : 'bg-red-600'
                        )}>
                          {payment.status === 'confirmed' ? 'Confirmé' :
                           payment.status === 'pending' ? 'En attente' : 'Litige'}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(payment.createdAt).toLocaleDateString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Countries Tab */}
        <TabsContent value="countries" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pays</TableHead>
                    <TableHead>Total membres</TableHead>
                    <TableHead>Complets</TableHead>
                    <TableHead>Manque 1</TableHead>
                    <TableHead>Manque 2</TableHead>
                    <TableHead>Manque 3+</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {countryStats.map((stat) => (
                    <TableRow key={stat.countryCode}>
                      <TableCell className="font-medium">{stat.countryName}</TableCell>
                      <TableCell>{stat.totalMembers.toLocaleString()}</TableCell>
                      <TableCell className="text-green-600">{stat.complete.toLocaleString()}</TableCell>
                      <TableCell className="text-blue-600">{stat.needsOne}</TableCell>
                      <TableCell className="text-yellow-600">{stat.needsTwo}</TableCell>
                      <TableCell className="text-red-600">{stat.needsThree}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
