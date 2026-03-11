'use client';

import React from 'react';
import { ComparisonMetric } from '@/services/mlService';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface NormalComparisonTableProps {
    metrics: ComparisonMetric[];
    isLoading: boolean;
}

export default function NormalComparisonTable({ metrics, isLoading }: NormalComparisonTableProps) {
    if (isLoading) {
        return <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 min-h-[300px] flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>;
    }

    if (!metrics || metrics.length === 0) {
        return null;
    }

    return (
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Baseline Comparison</h3>
                <span className="text-xs font-medium bg-blue-50 text-blue-700 px-2 py-1 rounded border border-blue-100">
                    Live Delta
                </span>
            </div>

            <p className="text-sm text-gray-500 mb-6">
                Comparing current real-time telemetry against theoretical normal operating parameters mapping to 100% Health.
            </p>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                        <tr>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Parameter
                            </th>
                            <th scope="col" className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Normal
                            </th>
                            <th scope="col" className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Current
                            </th>
                            <th scope="col" className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Delta
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                        {metrics.map((m, idx) => {
                            const isHigh = m.delta_pct > 10;
                            const isLow = m.delta_pct < -10;
                            const isCritical = m.delta_pct > 25 || m.delta_pct < -25;

                            return (
                                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                                        {m.parameter}
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap text-sm text-right text-gray-500 border-l border-gray-100">
                                        {m.normal}
                                    </td>
                                    <td className={`px-4 py-3 whitespace-nowrap text-sm text-right font-semibold border-l border-gray-100 ${isCritical ? 'text-red-600' : (isHigh || isLow) ? 'text-orange-500' : 'text-green-600'
                                        }`}>
                                        {m.current}
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap text-sm text-right border-l border-gray-100">
                                        <div className="flex items-center justify-end gap-1">
                                            {m.delta_pct > 0 ? (
                                                <TrendingUp className={`w-4 h-4 ${isCritical ? 'text-red-500' : isHigh ? 'text-orange-500' : 'text-gray-400'}`} />
                                            ) : m.delta_pct < 0 ? (
                                                <TrendingDown className={`w-4 h-4 ${isCritical ? 'text-red-500' : isLow ? 'text-orange-500' : 'text-gray-400'}`} />
                                            ) : (
                                                <Minus className="w-4 h-4 text-gray-300" />
                                            )}
                                            <span className={`font-medium ${isCritical ? 'text-red-600' : (isHigh || isLow) ? 'text-orange-600' : 'text-gray-600'
                                                }`}>
                                                {m.delta_pct > 0 ? '+' : ''}{m.delta_pct}%
                                            </span>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
