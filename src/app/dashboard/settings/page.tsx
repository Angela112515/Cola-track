"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Bell, FileText, Lock, User, Shield, Download, Mail } from "lucide-react"
import { cn } from "@/lib/utils"

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState("general")

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-foreground">Paramètres</h2>
                    <p className="text-gray-500">Gestion de votre compte et des préférences système.</p>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Settings Navigation */}
                <Card className="w-full lg:w-64 h-fit">
                    <CardContent className="p-2">
                        <nav className="space-y-1">
                            {[
                                { id: "general", label: "Général", icon: User },
                                { id: "notifications", label: "Notifications", icon: Bell },
                                { id: "security", label: "Sécurité", icon: Lock },
                                { id: "reports", label: "Rapports", icon: FileText },
                                { id: "admin", label: "Administration", icon: Shield },
                            ].map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveTab(item.id)}
                                    className={cn(
                                        "w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                                        activeTab === item.id
                                            ? "bg-primary/10 text-primary"
                                            : "text-gray-600 hover:bg-gray-50 hover:text-foreground"
                                    )}
                                >
                                    <item.icon className="h-4 w-4" />
                                    <span>{item.label}</span>
                                </button>
                            ))}
                        </nav>
                    </CardContent>
                </Card>

                {/* Settings Content */}
                <div className="flex-1">
                    {activeTab === "general" && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Profil Utilisateur</CardTitle>
                                <CardDescription>Gérez vos informations personnelles.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Nom complet</label>
                                        <Input defaultValue="Admin User" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Email</label>
                                        <Input defaultValue="admin@coca-cola.com" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Poste</label>
                                        <Input defaultValue="Responsable Maintenance" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Langue</label>
                                        <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                                            <option>Français</option>
                                            <option>English</option>
                                        </select>
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button>Sauvegarder les modifications</Button>
                            </CardFooter>
                        </Card>
                    )}

                    {activeTab === "reports" && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Rapports Automatiques</CardTitle>
                                <CardDescription>Configurez et téléchargez vos rapports d'activité.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
                                    <div className="flex items-center space-x-4">
                                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                                            <FileText className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h4 className="font-medium">Rapport Hebdomadaire</h4>
                                            <p className="text-sm text-gray-500">Généré le Lundi à 08:00</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm">
                                        <Download className="mr-2 h-4 w-4" /> PDF
                                    </Button>
                                </div>

                                <div className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
                                    <div className="flex items-center space-x-4">
                                        <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                                            <FileText className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h4 className="font-medium">Bilan Énergétique Mensuel</h4>
                                            <p className="text-sm text-gray-500">Généré le 1er du mois</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm">
                                        <Download className="mr-2 h-4 w-4" /> Excel
                                    </Button>
                                </div>

                                <div className="pt-4 border-t border-gray-100">
                                    <h4 className="font-medium mb-4">Configuration d'envoi</h4>
                                    <div className="flex items-center space-x-2">
                                        <Input placeholder="Email destinataire additionnel" className="max-w-sm" />
                                        <Button variant="secondary">
                                            <Mail className="mr-2 h-4 w-4" /> Ajouter
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Other tabs placeholders */}
                    {(activeTab === "notifications" || activeTab === "security" || activeTab === "admin") && (
                        <Card>
                            <CardHeader>
                                <CardTitle>En construction</CardTitle>
                                <CardDescription>Cette section est en cours de développement.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-col items-center justify-center py-8 text-gray-400">
                                    <Shield className="h-12 w-12 mb-4 opacity-20" />
                                    <p>Fonctionnalité bientôt disponible.</p>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    )
}
