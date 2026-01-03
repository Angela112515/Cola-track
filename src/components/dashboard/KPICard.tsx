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

    // Determine status color
    const statusColors = {
        success: "border-green-200 bg-green-50/50",
        warning: "border-orange-200 bg-orange-50/50",
        danger: "border-red-200 bg-red-50/50",
        neutral: "border-gray-200"
    }

    const borderClass = status ? statusColors[status] : "border-gray-200"

    return (
        <Card className={cn("transition-all hover:shadow-md", borderClass)}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                    {title}
                </CardTitle>
                {Icon ? (
                    <Icon className={cn("h-4 w-4", color)} />
                ) : icon ? (
                    <div className="text-gray-500">{icon}</div>
                ) : null}
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold text-gray-900">
                    {value}{unit && <span className="text-lg text-gray-500 ml-1">{unit}</span>}
                </div>

                {/* Trend indicators */}
                {(trend || change !== undefined) && (
                    <div className="flex items-center gap-2 mt-2">
                        {trend === "up" && <TrendingUp className="h-4 w-4 text-green-600" />}
                        {trend === "down" && <TrendingDown className="h-4 w-4 text-red-600" />}
                        {(trend === "stable" || trend === "neutral") && <Minus className="h-4 w-4 text-gray-600" />}

                        {change !== undefined && (
                            <span className={cn(
                                "text-sm font-medium",
                                change > 0 ? "text-green-600" : change < 0 ? "text-red-600" : "text-gray-600"
                            )}>
                                {change > 0 ? "+" : ""}{change}%
                            </span>
                        )}

                        {/* Legacy trend display */}
                        {typeof trend === 'string' && !["up", "down", "stable", "neutral"].includes(trend) && (
                            <span className={cn(
                                "text-sm font-medium",
                                trendUp === true ? "text-green-600" : trendUp === false ? "text-red-600" : "text-gray-600"
                            )}>
                                {trend}
                            </span>
                        )}
                    </div>
                )}

                {/* Additional info */}
                {(target !== undefined || previous !== undefined) && (
                    <div className="text-xs text-gray-500 mt-2 space-y-0.5">
                        {target !== undefined && (
                            <div>Objectif: {target}{unit}</div>
                        )}
                        {previous !== undefined && (
                            <div>Période précédente: {previous}{unit}</div>
                        )}
                    </div>
                )}

                {description && (
                    <p className="text-xs text-gray-500 mt-2">{description}</p>
                )}
            </CardContent>
        </Card>
    )
}
