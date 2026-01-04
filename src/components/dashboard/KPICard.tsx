import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { LucideIcon, TrendingUp, TrendingDown, Minus } from "lucide-react"
import { cn } from "@/lib/utils"
import { ReactNode } from "react"

interface KPICardProps {
    title: string
    value: string | number
    unit?: string
    icon?: LucideIcon | ReactNode
    description?: string
    trend?: string | "up" | "down" | "stable" | "neutral"
    trendUp?: boolean
    color?: string
    // Analytics dashboard props
    previous?: number
    target?: number
    change?: number
    status?: "success" | "warning" | "danger" | "neutral"
}

export function KPICard({
    title,
    value,
    unit,
    icon,
    description,
    trend,
    trendUp,
    color = "text-gray-500",
    previous,
    target,
    change,
    status
}: KPICardProps) {
    // Determine if icon is a LucideIcon component or ReactNode
    const Icon = typeof icon === 'function' ? icon : null

    // Icon background gradients based on status
    const iconBgGradients = {
        success: "bg-gradient-to-br from-emerald-100 to-emerald-200",
        warning: "bg-gradient-to-br from-amber-100 to-amber-200",
        danger: "bg-gradient-to-br from-rose-100 to-rose-200",
        neutral: "bg-gradient-to-br from-gray-100 to-gray-200"
    }

    // Icon colors based on status
    const iconColors = {
        success: "text-emerald-600",
        warning: "text-amber-600",
        danger: "text-rose-600",
        neutral: "text-gray-600"
    }

    // Badge colors for trends
    const trendBadgeColors = {
        positive: "bg-emerald-100 text-emerald-700 border-emerald-200",
        negative: "bg-rose-100 text-rose-700 border-rose-200",
        neutral: "bg-gray-100 text-gray-700 border-gray-200"
    }

    const getTrendColor = () => {
        if (change !== undefined) {
            return change > 0 ? "positive" : change < 0 ? "negative" : "neutral"
        }
        if (trend === "up") return "positive"
        if (trend === "down") return "negative"
        return "neutral"
    }

    const statusBg = status ? iconBgGradients[status] : iconBgGradients.neutral
    const statusIconColor = status ? iconColors[status] : iconColors.neutral

    return (
        <Card className={cn(
            "group relative overflow-hidden border border-gray-200 bg-white",
            "transition-all duration-300 ease-in-out",
            "hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1",
            "animate-in fade-in-0 slide-in-from-bottom-4 duration-500"
        )}>
            {/* Subtle background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gray-50 to-transparent rounded-full blur-2xl opacity-50 -mr-16 -mt-16" />

            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 relative">
                <CardTitle className="text-sm font-semibold text-gray-700">
                    {title}
                </CardTitle>
                {Icon ? (
                    <div className={cn(
                        "p-2.5 rounded-xl transition-all duration-300",
                        "group-hover:scale-110 group-hover:rotate-3",
                        statusBg
                    )}>
                        <Icon className={cn("h-5 w-5", statusIconColor)} />
                    </div>
                ) : icon ? (
                    <div className={cn(
                        "p-2.5 rounded-xl transition-all duration-300",
                        "group-hover:scale-110 group-hover:rotate-3",
                        statusBg
                    )}>
                        <div className={statusIconColor}>{icon}</div>
                    </div>
                ) : null}
            </CardHeader>

            <CardContent className="relative">
                {/* Main value with improved typography */}
                <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-3xl font-bold text-gray-900 tracking-tight">
                        {value}
                    </span>
                    {unit && (
                        <span className="text-base font-medium text-gray-500">
                            {unit}
                        </span>
                    )}
                </div>

                {/* Trend indicators with badges */}
                {(trend || change !== undefined) && (
                    <div className="flex items-center gap-2 mb-3">
                        <div className={cn(
                            "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border",
                            "transition-all duration-200",
                            trendBadgeColors[getTrendColor()]
                        )}>
                            {trend === "up" && <TrendingUp className="h-3.5 w-3.5" />}
                            {trend === "down" && <TrendingDown className="h-3.5 w-3.5" />}
                            {(trend === "stable" || trend === "neutral") && <Minus className="h-3.5 w-3.5" />}

                            {change !== undefined && (
                                <span>
                                    {change > 0 ? "+" : ""}{change}%
                                </span>
                            )}

                            {/* Legacy trend display */}
                            {typeof trend === 'string' && !["up", "down", "stable", "neutral"].includes(trend) && (
                                <span>{trend}</span>
                            )}
                        </div>
                    </div>
                )}

                {/* Additional info with better spacing */}
                {(target !== undefined || previous !== undefined) && (
                    <div className="space-y-1.5 pt-3 border-t border-gray-100">
                        {target !== undefined && (
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-gray-500 font-medium">Objectif</span>
                                <span className="text-gray-700 font-semibold">{target}{unit}</span>
                            </div>
                        )}
                        {previous !== undefined && (
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-gray-500 font-medium">Précédent</span>
                                <span className="text-gray-700 font-semibold">{previous}{unit}</span>
                            </div>
                        )}
                    </div>
                )}

                {description && (
                    <p className="text-xs text-gray-600 mt-3 leading-relaxed">{description}</p>
                )}
            </CardContent>
        </Card>
    )
}
