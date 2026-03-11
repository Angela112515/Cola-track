'use client';

import React from 'react';
import { SituationReport } from '@/services/mlService';
import { Activity } from 'lucide-react';

interface DegradationVelocityBadgeProps {
    situation: SituationReport | null;
}

export default function DegradationVelocityBadge({ situation }: DegradationVelocityBadgeProps) {
    if (!situation) return null;

    const velocityConfig: Record<string, { color: string; bg: string; label: string; icon: string }> = {
        improving: { color: 'text-green-700', bg: 'bg-green-100 border-green-200', label: 'En amélioration', icon: '📈' },
        stable: { color: 'text-blue-700', bg: 'bg-blue-100 border-blue-200', label: 'Stable', icon: '➡️' },
        slow_degradation: { color: 'text-yellow-700', bg: 'bg-yellow-100 border-yellow-200', label: 'Dégradation lente', icon: '📉' },
        degrading: { color: 'text-orange-700', bg: 'bg-orange-100 border-orange-200', label: 'Dégradation active', icon: '⚠️' },
        rapid_degradation: { color: 'text-red-700', bg: 'bg-red-100 border-red-200', label: 'Dégradation rapide', icon: '🔴' }
    };

    const statusConfig: Record<string, { color: string; bg: string }> = {
        NOMINAL: { color: 'text-green-800', bg: 'bg-green-100' },
        CAUTION: { color: 'text-yellow-800', bg: 'bg-yellow-100' },
        WARNING: { color: 'text-orange-800', bg: 'bg-orange-100' },
        CRITICAL: { color: 'text-red-800', bg: 'bg-red-100' }
    };

    const vConfig = velocityConfig[situation.velocity_label] || velocityConfig['stable'];
    const sConfig = statusConfig[situation.status] || statusConfig['NOMINAL'];

    return (
        <div className={`p-4 rounded-xl border ${vConfig.bg} flex items-center justify-between`}>
            <div className="flex items-center gap-3">
                <span className="text-2xl">{vConfig.icon}</span>
                <div>
                    <p className={`text-sm font-semibold ${vConfig.color}`}>{vConfig.label}</p>
                    <p className="text-xs text-gray-600">
                        Vélocité: {situation.degradation_velocity > 0 ? '+' : ''}{situation.degradation_velocity} pts/intervalle
                    </p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-lg text-xs font-bold ${sConfig.color} ${sConfig.bg}`}>
                    {situation.status}
                </span>
                {situation.estimated_rul_hours !== null && (
                    <div className="text-right">
                        <p className="text-xs text-gray-500">RUL estimé</p>
                        <p className="text-sm font-bold text-gray-900">{situation.estimated_rul_hours}h</p>
                    </div>
                )}
            </div>
        </div>
    );
}
