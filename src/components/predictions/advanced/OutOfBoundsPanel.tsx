'use client';

import React from 'react';
import { ComparisonMetric } from '@/services/mlService';
import { AlertCircle } from 'lucide-react';

interface OutOfBoundsPanelProps {
    metrics: ComparisonMetric[];
    isLoading: boolean;
}

export default function OutOfBoundsPanel({ metrics, isLoading }: OutOfBoundsPanelProps) {
    if (isLoading) return null;

    // Filter only metrics that are deviating significantly (> 15%)
    const outOfBounds = metrics?.filter(m => Math.abs(m.delta_pct) > 15) || [];

    if (outOfBounds.length === 0) {
        return (
            <div className="p-4 bg-green-50 rounded-xl border border-green-100 flex items-center">
                <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                        <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                </div>
                <div className="ml-3">
                    <h3 className="text-sm font-medium text-green-800">All Parameters in Range</h3>
                    <p className="text-xs text-green-600 mt-1">Machine constraints are respected.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="p-5 bg-red-50 rounded-xl border border-red-100 border-l-4 border-l-red-500">
            <h3 className="text-sm font-semibold text-red-800 flex items-center mb-3">
                <AlertCircle className="w-4 h-4 mr-2" />
                Parameters Out of Range
            </h3>

            <ul className="space-y-2">
                {outOfBounds.map((m, idx) => (
                    <li key={idx} className="flex justify-between items-center bg-white/60 p-2 rounded text-sm border border-red-50">
                        <span className="font-medium text-gray-800">{m.parameter}</span>
                        <div className="text-right">
                            <span className="text-red-600 font-bold">{m.current}</span>
                            <span className="text-gray-500 text-xs ml-1">(Normal: {m.normal})</span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
