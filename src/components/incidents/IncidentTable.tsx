import React from 'react';
import { Incident } from '@/types/incident';
import { cn } from '@/lib/utils';

interface IncidentTableProps {
    incidents: Incident[];
    isLoading: boolean;
    onEdit: (incident: Incident) => void;
    onResolve: (id: string) => void;
    onDelete: (id: string) => void;
}

const IncidentTable: React.FC<IncidentTableProps> = ({
    incidents,
    isLoading,
    onEdit,
    onResolve,
    onDelete
}) => {

    const formatDate = (dateString: string) => {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' });
    };

    const formatDateLong = (dateString: string) => {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });
    };

    const formattingOptions: Intl.DateTimeFormatOptions = { day: '2-digit', month: '2-digit' };
    const formatCloture = (dateString: string) => {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleDateString('fr-FR', formattingOptions);
    }

    const getCriticiteColor = (criticite: string) => {
        switch (criticite) {
            case 'Critique': return 'text-red-700 bg-red-50 border-red-100';
            case 'Élevé': return 'text-orange-700 bg-orange-50 border-orange-100';
            case 'Moyen': return 'text-yellow-700 bg-yellow-50 border-yellow-100';
            case 'Faible': return 'text-gray-700 bg-gray-50 border-gray-100';
            default: return 'text-gray-700 bg-gray-50 border-gray-100';
        }
    };

    const getStatutBadge = (statut: string) => {
        switch (statut) {
            case 'Ouvert': return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200">Ouvert</span>;
            case 'En cours': return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-100">En cours</span>;
            case 'En attente': return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-50 text-purple-700 border border-purple-100">En attente</span>;
            case 'Résolu': return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-100">Résolu</span>;
            default: return null;
        }
    };

    if (isLoading) {
        return (
            <div className="w-full h-64 flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
            </div>
        );
    }

    if (incidents.length === 0) {
        return (
            <div className="w-full h-64 flex flex-col items-center justify-center text-gray-500 bg-white rounded-xl border border-gray-100">
                <p>Aucun incident trouvé</p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden bg-white border border-gray-100 rounded-xl shadow-sm">
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="bg-gray-50/50 border-b border-gray-100">
                            <th className="px-6 py-4 font-medium text-gray-500 w-[140px]">Date/ID</th>
                            <th className="px-6 py-4 font-medium text-gray-500">Ligne & Équipement</th>
                            <th className="px-6 py-4 font-medium text-gray-500">Type & Criticité</th>
                            <th className="px-6 py-4 font-medium text-gray-500 max-w-[300px]">Problème</th>
                            <th className="px-6 py-4 font-medium text-gray-500">Responsable</th>
                            <th className="px-6 py-4 font-medium text-gray-500 text-center">Statut</th>
                            <th className="px-6 py-4 font-medium text-gray-500 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {incidents.map((incident) => (
                            <tr key={incident.id} className="hover:bg-gray-50/50 transition-colors group">

                                {/* Date & ID */}
                                <td className="px-6 py-4">
                                    <div className="flex flex-col">
                                        <span className="font-medium text-gray-900">
                                            {formatDate(incident.date_declaration)}
                                        </span>
                                        <span className="text-xs text-gray-400 font-mono mt-0.5">
                                            {incident.id.slice(0, 8)}...
                                        </span>
                                    </div>
                                </td>

                                {/* Ligne & Equipement */}
                                <td className="px-6 py-4">
                                    <div className="flex flex-col">
                                        <div className="flex items-center text-gray-900 font-medium">
                                            {incident.equipement}
                                        </div>
                                        <span className="text-xs text-gray-500 mt-0.5">{incident.ligne}</span>
                                    </div>
                                </td>

                                {/* Type & Criticité */}
                                <td className="px-6 py-4">
                                    <div className="flex flex-col space-y-1.5">
                                        <span className="text-gray-700">{incident.type_incident}</span>
                                        <span className={cn("inline-flex self-start items-center px-2 py-0.5 rounded text-[10px] font-semibold border uppercase tracking-wide", getCriticiteColor(incident.criticite))}>
                                            {incident.criticite}
                                        </span>
                                    </div>
                                </td>

                                {/* Description */}
                                <td className="px-6 py-4 max-w-[300px]">
                                    <p className="text-gray-600 line-clamp-2" title={incident.description_probleme}>
                                        {incident.description_probleme}
                                    </p>
                                </td>

                                {/* Responsable & Deadline */}
                                <td className="px-6 py-4">
                                    <div className="flex flex-col">
                                        <div className="flex items-center text-gray-900">
                                            {incident.responsable}
                                        </div>
                                        <div className={cn("flex items-center text-xs mt-1",
                                            new Date(incident.deadline) < new Date() && incident.statut !== 'Résolu' ? "text-red-500 font-medium" : "text-gray-500"
                                        )}>
                                            {formatDateLong(incident.deadline)}
                                        </div>
                                    </div>
                                </td>

                                {/* Statut & Résolution */}
                                <td className="px-6 py-4 text-center">
                                    <div className="flex flex-col items-center space-y-2">
                                        {getStatutBadge(incident.statut)}

                                        {incident.statut !== 'Résolu' && (
                                            <button
                                                onClick={() => onResolve(incident.id)}
                                                className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center text-xs text-green-600 hover:text-green-700 font-medium mt-1"
                                            >
                                                Marquer résolu
                                            </button>
                                        )}
                                        {incident.statut === 'Résolu' && (
                                            <span className="text-[10px] text-green-600 flex items-center">
                                                Clôturé le {incident.date_cloture ? formatCloture(incident.date_cloture) : '-'}
                                            </span>
                                        )}
                                    </div>
                                </td>

                                {/* Actions */}
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end items-start space-x-1">
                                        <button
                                            onClick={() => onEdit(incident)}
                                            className="px-2 py-1 text-xs text-gray-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                                        >
                                            Modifier
                                        </button>
                                        <button
                                            onClick={() => onDelete(incident.id)}
                                            className="px-2 py-1 text-xs text-gray-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                                        >
                                            Supprimer
                                        </button>
                                    </div>
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default IncidentTable;
