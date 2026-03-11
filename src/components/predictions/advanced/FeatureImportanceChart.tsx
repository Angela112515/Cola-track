'use client';

import React from 'react';
import { FeatureContribution } from '@/services/mlService';
import { BarChart3 } from 'lucide-react';

interface FeatureImportanceChartProps {
    features: FeatureContribution[];
    explanationText: string;
    isLoading: boolean;
}

export default function FeatureImportanceChart({ features, explanationText, isLoading }: FeatureImportanceChartProps) {
    if (isLoading) {
        return <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center min-h-[300px]">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>;
    }

    if (!features || features.length === 0) return null;

    const maxImportance = Math.max(...features.map(f => f.importance_pct));

    return (
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                <BarChart3 className="w-5 h-5 mr-2 text-indigo-600" />
                Feature Importance (XGBoost)
            </h3>
            <p className="text-sm text-gray-500 mb-6">
                Contribution relative de chaque variable à la prédiction de panne.
            </p>

            <div className="space-y-3">
                {features.map((f, idx) => {
                    const barWidth = maxImportance > 0 ? (f.importance_pct / maxImportance) * 100 : 0;
                    const isTopThree = idx < 3;

                    return (
                        <div key={idx} className="group">
                            <div className="flex items-center justify-between mb-1">
                                <span className={`text-sm ${isTopThree ? 'font-semibold text-gray-900' : 'text-gray-600'}`}>
                                    {f.label}
                                </span>
                                <span className={`text-sm font-mono ${isTopThree ? 'font-bold text-indigo-700' : 'text-gray-500'}`}>
                                    {f.importance_pct}%
                                </span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                                <div
                                    className={`h-2.5 rounded-full transition-all duration-700 ${idx === 0 ? 'bg-indigo-600' :
                                            idx === 1 ? 'bg-indigo-500' :
                                                idx === 2 ? 'bg-indigo-400' :
                                                    'bg-gray-300'
                                        }`}
                                    style={{ width: `${barWidth}%` }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Contextual Explanation */}
            {explanationText && (
                <div className="mt-6 p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                    <p className="text-sm text-indigo-800 leading-relaxed">
                        <span className="font-semibold">Interprétation IA :</span> {explanationText}
                    </p>
                </div>
            )}
        </div>
    );
}
