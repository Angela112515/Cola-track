import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { TrendingDown } from "lucide-react";

interface FailureProbabilityCardProps {
    probability: number;
}

export function FailureProbabilityCard({ probability }: FailureProbabilityCardProps) {
    const percent = probability * 100;

    // High prob -> Red, Medium -> Orange, Low -> Green
    let colorClass = "text-emerald-600";
    let bgClass = "bg-emerald-50 border-emerald-200";

    if (percent > 70) {
        colorClass = "text-red-600";
        bgClass = "bg-red-50 border-red-200";
    } else if (percent > 40) {
        colorClass = "text-amber-600";
        bgClass = "bg-amber-50 border-amber-200";
    }

    return (
        <Card className={`shadow-sm border-2 ${bgClass}`}>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-semibold text-slate-700">Failure Risk (24h)</CardTitle>
                <TrendingDown className={`h-4 w-4 ${colorClass}`} />
            </CardHeader>
            <CardContent>
                <div className={`text-3xl font-black ${colorClass}`}>
                    {percent.toFixed(1)}%
                </div>
            </CardContent>
        </Card>
    );
}
