"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"

export default function PredictionsPage() {
    return (
        <div className="min-h-screen" style={{ backgroundColor: '#F4F6F8' }}>
            <div className="max-w-[1400px] mx-auto p-4 sm:p-6 lg:p-8 space-y-12">

                {/* HEADER */}
                <div className="space-y-4 pb-8" style={{ borderBottom: '1px solid #D1D9E0' }}>
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: '#0F2A44' }}>
                                Prédictions & Aide à la décision
                            </h1>
                            <p className="text-base mt-2" style={{ color: '#5F6C7B' }}>
                                Cette fonctionnalité est actuellement en cours de développement.
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <span
                                className="px-4 py-1.5 text-sm font-medium rounded-md"
                                style={{
                                    backgroundColor: '#FFF4E5',
                                    color: '#C77800'
                                }}
                            >
                                En développement
                            </span>
                            <span
                                className="px-4 py-1.5 text-sm font-medium rounded-md"
                                style={{
                                    backgroundColor: '#0F2A44',
                                    color: '#FFFFFF'
                                }}
                            >
                                Version cible : V2
                            </span>
                        </div>
                    </div>
                </div>

                {/* FUTURE CAPABILITIES */}
                <section className="space-y-6">
                    <div className="space-y-2">
                        <h2 className="text-2xl font-bold" style={{ color: '#0F2A44' }}>
                            Fonctionnalités à venir
                        </h2>
                        <p style={{ color: '#5F6C7B' }}>
                            Capacités d'analyse prédictive qui seront intégrées dans la prochaine version
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Prévision des pannes */}
                        <Card
                            className="shadow-sm hover:shadow-md transition-shadow"
                            style={{
                                backgroundColor: '#FFFFFF',
                                borderColor: '#3A5F7D',
                                borderWidth: '1px'
                            }}
                        >
                            <CardHeader className="pb-4" style={{ borderBottom: '1px solid #D1D9E0' }}>
                                <CardTitle className="text-lg font-semibold" style={{ color: '#0F2A44' }}>
                                    Prévision des pannes
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-4">
                                <p className="text-sm leading-relaxed mb-4" style={{ color: '#1E2933' }}>
                                    Anticipation des équipements à risque sur la base de l'historique des interventions,
                                    des types d'équipements et des conditions d'utilisation.
                                </p>
                                <div className="pt-3" style={{ borderTop: '1px solid #D1D9E0' }}>
                                    <p className="text-xs" style={{ color: '#9AA5B1' }}>
                                        Modèle : Apprentissage automatique basé sur l'historique
                                    </p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Charge future des techniciens */}
                        <Card
                            className="shadow-sm hover:shadow-md transition-shadow"
                            style={{
                                backgroundColor: '#FFFFFF',
                                borderColor: '#3A5F7D',
                                borderWidth: '1px'
                            }}
                        >
                            <CardHeader className="pb-4" style={{ borderBottom: '1px solid #D1D9E0' }}>
                                <CardTitle className="text-lg font-semibold" style={{ color: '#0F2A44' }}>
                                    Charge future des techniciens
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-4">
                                <p className="text-sm leading-relaxed mb-4" style={{ color: '#1E2933' }}>
                                    Estimation de la charge de travail par technicien et par période afin
                                    d'optimiser la planification et équilibrer les ressources.
                                </p>
                                <div className="pt-3" style={{ borderTop: '1px solid #D1D9E0' }}>
                                    <p className="text-xs" style={{ color: '#9AA5B1' }}>
                                        Analyse : Capacité opérationnelle et disponibilité
                                    </p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Tendances de maintenance */}
                        <Card
                            className="shadow-sm hover:shadow-md transition-shadow"
                            style={{
                                backgroundColor: '#FFFFFF',
                                borderColor: '#3A5F7D',
                                borderWidth: '1px'
                            }}
                        >
                            <CardHeader className="pb-4" style={{ borderBottom: '1px solid #D1D9E0' }}>
                                <CardTitle className="text-lg font-semibold" style={{ color: '#0F2A44' }}>
                                    Tendances de maintenance
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-4">
                                <p className="text-sm leading-relaxed mb-4" style={{ color: '#1E2933' }}>
                                    Identification des équipements ou sites générant une augmentation anormale
                                    d'interventions pour une action préventive ciblée.
                                </p>
                                <div className="pt-3" style={{ borderTop: '1px solid #D1D9E0' }}>
                                    <p className="text-xs" style={{ color: '#9AA5B1' }}>
                                        Méthode : Détection d'anomalies et patterns récurrents
                                    </p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Aide à la priorisation */}
                        <Card
                            className="shadow-sm hover:shadow-md transition-shadow"
                            style={{
                                backgroundColor: '#FFFFFF',
                                borderColor: '#3A5F7D',
                                borderWidth: '1px'
                            }}
                        >
                            <CardHeader className="pb-4" style={{ borderBottom: '1px solid #D1D9E0' }}>
                                <CardTitle className="text-lg font-semibold" style={{ color: '#0F2A44' }}>
                                    Aide à la priorisation
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-4">
                                <p className="text-sm leading-relaxed mb-4" style={{ color: '#1E2933' }}>
                                    Classement intelligent des interventions futures selon leur criticité
                                    et leur impact opérationnel pour maximiser l'efficacité.
                                </p>
                                <div className="pt-3" style={{ borderTop: '1px solid #D1D9E0' }}>
                                    <p className="text-xs" style={{ color: '#9AA5B1' }}>
                                        Algorithme : Scoring multicritères pondéré
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </section>

                {/* PREVIEW MOCKUPS */}
                <section className="space-y-6">
                    <div className="space-y-2">
                        <h2 className="text-2xl font-bold" style={{ color: '#0F2A44' }}>
                            Aperçu des visualisations
                        </h2>
                        <p style={{ color: '#5F6C7B' }}>
                            Interface de décision basée sur les données prédictives
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Graphique 1: Courbe de prévision */}
                        <Card
                            className="shadow-sm overflow-hidden relative"
                            style={{
                                backgroundColor: '#FFFFFF',
                                borderColor: '#3A5F7D',
                                borderWidth: '1px'
                            }}
                        >
                            <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px] z-10 flex items-center justify-center">
                                <div className="text-center px-6">
                                    <p className="text-sm font-semibold mb-1" style={{ color: '#2E8B57' }}>
                                        Données prédictives en cours de calcul
                                    </p>
                                    <p className="text-xs" style={{ color: '#9AA5B1' }}>
                                        Modèle d'apprentissage en phase d'entraînement
                                    </p>
                                </div>
                            </div>
                            <CardHeader className="pb-4" style={{ borderBottom: '1px solid #D1D9E0' }}>
                                <CardTitle className="text-base font-semibold" style={{ color: '#0F2A44' }}>
                                    Courbe de prévision des pannes
                                </CardTitle>
                                <CardDescription className="text-xs" style={{ color: '#5F6C7B' }}>
                                    Probabilité de défaillance sur 30 jours
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="pt-4">
                                <div
                                    className="h-64 rounded flex items-center justify-center"
                                    style={{
                                        backgroundColor: '#F4F6F8',
                                        border: '1px solid #E3E9EF'
                                    }}
                                >
                                    <div className="w-full h-full p-6 opacity-30">
                                        <svg className="w-full h-full" viewBox="0 0 400 200">
                                            <defs>
                                                <linearGradient id="grad1" x1="0%" y1="0%" x2="0%" y2="100%">
                                                    <stop offset="0%" stopColor="#2E8B57" stopOpacity="0.2" />
                                                    <stop offset="100%" stopColor="#2E8B57" stopOpacity="0" />
                                                </linearGradient>
                                            </defs>
                                            <path d="M 0,180 Q 50,170 100,150 T 200,100 T 300,60 T 400,20 L 400,200 L 0,200 Z"
                                                fill="url(#grad1)" />
                                            <path d="M 0,180 Q 50,170 100,150 T 200,100 T 300,60 T 400,20"
                                                stroke="#2E8B57"
                                                strokeWidth="2"
                                                fill="none" />
                                            <line x1="0" y1="180" x2="400" y2="180" stroke="#E3E9EF" strokeWidth="1" />
                                            <line x1="0" y1="0" x2="0" y2="200" stroke="#E3E9EF" strokeWidth="1" />
                                        </svg>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Graphique 2: Histogramme */}
                        <Card
                            className="shadow-sm overflow-hidden relative"
                            style={{
                                backgroundColor: '#FFFFFF',
                                borderColor: '#3A5F7D',
                                borderWidth: '1px'
                            }}
                        >
                            <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px] z-10 flex items-center justify-center">
                                <div className="text-center px-6">
                                    <p className="text-sm font-semibold mb-1" style={{ color: '#2E8B57' }}>
                                        Données prédictives en cours de calcul
                                    </p>
                                    <p className="text-xs" style={{ color: '#9AA5B1' }}>
                                        Analyse des historiques en cours
                                    </p>
                                </div>
                            </div>
                            <CardHeader className="pb-4" style={{ borderBottom: '1px solid #D1D9E0' }}>
                                <CardTitle className="text-base font-semibold" style={{ color: '#0F2A44' }}>
                                    Charge prévisionnelle par technicien
                                </CardTitle>
                                <CardDescription className="text-xs" style={{ color: '#5F6C7B' }}>
                                    Répartition optimale des interventions futures
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="pt-4">
                                <div
                                    className="h-64 rounded flex items-center justify-center"
                                    style={{
                                        backgroundColor: '#F4F6F8',
                                        border: '1px solid #E3E9EF'
                                    }}
                                >
                                    <div className="w-full h-full p-6 opacity-25 flex items-end justify-around gap-3">
                                        <div className="flex-1 rounded-t" style={{ height: '55%', backgroundColor: '#A0B4C8' }}></div>
                                        <div className="flex-1 rounded-t" style={{ height: '75%', backgroundColor: '#A0B4C8' }}></div>
                                        <div className="flex-1 rounded-t" style={{ height: '40%', backgroundColor: '#A0B4C8' }}></div>
                                        <div className="flex-1 rounded-t" style={{ height: '85%', backgroundColor: '#A0B4C8' }}></div>
                                        <div className="flex-1 rounded-t" style={{ height: '50%', backgroundColor: '#A0B4C8' }}></div>
                                        <div className="flex-1 rounded-t" style={{ height: '65%', backgroundColor: '#A0B4C8' }}></div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Graphique 3: Heatmap */}
                        <Card
                            className="shadow-sm overflow-hidden relative lg:col-span-2"
                            style={{
                                backgroundColor: '#FFFFFF',
                                borderColor: '#3A5F7D',
                                borderWidth: '1px'
                            }}
                        >
                            <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px] z-10 flex items-center justify-center">
                                <div className="text-center px-6">
                                    <p className="text-sm font-semibold mb-1" style={{ color: '#2E8B57' }}>
                                        Données prédictives en cours de calcul
                                    </p>
                                    <p className="text-xs" style={{ color: '#9AA5B1' }}>
                                        Cartographie des risques par zone et équipement
                                    </p>
                                </div>
                            </div>
                            <CardHeader className="pb-4" style={{ borderBottom: '1px solid #D1D9E0' }}>
                                <CardTitle className="text-base font-semibold" style={{ color: '#0F2A44' }}>
                                    Carte thermique - Zones à risque
                                </CardTitle>
                                <CardDescription className="text-xs" style={{ color: '#5F6C7B' }}>
                                    Identification géographique des équipements critiques
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="pt-4">
                                <div
                                    className="h-64 rounded flex items-center justify-center"
                                    style={{
                                        backgroundColor: '#F4F6F8',
                                        border: '1px solid #E3E9EF'
                                    }}
                                >
                                    <div className="w-full h-full p-6 opacity-20">
                                        <div className="grid grid-cols-10 gap-2 h-full">
                                            {Array.from({ length: 40 }).map((_, i) => {
                                                const opacity = Math.random() * 0.6 + 0.2;
                                                // Convert hex #A0B4C8 to RGB and apply opacity
                                                return (
                                                    <div
                                                        key={i}
                                                        className="rounded"
                                                        style={{
                                                            backgroundColor: `rgba(160, 180, 200, ${opacity})`
                                                        }}
                                                    ></div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </section>

                {/* METHODOLOGY */}
                <section className="space-y-6">
                    <Card
                        className="shadow-sm"
                        style={{
                            backgroundColor: '#FFFFFF',
                            borderColor: '#3A5F7D',
                            borderWidth: '1px'
                        }}
                    >
                        <CardHeader className="pb-4" style={{ borderBottom: '1px solid #D1D9E0' }}>
                            <CardTitle className="text-xl font-bold" style={{ color: '#0F2A44' }}>
                                Méthodologie
                            </CardTitle>
                            <CardDescription style={{ color: '#5F6C7B' }}>
                                Approche scientifique et data-driven
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="pt-6 space-y-6">
                            <p className="leading-relaxed" style={{ color: '#1E2933' }}>
                                Les modèles de prédiction s'appuieront sur les données consolidées du data warehouse
                                afin de fournir des estimations fiables et exploitables pour la prise de décision.
                            </p>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div
                                    className="p-4 rounded"
                                    style={{
                                        backgroundColor: '#F4F6F8',
                                        border: '1px solid #D1D9E0'
                                    }}
                                >
                                    <h4 className="font-semibold mb-2 text-sm" style={{ color: '#0F2A44' }}>
                                        Données historiques du data warehouse
                                    </h4>
                                    <p className="text-sm leading-relaxed" style={{ color: '#5F6C7B' }}>
                                        Analyse des interventions passées et de leurs patterns temporels pour identifier les cycles de maintenance.
                                    </p>
                                </div>

                                <div
                                    className="p-4 rounded"
                                    style={{
                                        backgroundColor: '#F4F6F8',
                                        border: '1px solid #D1D9E0'
                                    }}
                                >
                                    <h4 className="font-semibold mb-2 text-sm" style={{ color: '#0F2A44' }}>
                                        Types d'équipements
                                    </h4>
                                    <p className="text-sm leading-relaxed" style={{ color: '#5F6C7B' }}>
                                        Caractéristiques techniques et profils de défaillance spécifiques à chaque catégorie d'équipement.
                                    </p>
                                </div>

                                <div
                                    className="p-4 rounded"
                                    style={{
                                        backgroundColor: '#F4F6F8',
                                        border: '1px solid #D1D9E0'
                                    }}
                                >
                                    <h4 className="font-semibold mb-2 text-sm" style={{ color: '#0F2A44' }}>
                                        Fréquences d'interventions
                                    </h4>
                                    <p className="text-sm leading-relaxed" style={{ color: '#5F6C7B' }}>
                                        Identification des cycles et saisonnalités dans les opérations de maintenance préventive et corrective.
                                    </p>
                                </div>

                                <div
                                    className="p-4 rounded"
                                    style={{
                                        backgroundColor: '#F4F6F8',
                                        border: '1px solid #D1D9E0'
                                    }}
                                >
                                    <h4 className="font-semibold mb-2 text-sm" style={{ color: '#0F2A44' }}>
                                        Performances passées des techniciens
                                    </h4>
                                    <p className="text-sm leading-relaxed" style={{ color: '#5F6C7B' }}>
                                        Historique d'efficacité et spécialisations par type d'intervention pour optimiser l'affectation.
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </section>

                {/* ROADMAP */}
                <section className="pb-8">
                    <Card
                        className="shadow-sm"
                        style={{
                            backgroundColor: '#FFFFFF',
                            borderColor: '#3A5F7D',
                            borderWidth: '1px'
                        }}
                    >
                        <CardContent className="py-8 px-6 text-center space-y-6">
                            <div>
                                <h3 className="text-xl font-bold mb-2" style={{ color: '#0F2A44' }}>
                                    État d'avancement
                                </h3>
                                <p className="max-w-2xl mx-auto text-sm leading-relaxed" style={{ color: '#5F6C7B' }}>
                                    Notre équipe travaille activement sur l'intégration de l'intelligence artificielle
                                    pour vous offrir une aide à la décision de niveau supérieur.
                                </p>
                            </div>
                            <div className="flex flex-wrap justify-center gap-3 pt-2">
                                <div
                                    className="px-4 py-2 rounded font-medium text-sm"
                                    style={{
                                        backgroundColor: '#F4F6F8',
                                        color: '#1E2933',
                                        border: '1px solid #D1D9E0'
                                    }}
                                >
                                    ✓ Spécifications validées
                                </div>
                                <div
                                    className="px-4 py-2 rounded font-medium text-sm"
                                    style={{
                                        backgroundColor: '#F4F6F8',
                                        color: '#2E8B57',
                                        border: '1px solid #2E8B57'
                                    }}
                                >
                                    ⚡ Développement en cours
                                </div>
                                <div
                                    className="px-4 py-2 rounded font-medium text-sm"
                                    style={{
                                        backgroundColor: '#0F2A44',
                                        color: '#FFFFFF'
                                    }}
                                >
                                    Livraison prévue : Q2 2026
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </section>
            </div>
        </div>
    )
}
