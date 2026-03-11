'use client';

import React from 'react';
import { RULEstimate } from '@/services/mlService';
import { Timer, TrendingDown, Gauge } from 'lucide-react';

interface RULEstimationPanelProps {
    rul: RULEstimate | null;
    isLoading: boolean;
}

export default function RULEstimationPanel({ rul, isLoading }: RULEstimationPanelProps) {
    if (isLoading || !rul) return null;

    const riskConfig: Record<string, { color: string; bg: string; label: string }> = {
        stable: { color: 'text-green-700', bg: 'bg-green-100', label: 'Stable' },
        low: { color: 'text-blue-700', bg: 'bg-blue-100', label: 'Risque Faible' },
        moderate: { color: 'text-yellow-700', bg: 'bg-yellow-100', label: 'Risque Modéré' },
        high: { color: 'text-orange-700', bg: 'bg-orange-100', label: 'Risque Élevé' },
        imminent: { color: 'text-red-700', bg: 'bg-red-100', label: 'Imminent' }
    };

    const config = riskConfig[rul.risk_level] || riskConfig['stable'];

    const velocityIcons: Record<string, string> = {
        improving: '📈',
        stable: '➡️',
        slow_degradation: '📉',
        degrading: '⚠️',
        rapid_degradation: '🔴'
    };

    return (
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Timer className="w-5 h-5 mr-2 text-indigo-600" />
                Remaining Useful Life (RUL)
            </h3>

            {/* Risk Level Badge */}
            <div className="flex items-center gap-3 mb-6">
                <span className={`px-3 py-1.5 rounded-lg text-sm font-bold ${config.color} ${config.bg}`}>
                    {config.label}
                </span>
                <span className="text-sm text-gray-500">
                    {velocityIcons[rul.velocity_label] || '➡️'} Vitesse: {rul.velocity_label.replace('_', ' ')}
                </span>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-4">
                {/* Health */}
                <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                        <Gauge className="w-4 h-4 text-gray-400" />
                        <p className="text-xs font-semibold text-gray-500 uppercase">Health Actuel</p>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{rul.current_health}</p>
                </div>

                {/* Velocity */}
                <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                        <TrendingDown className="w-4 h-4 text-gray-400" />
                        <p className="text-xs font-semibold text-gray-500 uppercase">Dégradation/h</p>
                    </div>
                    <p className={`text-2xl font-bold ${rul.degradation_velocity_per_hour < 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {rul.degradation_velocity_per_hour > 0 ? '+' : ''}{rul.degradation_velocity_per_hour} pts
                    </p>
                </div>

                {/* Time to Warning */}
                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-100">
                    <p className="text-xs font-semibold text-yellow-600 uppercase mb-1">Seuil Warning (70)</p>
                    <p className="text-xl font-bold text-yellow-700">
                        {rul.hours_to_warning !== null ? `${rul.hours_to_warning}h` : '∞'}
                    </p>
                </div>

                {/* Time to Critical */}
                <div className="p-4 bg-red-50 rounded-lg border border-red-100">
                    <p className="text-xs font-semibold text-red-600 uppercase mb-1">Seuil Critique (50)</p>
                    <p className="text-xl font-bold text-red-700">
                        {rul.hours_to_critical !== null ? `${rul.hours_to_critical}h` : '∞'}
                    </p>
                </div>
            </div>
        </div>
    );
}
