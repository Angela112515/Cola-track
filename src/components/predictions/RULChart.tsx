import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { ActivitySquare } from "lucide-react";
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine
} from 'recharts';

interface HistoricalRUL {
    timestamp: string;
    health_index: number;
    failure_probability: number;
    alert_level: number;
    timeShort?: string;
}

interface RULChartProps {
    history: HistoricalRUL[];
}

export function RULChart({ history }: RULChartProps) {
    if (!history || history.length === 0) {
        return (
            <Card className="shadow-sm border-slate-200">
                <CardHeader className="pb-2">
                    <CardTitle className="text-base font-semibold text-slate-800">Health Degradation Chart</CardTitle>
                </CardHeader>
                <CardContent className="h-64 flex items-center justify-center text-slate-400">
                    No historical data available.
                </CardContent>
            </Card>
        );
    }

    // Ensure data has the shortened time for X axis
    const chartData = history.map(h => ({
        ...h,
        timeShort: h.timeShort || new Date(h.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }));

    return (
        <Card className="shadow-sm border-slate-200">
            <CardHeader className="bg-slate-50 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                    <ActivitySquare className="h-5 w-5 text-slate-600" />
                    <CardTitle className="text-base font-semibold text-slate-800">Health Degradation Chart</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="pt-4">
                <div className="h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E3E9EF" />
                            <XAxis dataKey="timeShort" tick={{ fontSize: 12, fill: '#64748B' }} tickMargin={10} />
                            <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#64748B' }} />
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: '1px solid #E2E8F0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                                labelStyle={{ fontWeight: 'bold', color: '#0F2A44', marginBottom: '4px' }}
                            />
                            <ReferenceLine y={75} stroke="#F5B041" strokeDasharray="3 3" label={{ position: "insideTopLeft", value: "Warning", fill: "#F5B041", fontSize: 10 }} />
                            <ReferenceLine y={50} stroke="#E74C3C" strokeDasharray="3 3" label={{ position: "insideTopLeft", value: "Critical", fill: "#E74C3C", fontSize: 10 }} />
                            <Line
                                type="monotone"
                                dataKey="health_index"
                                stroke="#3B82F6"
                                strokeWidth={3}
                                dot={{ r: 3, fill: '#3B82F6' }}
                                activeDot={{ r: 6 }}
                                name="Health Index"
                                animationDuration={1000}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
