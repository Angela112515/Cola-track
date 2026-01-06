/**
 * Technician Detail Modal Component
 * 
 * Modal displaying detailed analytics for a specific technician:
 * - General information
 * - Activity charts (by day, by equipment, by hour)
 */

"use client"

import { useState, useEffect } from "react"
import { X, User, Calendar, Activity } from "lucide-react"
import { LineChart, Line, PieChart, Pie, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from "@/lib/dynamicCharts"
import { TechniciansService, type TechnicianDetail } from "../services/techniciansService"

interface TechnicianDetailModalProps {
    isOpen: boolean
    technicianId: number | null
    periodDays: number
    onClose: () => void
}

export function TechnicianDetailModal({
    isOpen,
    technicianId,
    periodDays,
    onClose
}: TechnicianDetailModalProps) {
    const [detail, setDetail] = useState<TechnicianDetail | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (isOpen && technicianId) {
            fetchDetail()
        }
    }, [isOpen, technicianId, periodDays])

    const fetchDetail = async () => {
        if (!technicianId) return

        setLoading(true)
        setError(null)

        try {
            const data = await TechniciansService.getTechnicianDetail(technicianId, periodDays)
            setDetail(data)
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erreur de chargement")
        } finally {
            setLoading(false)
        }
    }

    const formatDate = (dateStr: string | null) => {
        if (!dateStr) return "N/A"
        const date = new Date(dateStr)
        return new Intl.DateTimeFormat("fr-FR", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        }).format(date)
    }

    // Prepare chart data
    const equipmentData = detail ? [
        { name: "Osmoseur", value: detail.entries_by_equipment.Osmoseur, color: "#3b82f6" },
        { name: "Remplisseuse", value: detail.entries_by_equipment.Remplisseuse, color: "#a855f7" }
    ].filter(item => item.value > 0) : []

    const hourData = detail ? detail.entries_by_hour.map((count, hour) => ({
        hour: `${hour}h`,
        saisies: count
    })) : []

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
            <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full my-8 animate-in fade-in-0 zoom-in-95 duration-200">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <User className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">Détails du technicien</h2>
                            {detail && (
                                <p className="text-sm text-gray-600">{detail.username}</p>
                            )}
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <X className="h-5 w-5 text-gray-500" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
                    {loading && (
                        <div className="flex items-center justify-center py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-600"></div>
                        </div>
                    )}

                    {error && (
                        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                            {error}
                        </div>
                    )}

                    {detail && !loading && (
                        <>
                            {/* General Information */}
                            <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    Informations générales
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <span className="text-gray-600">Statut :</span>
                                        <span className={`ml-2 font-medium ${detail.is_active ? "text-emerald-600" : "text-gray-600"}`}>
                                            {detail.is_active ? "Actif" : "Inactif"}
                                        </span>
                                    </div>
                                    <div>
                                        <span className="text-gray-600">Date de création :</span>
                                        <span className="ml-2 font-medium text-gray-900">
                                            {formatDate(detail.created_at)}
                                        </span>
                                    </div>
                                    <div>
                                        <span className="text-gray-600">Dernière activité :</span>
                                        <span className="ml-2 font-medium text-gray-900">
                                            {formatDate(detail.last_activity)}
                                        </span>
                                    </div>
                                    <div>
                                        <span className="text-gray-600">Total saisies :</span>
                                        <span className="ml-2 font-medium text-gray-900">
                                            {(detail.entries_by_equipment.Osmoseur + detail.entries_by_equipment.Remplisseuse).toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Charts Section */}
                            <div className="space-y-6">
                                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                                    <Activity className="h-4 w-4" />
                                    Activité de saisie
                                </h3>

                                {/* Entries by Day */}
                                {detail.entries_by_day.length > 0 ? (
                                    <div className="bg-white border border-gray-200 rounded-lg p-4">
                                        <h4 className="text-sm font-medium text-gray-700 mb-4">Nombre de relevés par jour</h4>
                                        <ResponsiveContainer width="100%" height={250}>
                                            <LineChart data={detail.entries_by_day}>
                                                <CartesianGrid strokeDasharray="3 3" />
                                                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                                                <YAxis tick={{ fontSize: 12 }} />
                                                <Tooltip />
                                                <Line type="monotone" dataKey="count" stroke="#059669" strokeWidth={2} />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </div>
                                ) : (
                                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center text-gray-500">
                                        Aucune donnée disponible pour la période sélectionnée
                                    </div>
                                )}

                                {/* Equipment Distribution & Hour Distribution */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                    {/* Equipment Distribution */}
                                    {equipmentData.length > 0 && (
                                        <div className="bg-white border border-gray-200 rounded-lg p-4">
                                            <h4 className="text-sm font-medium text-gray-700 mb-4">Répartition par type d'équipement</h4>
                                            <ResponsiveContainer width="100%" height={200}>
                                                <PieChart>
                                                    <Pie
                                                        data={equipmentData}
                                                        cx="50%"
                                                        cy="50%"
                                                        labelLine={false}
                                                        label={(entry) => `${entry.name}: ${entry.value}`}
                                                        outerRadius={80}
                                                        fill="#8884d8"
                                                        dataKey="value"
                                                    >
                                                        {equipmentData.map((entry, index) => (
                                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                                        ))}
                                                    </Pie>
                                                    <Tooltip />
                                                </PieChart>
                                            </ResponsiveContainer>
                                        </div>
                                    )}

                                    {/* Hour Distribution */}
                                    {hourData.some(h => h.saisies > 0) && (
                                        <div className="bg-white border border-gray-200 rounded-lg p-4">
                                            <h4 className="text-sm font-medium text-gray-700 mb-4">Heures typiques de saisie</h4>
                                            <ResponsiveContainer width="100%" height={200}>
                                                <BarChart data={hourData}>
                                                    <CartesianGrid strokeDasharray="3 3" />
                                                    <XAxis dataKey="hour" tick={{ fontSize: 10 }} interval={2} />
                                                    <YAxis tick={{ fontSize: 12 }} />
                                                    <Tooltip />
                                                    <Bar dataKey="saisies" fill="#059669" />
                                                </BarChart>
                                            </ResponsiveContainer>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-end p-6 border-t border-gray-200">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                        Fermer
                    </button>
                </div>
            </div>
        </div>
    )
}
