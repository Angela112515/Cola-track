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

    // Status-based color schemes for the accent bar and gradients
    const statusColors = {
        success: {
            accent: "border-l-emerald-500",
            gradient: "from-emerald-50/50 via-white to-white",
            glow: "hover:shadow-emerald-100/50",
            shimmer: "from-transparent via-emerald-100/30 to-transparent",
            dot: "bg-emerald-500"
        },
        warning: {
            accent: "border-l-amber-500",
            gradient: "from-amber-50/50 via-white to-white",
            glow: "hover:shadow-amber-100/50",
            shimmer: "from-transparent via-amber-100/30 to-transparent",
            dot: "bg-amber-500"
        },
        danger: {
            accent: "border-l-rose-500",
            gradient: "from-rose-50/50 via-white to-white",
            glow: "hover:shadow-rose-100/50",
            shimmer: "from-transparent via-rose-100/30 to-transparent",
            dot: "bg-rose-500"
        },
        neutral: {
            accent: "border-l-slate-400",
            gradient: "from-slate-50/50 via-white to-white",
            glow: "hover:shadow-slate-100/50",
            shimmer: "from-transparent via-slate-100/30 to-transparent",
            dot: "bg-slate-400"
        }
    }

    const currentStatus = status || "neutral"
    const colorScheme = statusColors[currentStatus]

    return (
        <Card className={cn(
            "group relative overflow-hidden",
            "bg-white backdrop-blur-sm",
            "border border-gray-200/60",
            "transition-all duration-500 ease-out",
            "hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02]",
            colorScheme.glow,
            "animate-in fade-in-0 slide-in-from-bottom-6 duration-700"
        )}>
            {/* Gradient background overlay */}
            <div className={cn(
                "absolute inset-0 bg-gradient-to-br opacity-60",
                colorScheme.gradient
            )} />

            {/* Animated shimmer effect on hover */}
            <div className={cn(
                "absolute inset-0 -translate-x-full group-hover:translate-x-full",
                "transition-transform duration-1000 ease-in-out",
                "bg-gradient-to-r",
                colorScheme.shimmer
            )} />

            {/* Subtle geometric decoration */}
            <div className="absolute top-0 right-0 w-24 h-24 opacity-5">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-transparent rounded-full blur-xl transform rotate-45" />
            </div>

            <CardHeader className="relative pb-2">
                <CardTitle className="text-sm font-bold text-gray-800 uppercase tracking-wider flex items-center gap-2">
                    <span className={cn(
                        "w-1.5 h-1.5 rounded-full",
                        colorScheme.dot,
                        (status === "success" || status === "warning" || status === "danger") && "animate-pulse"
                    )} />
                    {title}
                </CardTitle>
            </CardHeader>

            <CardContent className="relative">
                {/* Main value with enhanced typography */}
                <div className="flex items-baseline gap-2 mb-4">
                    <span className={cn(
                        "text-4xl font-black tracking-tighter",
                        "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent",
                        "group-hover:from-gray-800 group-hover:via-gray-700 group-hover:to-gray-500",
                        "transition-all duration-300"
                    )}>
                        {value}
                    </span>
                    {unit && (
                        <span className="text-lg font-semibold text-gray-500">
                            {unit}
                        </span>
                    )}
                </div>

                {/* Trend indicators with glassmorphism badges */}
                {(trend || change !== undefined) && (
                    <div className="flex items-center gap-2 mb-4">
                        <div className={cn(
                            "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold",
                            "backdrop-blur-sm border shadow-sm",
                            "transition-all duration-300 hover:scale-105",
                            trendBadgeColors[getTrendColor()]
                        )}>
                            {trend === "up" && <TrendingUp className="h-4 w-4" />}
                            {trend === "down" && <TrendingDown className="h-4 w-4" />}
                            {(trend === "stable" || trend === "neutral") && <Minus className="h-4 w-4" />}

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

                {/* Additional info with modern design */}
                {(target !== undefined || previous !== undefined) && (
                    <div className="space-y-2 pt-4 border-t border-gray-200/60">
                        {target !== undefined && (
                            <div className="flex items-center justify-between text-xs group/item">
                                <span className="text-gray-600 font-semibold flex items-center gap-1.5">
                                    <div className="w-1 h-1 rounded-full bg-blue-500" />
                                    Objectif
                                </span>
                                <span className="text-gray-900 font-bold">{target}{unit}</span>
                            </div>
                        )}
                        {previous !== undefined && (
                            <div className="flex items-center justify-between text-xs group/item">
                                <span className="text-gray-600 font-semibold flex items-center gap-1.5">
                                    <div className="w-1 h-1 rounded-full bg-purple-500" />
                                    Précédent
                                </span>
                                <span className="text-gray-900 font-bold">{previous}{unit}</span>
                            </div>
                        )}
                    </div>
                )}

                {description && (
                    <p className="text-xs text-gray-600 mt-4 leading-relaxed font-medium">{description}</p>
                )}
            </CardContent>
        </Card>
    )
}
