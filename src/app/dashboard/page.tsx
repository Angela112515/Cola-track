"use client"

import { useState } from "react"
import { Activity, BarChart3, Database, Factory, Filter, RefreshCcw, Settings } from "lucide-react"

import { KPICard } from "@/components/dashboard/KPICard"
import { TimeSeriesChart, CorrelationChart } from "./components/DashboardCharts"
import { TechnicianTable } from "./components/TechnicianTable"
import { AlertBanner } from "./components/AlertBanner"
import { EquipmentSelector, type EquipmentType } from "./components/EquipmentSelector"
import { useDashboardData } from "./hooks/useDashboardData"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"

export default function DashboardPage() {
    // --- STATE ---
    const [dateRange, setDateRange] = useState({
        start: "2025-12-01",
        end: new Date().toISOString().split('T')[0]
    })
    const [equipment, setEquipment] = useState<EquipmentType>("all")

    // --- FETCH DATA (UNIFIED) ---
    const { data, loading, error, refetch } = useDashboardData({
        startDate: dateRange.start,
        endDate: dateRange.end,
        equipment
    })

    // --- RENDER ---
    return (
        <div className="min-h-screen bg-gray-50 p-6 space-y-6">
            {/* HEADER */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                        Pilotage Production
                    </h1>
                    <p className="text-gray-600 mt-1">
                        Vue décisionnelle en temps réel
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    {/* Equipment Selector */}
                    <EquipmentSelector selected={equipment} onChange={setEquipment} />

                    {/* Date Range */}
                    <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-gray-200 shadow-sm">
                        <Filter className="h-4 w-4 text-gray-500" />
                        <input
                            type="date"
                            value={dateRange.start}
                            onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                            className="text-sm border-none focus:ring-0 p-0 text-gray-700"
                        />
                        <span className="text-gray-400">→</span>
                        <input
                            type="date"
                            value={dateRange.end}
                            onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                            className="text-sm border-none focus:ring-0 p-0 text-gray-700"
                        />
                    </div>

                    {/* Refresh */}
                    <button
                        onClick={() => refetch()}
                        disabled={loading}
                        className="p-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors shadow-sm disabled:opacity-50"
                    >
                        <RefreshCcw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                    </button>
                </div>
            </div>

            {/* ALERTS BANNER */}
            {data?.alerts && <AlertBanner alerts={data.alerts} />}

            {/* ERROR STATE */}
            {error && (
                <div className="bg-rose-50 border border-rose-200 rounded-lg p-4 text-rose-900">
                    <p className="font-medium">Erreur de chargement</p>
                    <p className="text-sm mt-1">{error.message}</p>
                </div>
            )}

            {/* LOADING STATE */}
            {loading && !data && (
                <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
                </div>
            )}

            {/* DASHBOARD CONTENT */}
            {data && (
                <>
                    {/* KPI CARDS */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                        {data.kpis.rendement_global && (
                            <KPICard
                                title="Rendement Global"
                                value={data.kpis.rendement_global.value}
                                unit={data.kpis.rendement_global.unit}
                                previous={data.kpis.rendement_global.previous}
                                target={data.kpis.rendement_global.target}
                                change={data.kpis.rendement_global.change}
                                trend={data.kpis.rendement_global.trend}
                                status={data.kpis.rendement_global.status}
                                icon={<Factory className="h-4 w-4" />}
                            />
                        )}
                        {data.kpis.taux_recuperation_osmoseur && (
                            <KPICard
                                title="Taux Récupération"
                                value={data.kpis.taux_recuperation_osmoseur.value}
                                unit={data.kpis.taux_recuperation_osmoseur.unit}
                                previous={data.kpis.taux_recuperation_osmoseur.previous}
                                target={data.kpis.taux_recuperation_osmoseur.target}
                                change={data.kpis.taux_recuperation_osmoseur.change}
                                trend={data.kpis.taux_recuperation_osmoseur.trend}
                                status={data.kpis.taux_recuperation_osmoseur.status}
                                icon={<Database className="h-4 w-4" />}
                            />
                        )}
                        {data.kpis.production_totale && (
                            <KPICard
                                title="Production"
                                value={data.kpis.production_totale.value.toLocaleString()}
                                unit={data.kpis.production_totale.unit}
                                previous={data.kpis.production_totale.previous}
                                target={data.kpis.production_totale.target}
                                change={data.kpis.production_totale.change}
                                trend={data.kpis.production_totale.trend}
                                status={data.kpis.production_totale.status}
                                icon={<BarChart3 className="h-4 w-4" />}
                            />
                        )}
                        {data.kpis.temps_arret && (
                            <KPICard
                                title="Temps d'Arrêt"
                                value={data.kpis.temps_arret.value}
                                unit={data.kpis.temps_arret.unit}
                                previous={data.kpis.temps_arret.previous}
                                target={data.kpis.temps_arret.target}
                                change={data.kpis.temps_arret.change}
                                trend={data.kpis.temps_arret.trend}
                                status={data.kpis.temps_arret.status}
                                icon={<Settings className="h-4 w-4" />}
                            />
                        )}
                        {data.kpis.qualite_eau && (
                            <KPICard
                                title="Qualité Eau"
                                value={data.kpis.qualite_eau.value}
                                unit={data.kpis.qualite_eau.unit}
                                previous={data.kpis.qualite_eau.previous}
                                target={data.kpis.qualite_eau.target}
                                change={data.kpis.qualite_eau.change}
                                trend={data.kpis.qualite_eau.trend}
                                status={data.kpis.qualite_eau.status}
                                icon={<Activity className="h-4 w-4" />}
                            />
                        )}
                    </div>


                    {/* CHARTS SECTION */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Main Efficiency Chart - Remplisseuse */}
                        {data.timeseries.rendement && (
                            <div className="lg:col-span-2">
                                <TimeSeriesChart
                                    title="Évolution du Rendement"
                                    description="Analyse quotidienne de l'efficacité de production"
                                    data={data.timeseries.rendement}
                                    metricKey="rendement"
                                    color="#059669"
                                    unit="%"
                                />
                            </div>
                        )}

                        {/* Correlation */}
                        <CorrelationChart data={data.correlations} />
                    </div>

                    {/* SECONDARY ROW */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Osmoseur Chart */}
                        {data.timeseries.taux_recuperation && (
                            <TimeSeriesChart
                                title="Performance Osmoseur"
                                description="Suivi du taux de récupération"
                                data={data.timeseries.taux_recuperation}
                                metricKey="taux_recuperation"
                                color="#3b82f6"
                                unit="%"
                            />
                        )}

                        {/* Technician Table */}
                        <TechnicianTable
                            title="Performance des Équipes"
                            data={data.technicians}
                        />
                    </div>
                </>
            )}
        </div>
    )
}
