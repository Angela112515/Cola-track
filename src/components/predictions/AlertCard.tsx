import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { ShieldAlert, ShieldCheck, Shield } from "lucide-react";

interface AlertCardProps {
    level: number;
}

export function AlertCard({ level }: AlertCardProps) {
    let config = {
        bg: "bg-emerald-500",
        text: "text-white",
        label: "LOW (Normal)",
        icon: <ShieldCheck className="h-10 w-10 text-white" />
    };

    if (level === 1) {
        config = {
            bg: "bg-amber-400",
            text: "text-amber-900",
            label: "MEDIUM (Warning)",
            icon: <Shield className="h-10 w-10 text-amber-900" />
        };
    } else if (level === 2) {
        config = {
            bg: "bg-orange-500",
            text: "text-white",
            label: "HIGH (Action Required)",
            icon: <ShieldAlert className="h-10 w-10 text-white" />
        };
    } else if (level === 3) {
        config = {
            bg: "bg-red-600 animate-pulse",
            text: "text-white",
            label: "CRITICAL (Imminent Failure)",
            icon: <ShieldAlert className="h-10 w-10 text-white" />
        };
    }

    return (
        <Card className={`shadow-lg border-0 overflow-hidden ${config.bg}`}>
            <CardContent className="p-6 flex items-center justify-between">
                <div>
                    <p className={`text-sm font-semibold uppercase tracking-wider opacity-80 ${config.text}`}>
                        Machine Alert Level
                    </p>
                    <p className={`text-3xl font-black mt-1 ${config.text}`}>
                        {config.label}
                    </p>
                </div>
                <div>{config.icon}</div>
            </CardContent>
        </Card>
    );
}
