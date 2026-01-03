/**
 * KPI Thresholds Configuration
 * 
 * Centralized business rules for KPI status determination.
 * Must be kept in sync with backend/analytics/business_rules.py
 */

export interface KPIThreshold {
    target: number
    warning: number
    critical: number
    unit: string
    higherIsBetter: boolean
}

export const KPI_THRESHOLDS: Record<string, KPIThreshold> = {
    rendement: {
        target: 90,
        warning: 85,
        critical: 80,
        unit: "%",
        higherIsBetter: true
    },
    taux_recuperation: {
        target: 75,
        warning: 70,
        critical: 65,
        unit: "%",
        higherIsBetter: true
    },
    temps_arret: {
        target: 5,
        warning: 10,
        critical: 15,
        unit: "h",
        higherIsBetter: false
    },
    production: {
        target: 10000,
        warning: 8000,
        critical: 6000,
        unit: "unités",
        higherIsBetter: true
    },
    conductivite: {
        target: 15,
        warning: 20,
        critical: 25,
        unit: "µS/cm",
        higherIsBetter: false
    }
}

export type KPIStatus = "success" | "warning" | "danger" | "neutral"
export type TrendDirection = "up" | "down" | "neutral"

export const STATUS_COLORS: Record<KPIStatus, string> = {
    success: "emerald",
    warning: "amber",
    danger: "rose",
    neutral: "gray"
}
