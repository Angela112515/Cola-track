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
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
            {/* Main container with max-width and responsive padding */}
            <div className="max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8">

                {/* HEADER */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-6">
                    <div className="space-y-1">
                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-gray-900">
                            Pilotage Production
                        </h1>
                        <p className="text-sm sm:text-base text-gray-600">
                            Vue décisionnelle en temps réel
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                        {/* Equipment Selector */}
                        <EquipmentSelector selected={equipment} onChange={setEquipment} />

                        {/* Date Range */}
                        <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                            <Filter className="h-4 w-4 text-gray-500 flex-shrink-0" />
                            <input
                                type="date"
                                value={dateRange.start}
                                onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                                className="text-xs sm:text-sm border-none focus:ring-0 p-0 text-gray-700 w-[110px] sm:w-auto"
                            />
                            <span className="text-gray-400">→</span>
                            <input
                                type="date"
                                value={dateRange.end}
                                onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                                className="text-xs sm:text-sm border-none focus:ring-0 p-0 text-gray-700 w-[110px] sm:w-auto"
                            />
                        </div>

                        {/* Refresh */}
                        <button
                            onClick={() => refetch()}
                            disabled={loading}
                            className="p-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 active:bg-emerald-800 transition-all shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Actualiser les données"
                        >
                            <RefreshCcw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                        </button>
                    </div>
                </div>

                {/* ALERTS BANNER */}
                {data?.alerts && <AlertBanner alerts={data.alerts} />}

                {/* ERROR STATE */}
                {error && (
                    <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 sm:p-5 text-rose-900 shadow-sm animate-in fade-in-0 slide-in-from-top-4 duration-500">
                        <p className="font-semibold text-sm sm:text-base">Erreur de chargement</p>
                        <p className="text-xs sm:text-sm mt-1">{error.message}</p>
                    </div>
                )}

                {/* LOADING STATE */}
                {loading && !data && (
                    <div className="flex flex-col items-center justify-center py-16 sm:py-24">
                        <div className="animate-spin rounded-full h-12 w-12 sm:h-16 sm:w-16 border-4 border-gray-200 border-t-emerald-600"></div>
                        <p className="mt-4 text-sm text-gray-600 font-medium">Chargement des données...</p>
                    </div>
                )}

                {/* DASHBOARD CONTENT */}
                {data && (
                    <>
                        {/* SECTION: KPI CARDS */}
                        <section className="space-y-4">
                            <div className="flex items-center gap-2">
                                <div className="h-1 w-1 rounded-full bg-emerald-600"></div>
                                <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
                                    Indicateurs Clés
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5 lg:gap-6">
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
                        </section>

                        {/* SECTION: CHARTS */}
                        <section className="space-y-4 pt-4">
                            <div className="flex items-center gap-2">
                                <div className="h-1 w-1 rounded-full bg-blue-600"></div>
                                <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
                                    Analyses et Tendances
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
                                {/* Main Efficiency Chart - Remplisseuse */}
                                {data.timeseries.rendement && (
                                    <div className="lg:col-span-2">
                                        <Card className="border border-gray-200 shadow-md hover:shadow-xl transition-shadow duration-300">
                                            <TimeSeriesChart
                                                title="Évolution du Rendement"
                                                description="Analyse quotidienne de l'efficacité de production"
                                                data={data.timeseries.rendement}
                                                metricKey="rendement"
                                                color="#059669"
                                                unit="%"
                                            />
                                        </Card>
                                    </div>
                                )}

                                {/* Correlation */}
                                <div className="lg:col-span-1">
                                    <Card className="border border-gray-200 shadow-md hover:shadow-xl transition-shadow duration-300 h-full">
                                        <CorrelationChart data={data.correlations} />
                                    </Card>
                                </div>
                            </div>
                        </section>

                        {/* SECTION: SECONDARY ROW */}
                        <section className="space-y-4 pt-4">
                            <div className="flex items-center gap-2">
                                <div className="h-1 w-1 rounded-full bg-purple-600"></div>
                                <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
                                    Détails Opérationnels
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
                                {/* Osmoseur Chart */}
                                {data.timeseries.taux_recuperation && (
                                    <Card className="border border-gray-200 shadow-md hover:shadow-xl transition-shadow duration-300">
                                        <TimeSeriesChart
                                            title="Performance Osmoseur"
                                            description="Suivi du taux de récupération"
                                            data={data.timeseries.taux_recuperation}
                                            metricKey="taux_recuperation"
                                            color="#3b82f6"
                                            unit="%"
                                        />
                                    </Card>
                                )}

                                {/* Technician Table */}
                                <Card className="border border-gray-200 shadow-md hover:shadow-xl transition-shadow duration-300">
                                    <TechnicianTable
                                        title="Performance des Équipes"
                                        data={data.technicians}
                                    />
                                </Card>
                            </div>
                        </section>
                    </>
                )}
            </div>
        </div>
    )
}
