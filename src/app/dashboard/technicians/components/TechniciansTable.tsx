/**
 * Technicians Table Component
 * 
 * Professional table displaying technicians with:
 * - Sorting by column
 * - Search by name
 * - Filter by status
 * - Actions (view, activate/deactivate, delete)
 */

"use client"

import { useState, useMemo } from "react"
import { Search, ChevronUp, ChevronDown, Eye, Power, Trash2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import type { TechnicianListItem } from "../services/techniciansService"

interface TechniciansTableProps {
    technicians: TechnicianListItem[]
    loading: boolean
    onViewDetail: (id: number) => void
    onToggleStatus: (id: number, currentStatus: boolean) => void
    onDelete: (id: number) => void
}

type SortField = "username" | "total_entries" | "last_entry"
type SortOrder = "asc" | "desc"

export function TechniciansTable({
    technicians,
    loading,
    onViewDetail,
    onToggleStatus,
    onDelete
}: TechniciansTableProps) {
    const [search, setSearch] = useState("")
    const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all")
    const [sortField, setSortField] = useState<SortField>("username")
    const [sortOrder, setSortOrder] = useState<SortOrder>("asc")

    // Filtering and sorting
    const filteredAndSorted = useMemo(() => {
        let result = [...technicians]

        // Search filter
        if (search) {
            result = result.filter(t =>
                t.username.toLowerCase().includes(search.toLowerCase())
            )
        }

        // Status filter
        if (statusFilter === "active") {
            result = result.filter(t => t.is_active)
        } else if (statusFilter === "inactive") {
            result = result.filter(t => !t.is_active)
        }

        // Sorting
        result.sort((a, b) => {
            let aValue: any = a[sortField]
            let bValue: any = b[sortField]

            // Handle null values for last_entry
            if (sortField === "last_entry") {
                if (!aValue && !bValue) return 0
                if (!aValue) return sortOrder === "asc" ? 1 : -1
                if (!bValue) return sortOrder === "asc" ? -1 : 1
            }

            if (sortField === "username") {
                aValue = aValue.toLowerCase()
                bValue = bValue.toLowerCase()
            }

            if (aValue < bValue) return sortOrder === "asc" ? -1 : 1
            if (aValue > bValue) return sortOrder === "asc" ? 1 : -1
            return 0
        })

        return result
    }, [technicians, search, statusFilter, sortField, sortOrder])

    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortOrder(sortOrder === "asc" ? "desc" : "asc")
        } else {
            setSortField(field)
            setSortOrder("asc")
        }
    }

    const formatDate = (dateStr: string | null) => {
        if (!dateStr) return "Aucune"
        const date = new Date(dateStr)
        return new Intl.DateTimeFormat("fr-FR", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit"
        }).format(date)
    }

    const getEquipmentBadgeColor = (type: string) => {
        switch (type) {
            case "Osmoseur":
                return "bg-blue-100 text-blue-700 border-blue-200"
            case "Remplisseuse":
                return "bg-purple-100 text-purple-700 border-purple-200"
            case "Mixte":
                return "bg-emerald-100 text-emerald-700 border-emerald-200"
            default:
                return "bg-gray-100 text-gray-700 border-gray-200"
        }
    }

    if (loading) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Techniciens</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="animate-pulse space-y-4">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="h-16 bg-gray-100 rounded"></div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card>
            <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <CardTitle>Techniciens ({filteredAndSorted.length})</CardTitle>

                    <div className="flex flex-col sm:flex-row gap-3">
                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Rechercher..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 w-full sm:w-64"
                            />
                        </div>

                        {/* Status filter */}
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value as any)}
                            className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        >
                            <option value="all">Tous les statuts</option>
                            <option value="active">Actifs uniquement</option>
                            <option value="inactive">Inactifs uniquement</option>
                        </select>
                    </div>
                </div>
            </CardHeader>

            <CardContent>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th
                                    className="text-left py-3 px-4 text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-50"
                                    onClick={() => handleSort("username")}
                                >
                                    <div className="flex items-center gap-2">
                                        Nom
                                        {sortField === "username" && (
                                            sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                                        )}
                                    </div>
                                </th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                                    Statut
                                </th>
                                <th
                                    className="text-left py-3 px-4 text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-50"
                                    onClick={() => handleSort("total_entries")}
                                >
                                    <div className="flex items-center gap-2">
                                        Saisies
                                        {sortField === "total_entries" && (
                                            sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                                        )}
                                    </div>
                                </th>
                                <th
                                    className="text-left py-3 px-4 text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-50"
                                    onClick={() => handleSort("last_entry")}
                                >
                                    <div className="flex items-center gap-2">
                                        Dernière saisie
                                        {sortField === "last_entry" && (
                                            sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                                        )}
                                    </div>
                                </th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                                    Type équipement
                                </th>
                                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredAndSorted.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="text-center py-8 text-gray-500">
                                        Aucun technicien trouvé
                                    </td>
                                </tr>
                            ) : (
                                filteredAndSorted.map((tech) => (
                                    <tr key={tech.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                        <td className="py-3 px-4 text-sm font-medium text-gray-900">
                                            {tech.username}
                                        </td>
                                        <td className="py-3 px-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${tech.is_active
                                                    ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                                                    : "bg-gray-100 text-gray-700 border-gray-200"
                                                }`}>
                                                {tech.is_active ? "Actif" : "Inactif"}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4 text-sm text-gray-700">
                                            {tech.total_entries.toLocaleString()}
                                        </td>
                                        <td className="py-3 px-4 text-sm text-gray-600">
                                            {formatDate(tech.last_entry)}
                                        </td>
                                        <td className="py-3 px-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getEquipmentBadgeColor(tech.equipment_type)}`}>
                                                {tech.equipment_type}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => onViewDetail(tech.id)}
                                                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                    title="Voir le détail"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => onToggleStatus(tech.id, tech.is_active)}
                                                    className={`p-2 rounded-lg transition-colors ${tech.is_active
                                                            ? "text-orange-600 hover:bg-orange-50"
                                                            : "text-emerald-600 hover:bg-emerald-50"
                                                        }`}
                                                    title={tech.is_active ? "Désactiver" : "Activer"}
                                                >
                                                    <Power className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => onDelete(tech.id)}
                                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Supprimer"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    )
}
