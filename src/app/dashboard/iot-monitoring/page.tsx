"use client";

import "./iot-monitoring.css";

import { useEffect, useState, useCallback, useRef } from "react";
import {
    Activity,
    Wifi,
    WifiOff,
    Droplets,
    Waves,
    Gauge,
    FlaskConical,
    ArrowDownToLine,
    ArrowUpFromLine,
} from "lucide-react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";

import iotOsmoseurService, {
    type IoTOsmoseurReading,
    type IoTOsmoseurStatus,
} from "@/services/iotOsmoseurService";

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const POLL_INTERVAL_MS = 3_000;
const TIMESERIES_MINUTES = 5;

const LINE_COLORS = {
    ph: "#6366f1",      // indigo
    tds: "#f59e0b",     // amber
    turb_in: "#10b981", // emerald
    turb_out: "#ef4444", // rose
} as const;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function formatTimestamp(iso: string): string {
    const d = new Date(iso);
    return d.toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    });
}

function formatLastSeen(iso: string | null): string {
    if (!iso) return "—";
    const d = new Date(iso);
    return d.toLocaleString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    });
}

// ---------------------------------------------------------------------------
// Metric Card Sub-Component
// ---------------------------------------------------------------------------

interface MetricCardProps {
    label: string;
    value: number | null;
    unit: string;
    icon: React.ElementType;
    color: string;
}

function MetricCard({ label, value, unit, icon: Icon, color }: MetricCardProps) {
    return (
        <div className="iot-metric-card">
            <div className="iot-metric-header">
                <div className="iot-metric-icon" style={{ color }}>
                    <Icon size={18} />
                </div>
                <span className="iot-metric-label">{label}</span>
            </div>
            <div className="iot-metric-value">
                {value !== null && value !== undefined ? (
                    <>
                        <span className="iot-metric-number">{value}</span>
                        <span className="iot-metric-unit">{unit}</span>
                    </>
                ) : (
                    <span className="iot-metric-empty">—</span>
                )}
            </div>
        </div>
    );
}

// ---------------------------------------------------------------------------
// Custom Tooltip
// ---------------------------------------------------------------------------

function ChartTooltip({ active, payload, label }: any) {
    if (!active || !payload?.length) return null;
    return (
        <div className="iot-chart-tooltip">
            <p className="iot-chart-tooltip-label">{label}</p>
            {payload.map((entry: any) => (
                <p key={entry.dataKey} style={{ color: entry.color }}>
                    {entry.name}: <strong>{entry.value?.toFixed(2) ?? "—"}</strong>
                </p>
            ))}
        </div>
    );
}

// ---------------------------------------------------------------------------
// Main Page Component
// ---------------------------------------------------------------------------

