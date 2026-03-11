"use client";

import { useState, useEffect } from "react";
import {
    MLService, MLPrediction, HistoricalRUL,
    TimelineEvent, ComparisonMetric, SensorTrend,
    DiagnosisResponse, ForecastResponse,
    RecommendationResponse, ExplainabilityResponse
} from "@/services/mlService";
import { Droplets, Thermometer, Settings2, Cpu } from "lucide-react";

// Section 1 — Situation Awareness
import { HealthCard } from "@/components/predictions/HealthCard";
import { FailureProbabilityCard } from "@/components/predictions/FailureProbabilityCard";
import { QualityRiskCard } from "@/components/predictions/QualityRiskCard";
import { AlertCard } from "@/components/predictions/AlertCard";
import DegradationVelocityBadge from "@/components/predictions/advanced/DegradationVelocityBadge";

// Section 2 — Events & Anomalies
import AnomaliesTable from "@/components/predictions/advanced/AnomaliesTable";
import OutOfBoundsPanel from "@/components/predictions/advanced/OutOfBoundsPanel";
import TimelinePanel from "@/components/predictions/advanced/TimelinePanel";

// Section 3 — Root Cause Analysis
import DiagnosticCards from "@/components/predictions/advanced/DiagnosticCards";
import FeatureImportanceChart from "@/components/predictions/advanced/FeatureImportanceChart";
import NormalComparisonTable from "@/components/predictions/advanced/NormalComparisonTable";

// Section 4 — Machine Behaviour
import SensorTrendsChart from "@/components/predictions/advanced/SensorTrendsChart";
import { RULChart } from "@/components/predictions/RULChart";

// Section 5 — Prognostics
import RULEstimationPanel from "@/components/predictions/advanced/RULEstimationPanel";

// Section 6 — Decision Support
import RecommendationCards from "@/components/predictions/advanced/RecommendationCards";

