'use client';

import React from 'react';
import { HistoricalRUL } from '@/services/mlService';
import { AlertCircle, CheckCircle } from 'lucide-react';

interface AnomaliesTableProps {
    history: HistoricalRUL[];
    isLoading: boolean;
}

export default function AnomaliesTable({ history, isLoading }: AnomaliesTableProps) {
    if (isLoading) return null;

    // Filter historical states where an alert was generated or failure probability was high
    const anomalies = history.filter(h => h.alert_level > 0 || h.failure_probability > 0.5);

    if (anomalies.length === 0) {
        return (
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 h-full flex flex-col items-center justify-center text-center">
                <CheckCircle className="w-10 h-10 text-green-500 mb-3" />
                <h3 className="text-lg font-medium text-gray-900">Aucune Anomalie Récente</h3>
                <p className="text-sm text-gray-500 mt-1">
                    L'intelligence artificielle n'a détecté aucun comportement hors norme sur les deux dernières heures.
                </p>
            </div>
        );
    }

    return (
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center flex-shrink-0">
                <AlertCircle className="w-5 h-5 mr-2 text-rose-500" />
                Anomalies Récentes (IA)
            </h3>

            <div className="overflow-auto max-h-[400px]">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50 sticky top-0">
                        <tr>
                            <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Heure
                            </th>
                            <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Sévérité
                            </th>
                            <th scope="col" className="px-3 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Prob. Panne
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                        {anomalies.map((anomaly, idx) => (
                            <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-600">
                                    {new Date(anomaly.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </td>
                                <td className="px-3 py-3 whitespace-nowrap">
                                    <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${anomaly.alert_level === 3 ? 'bg-red-100 text-red-700 ring-1 ring-inset ring-red-600/10' :
                                        anomaly.alert_level === 2 ? 'bg-orange-100 text-orange-700 ring-1 ring-inset ring-orange-600/10' :
                                            'bg-yellow-100 text-yellow-800 ring-1 ring-inset ring-yellow-600/20'
                                        }`}>
                                        {anomaly.alert_level === 3 ? 'Critique' : anomaly.alert_level === 2 ? 'Élevé' : 'Mineur'}
                                    </span>
                                </td>
                                <td className="px-3 py-3 whitespace-nowrap text-sm text-right font-medium text-gray-900 border-l border-gray-100">
                                    {(anomaly.failure_probability * 100).toFixed(1)}%
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