export default function IoTMonitoringPage() {
    const [status, setStatus] = useState<IoTOsmoseurStatus | null>(null);
    const [latest, setLatest] = useState<IoTOsmoseurReading | null>(null);
    const [timeseries, setTimeseries] = useState<IoTOsmoseurReading[]>([]);
    const [error, setError] = useState<string | null>(null);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    // Fetch all data in one pass
    const fetchAll = useCallback(async () => {
        try {
            const [statusData, latestData, tsData] = await Promise.all([
                iotOsmoseurService.getStatus(),
                iotOsmoseurService.getLatest(),
                iotOsmoseurService.getTimeseries(TIMESERIES_MINUTES),
            ]);
            setStatus(statusData);
            setLatest(latestData);
            setTimeseries(tsData);
            setError(null);
        } catch {
            setError("Unable to reach the IoT backend");
        }
    }, []);

    // Polling effect
    useEffect(() => {
        fetchAll();
        intervalRef.current = setInterval(fetchAll, POLL_INTERVAL_MS);
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [fetchAll]);

    // Prepare chart data
    const chartData = timeseries.map((r) => ({
        time: formatTimestamp(r.created_at),
        ph: r.ph,
        tds: r.tds,
        turb_in: r.turb_in,
        turb_out: r.turb_out,
    }));

    const isConnected = status?.status === "CONNECTED";

    return (
        <div className="iot-monitoring-page">
            {/* Page Header */}
            <header className="iot-page-header">
                <div className="iot-page-title-group">
                    <Activity size={28} className="iot-page-icon" />
                    <div>
                        <h1 className="iot-page-title">IoT Monitoring — Osmoseur</h1>
                        <p className="iot-page-subtitle">Prototype ESP32 · Données temps-réel</p>
                    </div>
                </div>
            </header>

            {error && (
                <div className="iot-error-banner">
                    <WifiOff size={16} />
                    <span>{error}</span>
                </div>
            )}

            {/* ─── A. Status Card ───────────────────────────────────────────── */}
            <section className="iot-section">
                <div className="iot-status-card">
                    <div className="iot-status-left">
                        <div className={`iot-status-badge ${isConnected ? "connected" : "disconnected"}`}>
                            {isConnected ? <Wifi size={16} /> : <WifiOff size={16} />}
                            <span>{isConnected ? "Connecté" : "Déconnecté"}</span>
                        </div>
                    </div>
                    <div className="iot-status-right">
                        <span className="iot-status-label">Dernière mise à jour</span>
                        <span className="iot-status-time">
                            {formatLastSeen(status?.last_seen ?? null)}
                        </span>
                    </div>
                </div>
            </section>

            {/* ─── B. Latest Values Grid ────────────────────────────────────── */}
            <section className="iot-section">
                <h2 className="iot-section-title">Valeurs Actuelles</h2>
                {latest ? (
                    <div className="iot-metrics-grid">
                        <MetricCard label="Débit Entrée" value={latest.debit_in} unit="L/h" icon={ArrowDownToLine} color="#3b82f6" />
                        <MetricCard label="Turbidité Entrée" value={latest.turb_in} unit="NTU" icon={Waves} color="#10b981" />
                        <MetricCard label="pH" value={latest.ph} unit="" icon={FlaskConical} color="#6366f1" />
                        <MetricCard label="TDS" value={latest.tds} unit="ppm" icon={Droplets} color="#f59e0b" />
                        <MetricCard label="Débit Sortie" value={latest.debit_out} unit="L/h" icon={ArrowUpFromLine} color="#8b5cf6" />
                        <MetricCard label="Turbidité Sortie" value={latest.turb_out} unit="NTU" icon={Gauge} color="#ef4444" />
                    </div>
                ) : (
                    <div className="iot-no-data">
                        <Droplets size={32} />
                        <p>Aucune donnée reçue</p>
                        <span>En attente des relevés du capteur ESP32…</span>
                    </div>
                )}
            </section>

            {/* ─── C. Real-Time Chart ───────────────────────────────────────── */}
            <section className="iot-section">
                <h2 className="iot-section-title">
                    Courbes Temps-Réel
                    <span className="iot-section-badge">
                        {TIMESERIES_MINUTES} min
                    </span>
                </h2>
                {chartData.length > 0 ? (
                    <div className="iot-chart-container">
                        <ResponsiveContainer width="100%" height={360}>
                            <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
                                <XAxis
                                    dataKey="time"
                                    tick={{ fill: "#94a3b8", fontSize: 11 }}
                                    tickLine={false}
                                    axisLine={{ stroke: "rgba(148,163,184,0.2)" }}
                                />
                                <YAxis
                                    tick={{ fill: "#94a3b8", fontSize: 11 }}
                                    tickLine={false}
                                    axisLine={{ stroke: "rgba(148,163,184,0.2)" }}
                                />
                                <Tooltip content={<ChartTooltip />} />
                                <Legend
                                    wrapperStyle={{ paddingTop: 12, fontSize: 12 }}
                                    iconType="circle"
                                    iconSize={8}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="ph"
                                    name="pH"
                                    stroke={LINE_COLORS.ph}
                                    strokeWidth={2}
                                    dot={false}
                                    activeDot={{ r: 4 }}
                                    isAnimationActive={false}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="tds"
                                    name="TDS"
                                    stroke={LINE_COLORS.tds}
                                    strokeWidth={2}
                                    dot={false}
                                    activeDot={{ r: 4 }}
                                    isAnimationActive={false}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="turb_in"
                                    name="Turb. Entrée"
                                    stroke={LINE_COLORS.turb_in}
                                    strokeWidth={2}
                                    dot={false}
                                    activeDot={{ r: 4 }}
                                    isAnimationActive={false}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="turb_out"
                                    name="Turb. Sortie"
                                    stroke={LINE_COLORS.turb_out}
                                    strokeWidth={2}
                                    dot={false}
                                    activeDot={{ r: 4 }}
                                    isAnimationActive={false}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                ) : (
                    <div className="iot-no-data">
                        <Activity size={32} />
                        <p>Pas de données à afficher</p>
                        <span>Le graphique sera alimenté dès réception des relevés.</span>
                    </div>
                )}
            </section>
        </div>
    );
}
