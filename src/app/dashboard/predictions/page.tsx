"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { AlertTriangle, CheckCircle, Clock, TrendingUp, Wrench } from "lucide-react"
import { cn } from "@/lib/utils"

// Simple Progress Component since we don't have it yet
function ProgressBar({ value, className, indicatorClassName }: { value: number, className?: string, indicatorClassName?: string }) {
    return (
        <div className={cn("h-2 w-full bg-gray-100 rounded-full overflow-hidden", className)}>
            <div
                className={cn("h-full bg-primary transition-all duration-500", indicatorClassName)}
                style={{ width: `${value}%` }}
            />
        </div>
    )
}

const machines = [
    { id: 1, name: "Osmoseur L1", health: 92, status: "healthy", prediction: "Aucune panne prévue", nextMaintenance: "15 jours" },
    { id: 2, name: "Remplisseuse L1", health: 45, status: "warning", prediction: "Risque de panne moteur (85%)", nextMaintenance: "URGENT" },
    { id: 3, name: "Compresseur A", health: 78, status: "healthy", prediction: "Maintenance préventive recommandée", nextMaintenance: "5 jours" },
    { id: 4, name: "Chiller B", health: 15, status: "critical", prediction: "Défaillance imminente", nextMaintenance: "IMMÉDIAT" },
]

export default function PredictionsPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-foreground">Maintenance Prédictive</h2>
                    <p className="text-gray-500">Anticipation des pannes et gestion de la santé des équipements.</p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {machines.map((machine) => (
                    <Card key={machine.id} className={cn("border-l-4",
                        machine.status === "healthy" ? "border-l-green-500" :
                            machine.status === "warning" ? "border-l-orange-500" : "border-l-red-500"
                    )}>
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-start">
                                <CardTitle className="text-lg">{machine.name}</CardTitle>
                                {machine.status === "healthy" ? <CheckCircle className="h-5 w-5 text-green-500" /> :
                                    machine.status === "warning" ? <AlertTriangle className="h-5 w-5 text-orange-500" /> :
                                        <AlertTriangle className="h-5 w-5 text-red-500" />}
                            </div>
                            <CardDescription>Santé globale</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="font-medium">{machine.health}%</span>
                                    </div>
                                    <ProgressBar
                                        value={machine.health}
                                        indicatorClassName={
                                            machine.status === "healthy" ? "bg-green-500" :
                                                machine.status === "warning" ? "bg-orange-500" : "bg-red-500"
                                        }
                                    />
                                </div>

                                <div className="space-y-2 pt-2 border-t border-gray-100">
                                    <div className="flex items-start space-x-2">
                                        <TrendingUp className="h-4 w-4 text-gray-400 mt-0.5" />
                                        <p className="text-sm text-gray-600">{machine.prediction}</p>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Clock className="h-4 w-4 text-gray-400" />
                                        <p className="text-sm text-gray-600">Maintenance: <span className="font-medium text-foreground">{machine.nextMaintenance}</span></p>
                                    </div>
                                </div>

                                {machine.status !== "healthy" && (
                                    <Button
                                        variant={machine.status === "critical" ? "destructive" : "outline"}
                                        className="w-full mt-2"
                                        size="sm"
                                    >
                                        <Wrench className="mr-2 h-3 w-3" /> Planifier Intervention
                                    </Button>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Timeline or Detailed Analysis could go here */}
            <Card>
                <CardHeader>
                    <CardTitle>Chronologie des Événements Prévus</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="relative border-l border-gray-200 ml-3 space-y-8 py-4">
                        <div className="mb-8 ml-6">
                            <span className="absolute flex items-center justify-center w-6 h-6 bg-red-100 rounded-full -left-3 ring-8 ring-white">
                                <AlertTriangle className="w-3 h-3 text-red-600" />
                            </span>
                            <h3 className="flex items-center mb-1 text-lg font-semibold text-gray-900">Défaillance Chiller B</h3>
                            <time className="block mb-2 text-sm font-normal leading-none text-gray-400">Dans 2 heures (Probabilité: 95%)</time>
                            <p className="mb-4 text-base font-normal text-gray-500">Vibrations anormales détectées sur le compresseur principal. Arrêt recommandé.</p>
                        </div>
                        <div className="mb-8 ml-6">
                            <span className="absolute flex items-center justify-center w-6 h-6 bg-orange-100 rounded-full -left-3 ring-8 ring-white">
                                <Wrench className="w-3 h-3 text-orange-600" />
                            </span>
                            <h3 className="flex items-center mb-1 text-lg font-semibold text-gray-900">Maintenance Remplisseuse L1</h3>
                            <time className="block mb-2 text-sm font-normal leading-none text-gray-400">Demain, 08:00</time>
                            <p className="mb-4 text-base font-normal text-gray-500">Remplacement préventif des joints d'étanchéité suite à détection de micro-fuites.</p>
                        </div>
                        <div className="ml-6">
                            <span className="absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -left-3 ring-8 ring-white">
                                <CheckCircle className="w-3 h-3 text-blue-600" />
                            </span>
                            <h3 className="flex items-center mb-1 text-lg font-semibold text-gray-900">Inspection Générale</h3>
                            <time className="block mb-2 text-sm font-normal leading-none text-gray-400">Dans 5 jours</time>
                            <p className="mb-4 text-base font-normal text-gray-500">Audit trimestriel de performance énergétique.</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
