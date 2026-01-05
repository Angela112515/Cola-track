/**
 * Technicians Management Page
 * 
 * Page for managing technicians with:
 * - Summary KPI cards
 * - Technicians table with actions
 * - Modals for add, detail, and delete
 */

"use client"

import { useState } from "react"
import { UserPlus } from "lucide-react"
import { TechniciansKPICards } from "./components/TechniciansKPICards"
import { TechniciansTable } from "./components/TechniciansTable"
import { AddTechnicianModal } from "./components/AddTechnicianModal"
import { TechnicianDetailModal } from "./components/TechnicianDetailModal"
import { DeleteConfirmDialog } from "./components/DeleteConfirmDialog"
import { useTechnicians } from "./hooks/useTechnicians"

export default function TechniciansPage() {
    const [periodDays] = useState(30)
    const {
        stats,
        technicians,
        loading,
        error,
        fetchData,
        createTechnician,
        toggleStatus,
        deleteTechnician
    } = useTechnicians(periodDays)

    // Modal states
    const [showAddModal, setShowAddModal] = useState(false)
    const [showDetailModal, setShowDetailModal] = useState(false)
    const [selectedTechnicianId, setSelectedTechnicianId] = useState<number | null>(null)
    const [showDeleteDialog, setShowDeleteDialog] = useState(false)
    const [technicianToDelete, setTechnicianToDelete] = useState<{ id: number; name: string } | null>(null)
    const [actionLoading, setActionLoading] = useState(false)

    // Handlers
    const handleAddTechnician = async (username: string, password: string) => {
        await createTechnician({ username, password })
    }

    const handleViewDetail = (id: number) => {
        setSelectedTechnicianId(id)
        setShowDetailModal(true)
    }

    const handleToggleStatus = async (id: number, currentStatus: boolean) => {
        setActionLoading(true)
        try {
            await toggleStatus(id, !currentStatus)
        } catch (err) {
            console.error("Error toggling status:", err)
            alert(err instanceof Error ? err.message : "Erreur lors du changement de statut")
        } finally {
            setActionLoading(false)
        }
    }

    const handleDeleteClick = (id: number) => {
        const tech = technicians.find(t => t.id === id)
        if (tech) {
            setTechnicianToDelete({ id, name: tech.username })
            setShowDeleteDialog(true)
        }
    }

    const handleDeleteConfirm = async () => {
        if (!technicianToDelete) return

        setActionLoading(true)
        try {
            await deleteTechnician(technicianToDelete.id)
            setShowDeleteDialog(false)
            setTechnicianToDelete(null)
        } catch (err) {
            console.error("Error deleting technician:", err)
            alert(err instanceof Error ? err.message : "Erreur lors de la suppression")
        } finally {
            setActionLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
            <div className="max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8">
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-6">
                    <div className="space-y-1">
                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-gray-900">
                            Gestion des techniciens
                        </h1>
                        <p className="text-sm sm:text-base text-gray-600">
                            Administration opérationnelle des utilisateurs de saisie
                        </p>
                    </div>

                    <button
                        onClick={() => setShowAddModal(true)}
                        className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 active:bg-emerald-800 transition-all shadow-sm hover:shadow-md"
                    >
                        <UserPlus className="h-4 w-4" />
                        <span>Ajouter un technicien</span>
                    </button>
                </div>

                {/* Error Banner */}
                {error && (
                    <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 sm:p-5 text-rose-900 shadow-sm">
                        <p className="font-semibold text-sm sm:text-base">Erreur de chargement</p>
                        <p className="text-xs sm:text-sm mt-1">{error.message}</p>
                    </div>
                )}

                {/* KPI Cards */}
                <section className="space-y-4">
                    <div className="flex items-center gap-2">
                        <div className="h-1 w-1 rounded-full bg-emerald-600"></div>
                        <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
                            Indicateurs de Synthèse
                        </h2>
                    </div>
                    <TechniciansKPICards stats={stats} loading={loading} />
                </section>

                {/* Technicians Table */}
                <section className="space-y-4">
                    <div className="flex items-center gap-2">
                        <div className="h-1 w-1 rounded-full bg-blue-600"></div>
                        <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
                            Liste des Techniciens
                        </h2>
                    </div>
                    <TechniciansTable
                        technicians={technicians}
                        loading={loading}
                        onViewDetail={handleViewDetail}
                        onToggleStatus={handleToggleStatus}
                        onDelete={handleDeleteClick}
                    />
                </section>
            </div>

            {/* Modals */}
            <AddTechnicianModal
                isOpen={showAddModal}
                onClose={() => setShowAddModal(false)}
                onSubmit={handleAddTechnician}
            />

            <TechnicianDetailModal
                isOpen={showDetailModal}
                technicianId={selectedTechnicianId}
                periodDays={periodDays}
                onClose={() => {
                    setShowDetailModal(false)
                    setSelectedTechnicianId(null)
                }}
            />

            <DeleteConfirmDialog
                isOpen={showDeleteDialog}
                technicianName={technicianToDelete?.name || ""}
                onClose={() => {
                    setShowDeleteDialog(false)
                    setTechnicianToDelete(null)
                }}
                onConfirm={handleDeleteConfirm}
                loading={actionLoading}
            />
        </div>
    )
}
