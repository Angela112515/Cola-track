'use client';

import React from 'react';
import { Recommendation } from '@/services/mlService';
import { Shield, Clock, AlertTriangle, ChevronRight, Zap } from 'lucide-react';

interface RecommendationCardsProps {
    recommendation: Recommendation | null;
    isLoading: boolean;
}

export default function RecommendationCards({ recommendation, isLoading }: RecommendationCardsProps) {
    if (isLoading) {
        return <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center min-h-[300px]">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>;
    }

    if (!recommendation) {
        return (
            <div className="p-6 bg-green-50 rounded-xl border border-green-200">
                <div className="flex items-center gap-3">
                    <Shield className="w-8 h-8 text-green-600" />
                    <div>
                        <h3 className="text-lg font-semibold text-green-800">Aucune action requise</h3>
                        <p className="text-sm text-green-600">La machine fonctionne dans les paramètres optimaux.</p>
                    </div>
                </div>
            </div>
        );
    }

    const priorityConfig: Record<string, { color: string; bgColor: string; borderColor: string; icon: React.ReactNode }> = {
        LOW: {
            color: 'text-green-700',
            bgColor: 'bg-green-50',
            borderColor: 'border-green-300',
            icon: <Shield className="w-6 h-6 text-green-600" />
        },
        MEDIUM: {
            color: 'text-yellow-700',
            bgColor: 'bg-yellow-50',
            borderColor: 'border-yellow-300',
            icon: <Clock className="w-6 h-6 text-yellow-600" />
        },
        HIGH: {
            color: 'text-orange-700',
            bgColor: 'bg-orange-50',
            borderColor: 'border-orange-400',
            icon: <AlertTriangle className="w-6 h-6 text-orange-600" />
        },
        CRITICAL: {
            color: 'text-red-700',
            bgColor: 'bg-red-50',
            borderColor: 'border-red-500',
            icon: <Zap className="w-6 h-6 text-red-600" />
        }
    };

    const config = priorityConfig[recommendation.priority] || priorityConfig['MEDIUM'];

    return (
        <div className={`rounded-xl border-2 ${config.borderColor} ${config.bgColor} overflow-hidden`}>
            {/* Header */}
            <div className="p-5 flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">{config.icon}</div>
                <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-2">
                        <span className={`text-xs font-bold uppercase tracking-widest ${config.color} px-2 py-0.5 rounded-md border ${config.borderColor}`}>
                            {recommendation.priority}
                        </span>
                        <span className="text-xs text-gray-500 bg-white/60 px-2 py-0.5 rounded">
                            Type: {recommendation.action_type}
                        </span>
                    </div>
                    <p className={`text-base font-semibold ${config.color} leading-relaxed`}>
                        {recommendation.action}
                    </p>
                </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-black/5">
                {/* Deadline */}
                <div className="bg-white/60 p-4">
                    <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Délai</p>
                    <p className={`text-lg font-bold ${config.color}`}>
                        {recommendation.deadline_label}
                    </p>
                </div>

                {/* RUL */}
                <div className="bg-white/60 p-4">
                    <p className="text-xs font-semibold text-gray-500 uppercase mb-1">RUL Estimé</p>
                    <p className="text-lg font-bold text-gray-900">
                        {recommendation.estimated_rul_hours
                            ? `${recommendation.estimated_rul_hours}h`
                            : 'Stable'
                        }
                    </p>
                </div>

                {/* Confidence */}
                <div className="bg-white/60 p-4">
                    <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Confiance Diag.</p>
                    <p className="text-lg font-bold text-gray-900">
                        {recommendation.confidence !== null
                            ? `${recommendation.confidence}%`
                            : 'N/A'
                        }
                    </p>
                </div>
            </div>

            {/* Justification */}
            <div className="p-4 bg-white/40 border-t border-black/5">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Justification</p>
                <p className="text-sm text-gray-700 leading-relaxed">{recommendation.justification}</p>
            </div>

            {/* Impact */}
            <div className="p-4 bg-white/30 border-t border-black/5">
                <p className="text-xs font-semibold text-red-600 uppercase mb-2 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    Impact si aucune action
                </p>
                <p className="text-sm text-red-700 font-medium">{recommendation.impact_if_ignored}</p>
            </div>
        </div>
    );
}
