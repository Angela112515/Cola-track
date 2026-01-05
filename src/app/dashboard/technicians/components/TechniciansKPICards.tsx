/**
 * Technicians KPI Cards Component
 * 
 * Displays summary statistics in card format:
 * - Total technicians
 * - Active technicians
 * - Inactive technicians
 * - Total entries in period
 */

import { Users, UserCheck, UserX, Database } from "lucide-react"
import { KPICard } from "@/components/dashboard/KPICard"
import type { TechnicianSummaryStats } from "../services/techniciansService"

interface TechniciansKPICardsProps {
    stats: TechnicianSummaryStats | null
    loading: boolean
}

export function TechniciansKPICards({ stats, loading }: TechniciansKPICardsProps) {
    if (loading || !stats) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-32 bg-gray-100 animate-pulse rounded-xl"></div>
                ))}
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            <KPICard
                title="Total Techniciens"
                value={stats.total}
                unit=""
                icon={<Users className="h-4 w-4" />}
                status="neutral"
                trend="neutral"
            />

            <KPICard
                title="Techniciens Actifs"
                value={stats.active}
                unit=""
                icon={<UserCheck className="h-4 w-4" />}
                status="success"
                trend="neutral"
            />

            <KPICard
                title="Techniciens Inactifs"
                value={stats.inactive}
                unit=""
                icon={<UserX className="h-4 w-4" />}
                status={stats.inactive > 0 ? "warning" : "neutral"}
                trend="neutral"
            />

            <KPICard
                title={`Saisies (${stats.period_days}j)`}
                value={stats.total_entries.toLocaleString()}
                unit=""
                icon={<Database className="h-4 w-4" />}
                status="neutral"
                trend="neutral"
            />
        </div>
    )
}
