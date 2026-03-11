import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { AlertTriangle } from "lucide-react";

interface QualityRiskCardProps {
    risk: number | null;
}

export function QualityRiskCard({ risk }: QualityRiskCardProps) {
    if (risk === null) {
        return (
            <Card className="shadow-sm border-2 bg-slate-50 border-slate-200">
                <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardTitle className="text-sm font-semibold text-slate-700">Quality Risk</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-lg font-medium text-slate-500">N/A</div>
                </CardContent>
            </Card>
        );
    }

    const percent = risk * 100;

    let colorClass = "text-emerald-600";
    let bgClass = "bg-emerald-50 border-emerald-200";

    if (percent > 50) {
        colorClass = "text-red-600";
        bgClass = "bg-red-50 border-red-200";
    } else if (percent > 20) {
        colorClass = "text-amber-600";
        bgClass = "bg-amber-50 border-amber-200";
    }

    return (
        <Card className={`shadow-sm border-2 ${bgClass}`}>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-semibold text-slate-700">Quality Risk</CardTitle>
                <AlertTriangle className={`h-4 w-4 ${colorClass}`} />
            </CardHeader>
            <CardContent>
                <div className={`text-3xl font-black ${colorClass}`}>
                    {percent.toFixed(1)}%
                </div>
            </CardContent>
        </Card>
    );
}
