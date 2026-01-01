"use client"

import { useState } from "react"
import { Button } from "@/components/ui/Button"

import { OsmoseurStats } from "./components/OsmoseurStats"
import { RemplisseuseStats } from "./components/RemplisseuseStats"

export default function AnalyticsPage() {
    const [timeRange, setTimeRange] = useState("week")
    const [viewMode, setViewMode] = useState<"osmoseur" | "remplisseuse">("osmoseur")

    return (
        <div className="space-y-8 pb-10 bg-slate-50 min-h-screen p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900">Tableau de Bord Analytique</h2>
                    <p className="text-gray-500 mt-1">
                        Surveillance temps réel et analyse de performance
                    </p>
                </div>

                <div className="flex items-center space-x-2">
                    <div className="flex bg-white border border-gray-200 rounded-lg p-1 shadow-sm">
                        <Button
                            variant={timeRange === "day" ? "secondary" : "ghost"}
                            size="sm"
                            onClick={() => setTimeRange("day")}
                            className="text-xs"
                        >
                            24h
                        </Button>
                        <Button
                            variant={timeRange === "week" ? "secondary" : "ghost"}
                            size="sm"
                            onClick={() => setTimeRange("week")}
                            className="text-xs"
                        >
                            7j
                        </Button>
                        <Button
                            variant={timeRange === "month" ? "secondary" : "ghost"}
                            size="sm"
                            onClick={() => setTimeRange("month")}
                            className="text-xs"
                        >
                            30j
                        </Button>
                    </div>
                    <Button variant="outline" size="sm" className="shadow-sm">
                        Sélectionner une date
                    </Button>
                    <Button variant="outline" size="sm" className="shadow-sm">
                        Filtres
                    </Button>
                    <Button variant="default" size="sm" className="shadow-sm bg-gray-900 text-white hover:bg-gray-800 gap-2">
                        <span>Export</span>
                    </Button>
                </div>
            </div>

            <div className="flex justify-start mb-6">
                <div className="flex space-x-2 bg-white p-1 rounded-lg border border-gray-200">
                    <Button
                        variant={viewMode === "osmoseur" ? "default" : "ghost"}
                        onClick={() => setViewMode("osmoseur")}
                        className="w-28"
                    >
                        Osmoseur
                    </Button>
                    <Button
                        variant={viewMode === "remplisseuse" ? "tech" : "ghost"}
                        onClick={() => setViewMode("remplisseuse")}
                        className="w-28"
                    >
                        Remplisseuse
                    </Button>
                </div>
            </div>

            <div className="grid gap-10">
                {viewMode === "osmoseur" ? (
                    <section className="animate-in fade-in duration-300 slide-in-from-left-4">
                        <OsmoseurStats />
                    </section>
                ) : (
                    <section className="animate-in fade-in duration-300 slide-in-from-right-4">
                        <RemplisseuseStats />
                    </section>
                )}
            </div>
        </div>
    )
}
