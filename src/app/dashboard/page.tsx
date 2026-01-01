"use client"

import { useData } from "@/context/DataContext"
import { Activity, AlertTriangle, Zap, Clock, Ban, BarChart3, Droplets, Package } from "lucide-react"
import { KPICard } from "@/components/dashboard/KPICard"
import { SystemHealthBadge } from "@/components/dashboard/SystemHealthBadge"
import { MachineStatusCard } from "@/components/dashboard/MachineStatusCard"
import { AlertList } from "@/components/dashboard/AlertList"
import { PerformanceEnergyWidget } from "@/components/dashboard/PerformanceEnergyWidget"
import { RecentActivity } from "@/components/dashboard/RecentActivity"

export default function DashboardPage() {
    const { osmoseurList, remplisseuseList } = useData()

    // Derived Metrics (simplified logic for demo)
    const latestOsmoseur = osmoseurList[0] || {}
    const latestRemplisseuse = remplisseuseList[0] || {}

    // Example Mock Calculation
    const activeAlerts = 2 // Mocked
    const systemStatus = activeAlerts > 5 ? "critical" : activeAlerts > 0 ? "warning" : "ok"

    // KPIs
    const kpis = [
        {
            title: "Disponibilité Globale",
            value: "98.5%",
            icon: Activity,
            trend: "+0.5%",
            trendUp: true,
            color: "text-[#2ECC71]"
        },
        {
            title: "Rendement Moyen",
            value: "94.2%",
            icon: BarChart3,
            trend: "Stable",
            trendUp: true,
            color: "text-[#1976D2]"
        },
        {
            title: "MTBF Moyen",
            value: "145h",
            icon: Clock,
            trend: "+12h",
            trendUp: true,
            color: "text-[#1F2937]"
        },
        {
            title: "Arrêts Non Planifiés",
            value: "1",
            icon: Ban,
            trend: "-2",
            trendUp: true, // fewer stops is good
            color: "text-[#F39C12]"
        },
        {
            title: "Conso Énergétique",
            value: "850 kWh",
            icon: Zap,
            trend: "-5%",
            trendUp: true, // less energy is good
            color: "text-[#1976D2]"
        },
        {
            title: "Alertes Actives",
            value: activeAlerts.toString(),
            icon: AlertTriangle,
            trend: "+1",
            trendUp: false,
            color: activeAlerts > 0 ? "text-[#E41E26]" : "text-[#2ECC71]"
        }
    ]

    const alerts = [
        { id: "1", message: "Dérive température Remplisseuse", severity: "warning" as const, time: "10:30", machine: "Remplisseuse" },
        { id: "2", message: "Pression filtre amont élevée", severity: "info" as const, time: "09:15", machine: "Osmoseur" }
    ]

    return (
        <div className="space-y-8 bg-[#F3F4F6] min-h-screen p-6">
            {/* 1. Header & Global Status */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div>
                    <h1 className="text-2xl font-bold text-[#1F2937]">Vue d&apos;ensemble du système</h1>
                    <p className="text-gray-500 text-sm">Dernière mise à jour : Aujourd&apos;hui, {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
                <div className="flex items-center gap-4">
                    <SystemHealthBadge status={systemStatus} />
                </div>
            </div>

            {/* 2. Executive KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {kpis.map((kpi, idx) => (
                    <KPICard
                        key={idx}
                        title={kpi.title}
                        value={kpi.value}
                        icon={kpi.icon}
                        trend={kpi.trend}
                        trendUp={kpi.trendUp}
                        color={kpi.color}
                    />
                ))}
            </div>

            {/* 3. System View (Machines) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <MachineStatusCard
                    name="Osmoseur"
                    status="ok"
                    lastUpdate="10 min"
                    alertCount={1}
                    icon={Droplets}
                />
                <MachineStatusCard
                    name="Remplisseuse"
                    status="warning"
                    lastUpdate="Just now"
                    alertCount={1}
                    icon={Package}
                />
            </div>

            {/* 4. Action & Analysis Block */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Alerts */}
                <div className="lg:col-span-1 h-full">
                    <AlertList alerts={alerts} />
                </div>

                {/* Performance & Energy */}
                <div className="lg:col-span-1 h-full">
                    <PerformanceEnergyWidget />
                </div>

                {/* Recent Activity */}
                <div className="lg:col-span-1 h-full">
                    <RecentActivity />
                </div>
            </div>
        </div>
    )
}
