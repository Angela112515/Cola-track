"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, AreaChart, Area, ComposedChart, Bar } from "@/lib/dynamicCharts"
import { KPICard } from "./KPICard"
import { useData } from "@/context/DataContext"
import { useMemo } from "react"

// Mock Data (Fallback)
const MOCK_PROCESS_DATA = Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    permeateFlow: 1200 + Math.random() * 100 - 50,
    concentrateFlow: 300 + Math.random() * 50 - 25,
    recoveryRate: 75 + Math.random() * 5 - 2.5,
    conductivity: 15 + Math.random() * 5,
    tds: 10 + Math.random() * 3,
    turbidity: 0.2 + Math.random() * 0.1,
    phIn: 7.2 + Math.random() * 0.4 - 0.2,
    phOut: 6.8 + Math.random() * 0.3 - 0.15,
}))

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white/95 backdrop-blur-sm px-3 py-2 rounded-lg border border-gray-100 shadow-xl text-xs">
                <p className="font-semibold text-gray-700 mb-1">{label}</p>
                <div className="space-y-0.5">
                    {payload.map((entry: any, index: number) => (
                        <div key={index} className="flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: entry.color }} />
                            <span className="text-gray-500 capitalize">{entry.name}:</span>
                            <span className="font-medium text-gray-900">
                                {Number(entry.value).toFixed(2)}
                                {entry.unit}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        )
    }
    return null
}

