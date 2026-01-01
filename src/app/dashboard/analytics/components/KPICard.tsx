"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { ArrowDown, ArrowUp, Minus } from "lucide-react"

interface KPICardProps {
    title: string
    value: string | number
    unit?: string
    change?: number
    trend?: "up" | "down" | "neutral"
    subtext?: string
    icon?: React.ReactNode
    status?: "success" | "warning" | "danger" | "neutral"
}

export function KPICard({
    title,
    value,
    unit,
    change,
    trend,
    subtext,
    icon,
    status = "neutral"
}: KPICardProps) {

    const getStatusColor = () => {
        switch (status) {
            case "success": return "text-emerald-600"
            case "warning": return "text-amber-600"
            case "danger": return "text-rose-600"
            default: return "text-gray-500"
        }
    }

    const getTrendIcon = () => {
        if (!trend) return null
        if (trend === "up") return <ArrowUp className="h-4 w-4 text-emerald-600" />
        if (trend === "down") return <ArrowDown className="h-4 w-4 text-rose-600" />
        return <Minus className="h-4 w-4 text-gray-400" />
    }

    return (
        <Card className="hover:shadow-lg transition-shadow duration-300 bg-white border-gray-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-500">
                    {title}
                </CardTitle>
                {icon && <div className="text-muted-foreground">{icon}</div>}
            </CardHeader>
            <CardContent>
                <div className="flex flex-col gap-1">
                    <div className="text-2xl font-bold flex items-baseline gap-1 text-gray-900">
                        {value}
                        {unit && <span className="text-sm font-normal text-gray-500">{unit}</span>}
                    </div>
                    {(change !== undefined || subtext) && (
                        <div className="flex items-center gap-2 text-xs">
                            {change !== undefined && (
                                <div className={`flex items-center gap-0.5 ${trend === 'up' ? 'text-emerald-600' : trend === 'down' ? 'text-rose-600' : 'text-gray-500'}`}>
                                    {getTrendIcon()}
                                    <span>{Math.abs(change)}%</span>
                                </div>
                            )}
                            {subtext && (
                                <span className="text-gray-500">{subtext}</span>
                            )}
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
