"use client"

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area,
    BarChart,
    Bar,
    Legend
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"

interface TimeSeriesChartProps {
    data: any[]
    title: string
    description?: string
    metricKey: string
    color?: string
    unit?: string
}

export function TimeSeriesChart({
    data,
    title,
    description,
    metricKey,
    color = "#10b981", // emerald-500
    unit = ""
}: TimeSeriesChartProps) {
    return (
        <Card className="col-span-1 h-[400px]">
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                {description && <CardDescription>{description}</CardDescription>}
            </CardHeader>
            <CardContent className="h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id={`color-${metricKey}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                                <stop offset="95%" stopColor={color} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                        <XAxis
                            dataKey="date"
                            stroke="#6b7280"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => {
                                // Format date based on length (simple heuristic)
                                if (value.length > 10) return new Date(value).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                                return new Date(value).toLocaleDateString([], { day: '2-digit', month: '2-digit' })
                            }}
                        />
                        <YAxis
                            stroke="#6b7280"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `${value}${unit}`}
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            labelStyle={{ color: '#374151', marginBottom: '0.25rem' }}
                            formatter={(value: any) => [`${Number(value).toFixed(2)}${unit}`, title]}
                        />
                        <Area
                            type="monotone"
                            dataKey="value" // The API returns 'value'
                            stroke={color}
                            strokeWidth={2}
                            fillOpacity={1}
                            fill={`url(#color-${metricKey})`}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    )
}

interface CorrelationChartProps {
    data: { temperature_vs_efficiency: number; vibration_vs_efficiency: number; interpretation: string } | null
}

export function CorrelationChart({ data }: CorrelationChartProps) {
    if (!data) return null;

    const chartData = [
        { name: "Température", correlation: data.temperature_vs_efficiency, fill: Math.abs(data.temperature_vs_efficiency) > 0.5 ? "#ef4444" : "#f59e0b" },
        { name: "Vibrations", correlation: data.vibration_vs_efficiency, fill: Math.abs(data.vibration_vs_efficiency) > 0.5 ? "#ef4444" : "#10b981" },
    ]

    return (
        <Card className="col-span-1">
            <CardHeader>
                <CardTitle>Analyse de Corrélation</CardTitle>
                <CardDescription>Facteurs impactant le rendement (1.0 = Fort impact)</CardDescription>
            </CardHeader>
            <CardContent className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                        <XAxis type="number" domain={[-1, 1]} />
                        <YAxis dataKey="name" type="category" width={100} />
                        <Tooltip cursor={{ fill: 'transparent' }} />
                        <Bar dataKey="correlation" radius={[0, 4, 4, 0]} barSize={30} />
                    </BarChart>
                </ResponsiveContainer>
                <div className="mt-4 text-xs text-gray-500 italic text-center">
                    {data.interpretation}
                </div>
            </CardContent>
        </Card>
    )
}
