'use client';

import React from 'react';
import { SensorTrend } from '@/services/mlService';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Activity } from 'lucide-react';


interface SensorTrendsChartProps {
    data: SensorTrend[];
    machineId: string;
    isLoading: boolean;
}

export default function SensorTrendsChart({ data, machineId, isLoading }: SensorTrendsChartProps) {
    if (isLoading) {
        return <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center min-h-[350px]">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>;
    }

    if (!data || data.length === 0) {
        return null;
    }

    const isOsmoseur = machineId.includes('OSM');

    // Format data for Recharts (convert to local time string)
    const formattedData = data.map(item => ({
        ...item,
        time: new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }));

    return (
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                <Activity className="w-5 h-5 mr-2 text-primary-600" />
                Live Sensor Trends
            </h3>

            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={formattedData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                        <XAxis
                            dataKey="time"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#6B7280', fontSize: 12 }}
                            dy={10}
                        />
                        <YAxis
                            yAxisId="left"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#6B7280', fontSize: 12 }}
                        />
                        <YAxis
                            yAxisId="right"
                            orientation="right"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#6B7280', fontSize: 12 }}
                        />
                        <Tooltip
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Legend wrapperStyle={{ paddingTop: '20px' }} />

                        {isOsmoseur ? (
                            <>
                                <Line yAxisId="left" type="monotone" dataKey="debit" name="Débit (L/h)" stroke="#10b981" strokeWidth={2} dot={false} activeDot={{ r: 6 }} />
                                <Line yAxisId="right" type="monotone" dataKey="conductivite" name="Conductivité (µS/cm)" stroke="#f59e0b" strokeWidth={2} dot={false} />
                                <Line yAxisId="left" type="monotone" dataKey="tds" name="TDS (ppm)" stroke="#0284c7" strokeWidth={2} dot={false} />
                            </>
                        ) : (
                            <>
                                <Line yAxisId="left" type="monotone" dataKey="vibrations" name="Vibrations (mm/s)" stroke="#ef4444" strokeWidth={2} dot={false} activeDot={{ r: 6 }} />
                                <Line yAxisId="right" type="monotone" dataKey="volume" name="Volume (L)" stroke="#3b82f6" strokeWidth={2} dot={false} />
                                <Line yAxisId="left" type="monotone" dataKey="carbonation" name="Carbonatation (g/L)" stroke="#8b5cf6" strokeWidth={2} dot={false} />
                            </>
                        )}
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
