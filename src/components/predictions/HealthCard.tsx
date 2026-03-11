import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Activity } from "lucide-react";

interface HealthCardProps {
    healthIndex: number;
}

export function HealthCard({ healthIndex }: HealthCardProps) {
    // Determine color based on health index thresholds
    let colorClass = "text-emerald-600";
    let bgClass = "bg-emerald-50 border-emerald-200";

    if (healthIndex < 50) {
        colorClass = "text-red-600";
        bgClass = "bg-red-50 border-red-200";
    } else if (healthIndex < 75) {
        colorClass = "text-amber-600";
        bgClass = "bg-amber-50 border-amber-200";
    }

    return (
        <Card className={`shadow-sm border-2 ${bgClass}`}>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-semibold text-slate-700">Health Index</CardTitle>
                <Activity className={`h-4 w-4 ${colorClass}`} />
            </CardHeader>
            <CardContent>
                <div className={`text-3xl font-black ${colorClass}`}>
                    {healthIndex.toFixed(1)}<span className="text-lg font-medium opacity-70"> / 100</span>
                </div>
            </CardContent>
        </Card>
    );
}
