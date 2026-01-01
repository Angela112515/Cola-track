import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface KPICardProps {
    title: string
    value: string
    icon: LucideIcon
    description?: string
    trend?: string
    trendUp?: boolean
    color?: string
}

export function KPICard({
    title,
    value,
    icon: Icon,
    description,
    trend,
    trendUp,
    color = "text-gray-500"
}: KPICardProps) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-500">
                    {title}
                </CardTitle>
                <Icon className={cn("h-4 w-4", color)} />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                {(trend || description) && (
                    <p className="text-xs text-gray-500 mt-1">
                        {trend && (
                            <span className={cn(
                                "font-medium mr-1",
                                trendUp === true ? "text-green-500" : trendUp === false ? "text-red-500" : "text-gray-500"
                            )}>
                                {trend}
                            </span>
                        )}
                        {description}
                    </p>
                )}
            </CardContent>
        </Card>
    )
}