export default function PredictionsPage() {
    const [selectedMachine, setSelectedMachine] = useState<"OSM-001" | "RMP-001">("OSM-001");
    const [prediction, setPrediction] = useState<MLPrediction | null>(null);
    const [history, setHistory] = useState<HistoricalRUL[]>([]);

    // Advanced Data States
    const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>([]);
    const [comparisonMetrics, setComparisonMetrics] = useState<ComparisonMetric[]>([]);
    const [sensorTrends, setSensorTrends] = useState<SensorTrend[]>([]);
    const [diagnosisData, setDiagnosisData] = useState<DiagnosisResponse | null>(null);
    const [forecastData, setForecastData] = useState<ForecastResponse | null>(null);
    const [recommendations, setRecommendations] = useState<RecommendationResponse | null>(null);
    const [explainability, setExplainability] = useState<ExplainabilityResponse | null>(null);

    const [isLoading, setIsLoading] = useState(true);

    const fetchMachineData = async (machineId: string) => {
        try {
            const [
                latest, hist,
                timeline, comparison, trends,
                diagnosis, forecast, recs, explain
            ] = await Promise.all([
                MLService.getLatestPrediction(machineId),
                MLService.getHistoricalRUL(machineId, 24),
                MLService.getMachineTimeline(machineId, 15),
                MLService.getNormalComparison(machineId),
                MLService.getSensorTrends(machineId, 36),
                MLService.getDiagnosis(machineId),
                MLService.getForecast(machineId),
                MLService.getRecommendations(machineId),
                MLService.getExplainability(machineId)
            ]);

            setPrediction(latest);
            setHistory(hist);
            setTimelineEvents(timeline);
            setComparisonMetrics(comparison);
            setSensorTrends(trends);
            setDiagnosisData(diagnosis);
            setForecastData(forecast);
            setRecommendations(recs);
            setExplainability(explain);
        } catch (error) {
            console.error(`Failed to load AI diagnostics for ${machineId}`, error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        setIsLoading(true);
        fetchMachineData(selectedMachine);

        const interval = setInterval(() => {
            fetchMachineData(selectedMachine);
        }, 30000);

        return () => clearInterval(interval);
    }, [selectedMachine]);

    // Loading state
    if (isLoading && !prediction) {
        return (
            <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-4">
                <div className="relative">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                    <Cpu className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-5 w-5 text-indigo-500" />
                </div>
                <p className="text-slate-500 font-medium">Analyse IA en cours...</p>
                <p className="text-xs text-slate-400">Chargement des 5 couches analytiques</p>
            </div>
        );
    }

    // No data
    if (!prediction) {
        return (
            <div className="min-h-screen bg-slate-50 p-6 flex items-center justify-center">
                <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200 text-center">
                    <Settings2 className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                    <h2 className="text-xl font-bold text-slate-700">Aucune donnée prédictive</h2>
                    <p className="text-slate-500 mt-2">Le moteur IA n'a pas encore analysé cette machine.</p>
                </div>
            </div>
        );
    }

    const isOsmoseur = selectedMachine === "OSM-001";

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="max-w-[1400px] mx-auto p-4 sm:p-6 lg:p-8 space-y-10">

                {/* ================================================================ */}
                {/* HEADER                                                          */}
                {/* ================================================================ */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-slate-200">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
                            <Cpu className="w-8 h-8 text-indigo-600" />
                            AI Diagnostic Center
                        </h1>
                        <p className="text-slate-500 mt-1">
                            Système de Maintenance Prédictive Intelligent — Architecture Analytique en 5 Couches
                        </p>
                    </div>

                    <div className="mt-4 sm:mt-0 flex flex-col items-end gap-2">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">SÉLECTION ÉQUIPEMENT</span>
                        <div className="w-64 relative">
                            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                                {isOsmoseur ? <Droplets className="h-4 w-4 text-blue-500" /> : <Thermometer className="h-4 w-4 text-orange-500" />}
                            </div>
                            <select
                                value={selectedMachine}
                                onChange={(e) => setSelectedMachine(e.target.value as any)}
                                className="w-full bg-white border border-slate-300 rounded-md py-2 pl-10 pr-4 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none font-medium text-slate-700"
                            >
                                <option value="OSM-001">Osmoseur (Ligne A)</option>
                                <option value="RMP-001">Remplisseuse (Ligne A)</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* ================================================================ */}
                {/* SECTION 1 — SITUATION AWARENESS                                 */}
                {/* ================================================================ */}
                <section>
                    <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                        1️⃣ Situation Awareness — État Global de la Machine
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-4">
                        <HealthCard healthIndex={prediction.health_index} />
                        <FailureProbabilityCard probability={prediction.failure_probability_24h} />
                        <QualityRiskCard risk={prediction.quality_risk} />
                        <AlertCard level={prediction.alert_level} />
                    </div>
                    <DegradationVelocityBadge situation={recommendations?.situation || null} />
                </section>

                {/* ================================================================ */}
                {/* SECTION 2 — ANOMALIES & EVENTS                                 */}
                {/* ================================================================ */}
                <section>
                    <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                        2️⃣ Anomaly Detection — Événements & Paramètres Anormaux
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                        <div className="lg:col-span-2 space-y-5">
                            <OutOfBoundsPanel metrics={comparisonMetrics} isLoading={isLoading} />
                            <AnomaliesTable history={history} isLoading={isLoading} />
                        </div>
                        <div className="lg:col-span-1">
                            <TimelinePanel events={timelineEvents} isLoading={isLoading} />
                        </div>
                    </div>
                </section>

                {/* ================================================================ */}
                {/* SECTION 3 — ROOT CAUSE ANALYSIS                                 */}
                {/* ================================================================ */}
                <section>
                    <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                        3️⃣ Root Cause Analysis — Diagnostic Intelligent
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                        <DiagnosticCards
                            diagnoses={diagnosisData?.diagnoses || []}
                            isLoading={isLoading}
                        />
                        <div className="space-y-6">
                            <FeatureImportanceChart
                                features={explainability?.feature_importance || []}
                                explanationText={explainability?.explanation?.explanation || ''}
                                isLoading={isLoading}
                            />
                            <NormalComparisonTable metrics={comparisonMetrics} isLoading={isLoading} />
                        </div>
                    </div>
                </section>

                {/* ================================================================ */}
                {/* SECTION 4 — MACHINE BEHAVIOUR                                   */}
                {/* ================================================================ */}
                <section>
                    <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                        4️⃣ Machine Behaviour — Tendances Capteurs & Dégradation
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                        <SensorTrendsChart data={sensorTrends} machineId={selectedMachine} isLoading={isLoading} />
                        <RULChart history={history} />
                    </div>
                </section>

                {/* ================================================================ */}
                {/* SECTION 5 — PROGNOSTICS                                         */}
                {/* ================================================================ */}
                <section>
                    <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                        5️⃣ Prognostics — Prévisions & Remaining Useful Life
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                        <RULEstimationPanel rul={forecastData?.rul || null} isLoading={isLoading} />
                        {/* Parameter Forecast Summary */}
                        {forecastData?.parameter_forecasts && forecastData.parameter_forecasts.length > 0 && (
                            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Prévision des Paramètres Critiques</h3>
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead>
                                            <tr>
                                                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Paramètre</th>
                                                <th className="px-3 py-2 text-right text-xs font-medium text-gray-500 uppercase">Actuel</th>
                                                <th className="px-3 py-2 text-right text-xs font-medium text-gray-500 uppercase">Tendance</th>
                                                {Object.keys(forecastData.parameter_forecasts[0]?.forecasts || {}).map(h => (
                                                    <th key={h} className="px-3 py-2 text-right text-xs font-medium text-gray-500 uppercase">{h}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {forecastData.parameter_forecasts.map((pf, idx) => (
                                                <tr key={idx} className="hover:bg-gray-50">
                                                    <td className="px-3 py-2 text-sm font-medium text-gray-900">{pf.parameter}</td>
                                                    <td className="px-3 py-2 text-sm text-right text-gray-700">{pf.current_value}</td>
                                                    <td className="px-3 py-2 text-sm text-right">
                                                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${pf.trend_direction === 'rising' ? 'bg-red-100 text-red-700' :
                                                            pf.trend_direction === 'falling' ? 'bg-blue-100 text-blue-700' :
                                                                'bg-gray-100 text-gray-600'
                                                            }`}>
                                                            {pf.trend_direction === 'rising' ? '↑' : pf.trend_direction === 'falling' ? '↓' : '→'} {pf.trend_direction}
                                                        </span>
                                                    </td>
                                                    {Object.values(pf.forecasts).map((val, vidx) => (
                                                        <td key={vidx} className="px-3 py-2 text-sm text-right text-gray-600 font-mono">
                                                            {val}
                                                        </td>
                                                    ))}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                </section>

                {/* ================================================================ */}
                {/* SECTION 6 — DECISION SUPPORT                                    */}
                {/* ================================================================ */}
                <section className="pb-12">
                    <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                        6️⃣ Decision Support — Recommandations de Maintenance
                    </h2>
                    <RecommendationCards
                        recommendation={recommendations?.recommendation || null}
                        isLoading={isLoading}
                    />
                </section>

            </div>
        </div>
    );
}
