'use client';

import React from 'react';
import { Diagnosis } from '@/services/mlService';
import { Target, CheckCircle2, XCircle, ChevronDown, ChevronUp } from 'lucide-react';

interface DiagnosticCardsProps {
    diagnoses: Diagnosis[];
    isLoading: boolean;
}

export default function DiagnosticCards({ diagnoses, isLoading }: DiagnosticCardsProps) {
    const [expanded, setExpanded] = React.useState<number | null>(0);

    if (isLoading) {
        return <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center min-h-[300px]">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>;
    }

    if (!diagnoses || diagnoses.length === 0) {
        return (
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <Target className="w-5 h-5 mr-2 text-indigo-600" />
                    Root Cause Analysis
                </h3>
                <div className="flex flex-col items-center justify-center py-8 text-gray-500">
                    <CheckCircle2 className="w-10 h-10 text-green-400 mb-3" />
                    <p className="font-medium">Aucune cause de défaillance identifiée</p>
                    <p className="text-sm text-gray-400 mt-1">Les patterns de panne connus ne sont pas détectés actuellement.</p>
                </div>
            </div>
        );
    }

    const severityColor = (severity: string) => {
        switch (severity) {
            case 'critical': return 'border-red-500 bg-red-50';
            case 'high': return 'border-orange-500 bg-orange-50';
            default: return 'border-yellow-500 bg-yellow-50';
        }
    };

    const confidenceColor = (confidence: number) => {
        if (confidence >= 70) return 'text-red-600 bg-red-100';
        if (confidence >= 40) return 'text-orange-600 bg-orange-100';
        return 'text-yellow-700 bg-yellow-100';
    };

    return (
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                <Target className="w-5 h-5 mr-2 text-indigo-600" />
                Root Cause Analysis
                <span className="ml-auto text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {diagnoses.length} cause{diagnoses.length > 1 ? 's' : ''} possible{diagnoses.length > 1 ? 's' : ''}
                </span>
            </h3>

            <div className="space-y-4">
                {diagnoses.map((diag, idx) => (
                    <div key={idx} className={`border-l-4 rounded-lg overflow-hidden transition-all ${severityColor(diag.severity)}`}>
                        {/* Header */}
                        <button
                            onClick={() => setExpanded(expanded === idx ? null : idx)}
                            className="w-full flex items-center justify-between p-4 text-left hover:bg-black/5 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <span className={`text-2xl font-bold px-3 py-1 rounded-lg ${confidenceColor(diag.confidence)}`}>
                                    {diag.confidence}%
                                </span>
                                <div>
                                    <h4 className="font-semibold text-gray-900">{diag.diagnosis}</h4>
                                    <p className="text-sm text-gray-600">{diag.description}</p>
                                </div>
                            </div>
                            {expanded === idx ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                        </button>

                        {/* Expanded Details */}
                        {expanded === idx && (
                            <div className="px-4 pb-4 pt-0 border-t border-black/5">
                                {/* Evidence */}
                                <div className="mt-3">
                                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                                        Conditions vérifiées ({diag.matched_conditions}/{diag.total_conditions})
                                    </p>
                                    <div className="space-y-2">
                                        {diag.evidence.map((ev, eidx) => (
                                            <div key={eidx} className="flex items-center gap-2 text-sm bg-white/50 p-2 rounded">
                                                {ev.match ? (
                                                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                                                ) : (
                                                    <XCircle className="w-4 h-4 text-gray-300 flex-shrink-0" />
                                                )}
                                                <span className={ev.match ? 'text-gray-900 font-medium' : 'text-gray-400'}>
                                                    {ev.parameter}: attendu <code className="bg-gray-200/80 px-1 rounded text-xs">{ev.expected}</code>, observé <code className="bg-gray-200/80 px-1 rounded text-xs">{ev.actual}</code>
                                                </span>
                                                {ev.current_value !== null && (
                                                    <span className="ml-auto text-xs text-gray-500">({ev.current_value})</span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Action & Impact */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                                    <div className="bg-white/60 p-3 rounded border border-black/5">
                                        <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Action recommandée</p>
                                        <p className="text-sm text-gray-800 font-medium">{diag.recommended_action}</p>
                                    </div>
                                    <div className="bg-white/60 p-3 rounded border border-black/5">
                                        <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Impact si inaction</p>
                                        <p className="text-sm text-gray-800 font-medium">{diag.rul_impact}</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
