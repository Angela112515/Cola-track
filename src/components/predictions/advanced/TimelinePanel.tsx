'use client';

import React from 'react';
import { TimelineEvent } from '@/services/mlService';
import { AlertTriangle, Clock, Info, CheckCircle, Wrench } from 'lucide-react';

interface TimelinePanelProps {
    events: TimelineEvent[];
    isLoading: boolean;
}

export default function TimelinePanel({ events, isLoading }: TimelinePanelProps) {
    if (isLoading) {
        return <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center min-h-[400px]">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>;
    }

    if (!events || events.length === 0) {
        return (
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Historical Event Timeline</h3>
                <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                    <Clock className="w-12 h-12 mb-4 text-gray-300" />
                    <p>No recent events or alerts found.</p>
                </div>
            </div>
        );
    }

    const getIconInfo = (type: string, severity: string) => {
        if (type === 'Predictive Alert') {
            if (severity === 'Halt') return { icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50' };
            if (severity === 'Critical') return { icon: AlertTriangle, color: 'text-orange-600', bg: 'bg-orange-50' };
            return { icon: Info, color: 'text-yellow-600', bg: 'bg-yellow-50' };
        }

        // Incident Logic
        if (severity === 'Critique' || severity === 'Élevé') return { icon: Wrench, color: 'text-red-700', bg: 'bg-red-100' };
        if (severity === 'Moyen' || severity === 'Faible') return { icon: Wrench, color: 'text-amber-600', bg: 'bg-amber-100' };

        return { icon: CheckCircle, color: 'text-blue-600', bg: 'bg-blue-50' };
    };

    return (
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center flex-shrink-0">
                <Clock className="w-5 h-5 mr-2 text-indigo-600" />
                Event Timeline
            </h3>

            <div className="relative border-l border-gray-200 ml-3 overflow-y-auto max-h-[500px] pr-2">
                {events.map((event, idx) => {
                    const { icon: Icon, color, bg } = getIconInfo(event.type, event.severity);

                    return (
                        <div key={idx} className="mb-8 ml-6 group">
                            <span className={`absolute flex items-center justify-center w-8 h-8 rounded-full -left-4 ring-4 ring-white ${bg} ${color}`}>
                                <Icon className="w-4 h-4" />
                            </span>

                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1">
                                <h4 className="text-sm font-semibold text-gray-900">{event.title}</h4>
                                <time className="text-xs font-medium text-gray-500 bg-gray-50 px-2 py-1 rounded">
                                    {new Date(event.timestamp).toLocaleString()}
                                </time>
                            </div>

                            <p className="text-sm text-gray-600 mt-1">{event.description}</p>

                            <div className="mt-2 flex items-center gap-2">
                                <span className="inline-flex items-center rounded-md bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600">
                                    {event.type}
                                </span>
                                <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${event.severity === 'Halt' || event.severity === 'Critique' ? 'bg-red-100 text-red-700' :
                                    event.severity === 'Critical' || event.severity === 'Élevé' ? 'bg-orange-100 text-orange-700' :
                                        'bg-yellow-100 text-yellow-800'
                                    }`}>
                                    Severity: {event.severity}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