export function OsmoseurStats() {
    const { osmoseurList } = useData()

    const { chartData, latestMetrics } = useMemo(() => {
        if (osmoseurList.length === 0) {
            return {
                chartData: MOCK_PROCESS_DATA,
                latestMetrics: {
                    debitPermeat: 1250,
                    debitConcentrat: 320,
                    tauxRecuperation: 78.5,
                    pressionDiff: 1.2,
                    chloreLibre: 0.45,
                    durete: 2.1
                }
            }
        }

        const sorted = [...osmoseurList].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

        const data = sorted.map(item => ({
            time: new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            permeateFlow: parseFloat(item.debitPermeat),
            concentrateFlow: parseFloat(item.debitConcentrat),
            recoveryRate: parseFloat(item.tauxRecuperation),
            conductivity: parseFloat(item.conductivitePermeat),
            tds: parseFloat(item.tds),
            turbidity: parseFloat(item.turbidite),
            phIn: parseFloat(item.phEntree),
            phOut: parseFloat(item.phSortie),
        }))

        const latest = sorted[sorted.length - 1]

        return {
            chartData: data,
            latestMetrics: {
                debitPermeat: parseFloat(latest.debitPermeat),
                debitConcentrat: parseFloat(latest.debitConcentrat),
                tauxRecuperation: parseFloat(latest.tauxRecuperation),
                pressionDiff: 1.2, // Not in input form yet, keeping static
                chloreLibre: parseFloat(latest.chloreLibre),
                durete: parseFloat(latest.dureteTotale)
            }
        }
    }, [osmoseurList])

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center gap-3 mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                        OSMOSEUR
                    </h2>
                    <p className="text-gray-500 text-sm">Performance et qualité de l'eau</p>
                </div>
            </div>

            {/* 1. Rendement et efficacité */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <KPICard
                    title="Débit Perméat"
                    value={latestMetrics.debitPermeat}
                    unit="L/h"
                    change={2.5}
                    trend="up"
                />
                <KPICard
                    title="Débit Concentrat"
                    value={latestMetrics.debitConcentrat}
                    unit="L/h"
                    change={-1.2}
                    trend="down"
                />
                <KPICard
                    title="Taux Récupération"
                    value={latestMetrics.tauxRecuperation}
                    unit="%"
                    status="success"
                    subtext="Objectif: >75%"
                />
                <KPICard
                    title="Pression Diff"
                    value={latestMetrics.pressionDiff}
                    unit="bar"
                    status="warning"
                    subtext="Seuil alerte: 1.5 bar"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border border-gray-200 shadow-sm bg-white">
                    <CardHeader>
                        <CardTitle className="text-lg font-semibold text-gray-900">Rendement du Procédé</CardTitle>
                        <CardDescription className="text-gray-500">Débits et taux de récupération en temps réel</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={chartData} syncId="osmoseurSync">
                                <defs>
                                    <linearGradient id="colorPermeate" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="time" stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis yAxisId="left" stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} label={{ value: 'L/h', angle: -90, position: 'insideLeft' }} />
                                <YAxis yAxisId="right" orientation="right" stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} label={{ value: '%', angle: 90, position: 'insideRight' }} />
                                <Tooltip content={<CustomTooltip />} />
                                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                                <Area
                                    yAxisId="left"
                                    type="monotone"
                                    dataKey="permeateFlow"
                                    name="Débit Perméat"
                                    stroke="#0ea5e9"
                                    fill="url(#colorPermeate)"
                                    strokeWidth={3}
                                />
                                <Line
                                    yAxisId="right"
                                    type="monotone"
                                    dataKey="recoveryRate"
                                    name="Taux de Récupération"
                                    stroke="#10b981"
                                    strokeWidth={2}
                                    dot={false}
                                />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* 2. Qualité de l'eau */}
                <Card className="border border-gray-200 shadow-sm bg-white">
                    <CardHeader>
                        <CardTitle className="text-lg font-semibold text-gray-900">Qualité de l'Eau Produite</CardTitle>
                        <CardDescription className="text-gray-500">Conductivité et TDS avec seuils réglementaires</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData} syncId="osmoseurSync">
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="time" stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip content={<CustomTooltip />} />
                                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                                {/* Seuil band */}
                                <Line
                                    type="monotone"
                                    dataKey="conductivity"
                                    name="Conductivité (µS/cm)"
                                    stroke="#8b5cf6"
                                    strokeWidth={2}
                                    dot={false}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="tds"
                                    name="TDS (ppm)"
                                    stroke="#f59e0b"
                                    strokeWidth={2}
                                    dot={false}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="turbidity"
                                    name="Turbidité (NTU)"
                                    stroke="#ef4444"
                                    strokeWidth={2}
                                    dot={false}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* 3. pH entrée vs sortie */}
                <Card className="md:col-span-2 border border-gray-200 shadow-sm bg-white">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-gray-900">
                            Évolution pH (Entrée vs Sortie)
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData} syncId="osmoseurSync">
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="time" stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis domain={[6, 8]} stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip content={<CustomTooltip />} />
                                <Legend />
                                <Line
                                    type="step"
                                    dataKey="phIn"
                                    name="pH Entrée"
                                    stroke="#9333ea"
                                    strokeWidth={2}
                                    strokeDasharray="5 5"
                                />
                                <Line
                                    type="step"
                                    dataKey="phOut"
                                    name="pH Sortie"
                                    stroke="#22c55e"
                                    strokeWidth={2}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* 4. Paramètres de sécurité */}
                <Card className="border border-gray-200 shadow-sm bg-white">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base text-gray-900">
                            Sécurité Sanitaire
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <div className="flex justify-between items-end">
                                <span className="text-sm font-medium text-gray-500">Chlore Libre Résiduel</span>
                                <span className="text-2xl font-bold text-emerald-600">{latestMetrics.chloreLibre}
                                    <span className="text-sm font-normal text-gray-500 ml-1">mg/L</span>
                                </span>
                            </div>
                            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-500 w-[65%]" />
                            </div>
                            <div className="flex justify-between text-xs text-gray-500">
                                <span>Min: 0.2</span>
                                <span>Max: 0.8</span>
                            </div>
                        </div>

                        <div className="space-y-2 pt-4 border-t border-gray-200">
                            <div className="flex justify-between items-end">
                                <span className="text-sm font-medium text-gray-500">Dureté (TH)</span>
                                <span className="text-2xl font-bold text-amber-500">{latestMetrics.durete}
                                    <span className="text-sm font-normal text-gray-500 ml-1">°f</span>
                                </span>
                            </div>
                            <div className="h-10 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={chartData.slice(-10)}>
                                        <Line type="monotone" dataKey="conductivity" stroke="#f59e0b" strokeWidth={2} dot={false} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
