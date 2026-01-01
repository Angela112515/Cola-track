"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Search, Send, User, MoreVertical, Phone, Video } from "lucide-react"
import { cn } from "@/lib/utils"

const conversations = [
    { id: 1, name: "Équipe Maintenance", lastMessage: "Intervention terminée sur L1", time: "10:30", unread: 2, active: true },
    { id: 2, name: "Jean Dupont", lastMessage: "Peux-tu vérifier le capteur ?", time: "09:15", unread: 0, active: false },
    { id: 3, name: "Support Technique", lastMessage: "Ticket #4582 résolu", time: "Hier", unread: 0, active: false },
    { id: 4, name: "Alertes Système", lastMessage: "Nouvelle anomalie détectée", time: "Hier", unread: 5, active: false },
]

const messages = [
    { id: 1, sender: "Jean Dupont", content: "Salut, on a une alerte sur le compresseur B.", time: "10:00", isMe: false },
    { id: 2, sender: "Moi", content: "Je vois ça. Je regarde les logs.", time: "10:05", isMe: true },
    { id: 3, sender: "Jean Dupont", content: "Ça semble être une surchauffe.", time: "10:06", isMe: false },
    { id: 4, sender: "Moi", content: "Confirmé. J'envoie une équipe.", time: "10:10", isMe: true },
    { id: 5, sender: "Système", content: "Intervention planifiée pour 14:00", time: "10:12", isMe: false, isSystem: true },
]

export default function ChatPage() {
    const [activeConversation, setActiveConversation] = useState(1)

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col md:flex-row gap-4">
            {/* Sidebar List */}
            <Card className="w-full md:w-80 flex flex-col">
                <div className="p-4 border-b border-gray-100">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
                        <Input placeholder="Rechercher..." className="pl-9 bg-gray-50" />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {conversations.map((conv) => (
                        <div
                            key={conv.id}
                            className={cn(
                                "p-4 flex items-center space-x-4 cursor-pointer hover:bg-gray-50 transition-colors border-b border-gray-50",
                                activeConversation === conv.id ? "bg-primary/5 border-l-4 border-l-primary" : ""
                            )}
                            onClick={() => setActiveConversation(conv.id)}
                        >
                            <div className="relative">
                                <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-medium">
                                    {conv.name.charAt(0)}
                                </div>
                                {conv.active && (
                                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-white" />
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-baseline">
                                    <p className="text-sm font-medium text-gray-900 truncate">{conv.name}</p>
                                    <span className="text-xs text-gray-400">{conv.time}</span>
                                </div>
                                <p className="text-sm text-gray-500 truncate">{conv.lastMessage}</p>
                            </div>
                            {conv.unread > 0 && (
                                <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-primary text-xs font-medium text-white">
                                    {conv.unread}
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </Card>

            {/* Chat Area */}
            <Card className="flex-1 flex flex-col">
                <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-medium">
                            E
                        </div>
                        <div>
                            <h3 className="font-medium">Équipe Maintenance</h3>
                            <p className="text-xs text-green-500 flex items-center">
                                <span className="h-2 w-2 rounded-full bg-green-500 mr-1" /> En ligne
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="icon"><Phone className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon"><Video className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={cn(
                                "flex w-full",
                                msg.isSystem ? "justify-center" : msg.isMe ? "justify-end" : "justify-start"
                            )}
                        >
                            {msg.isSystem ? (
                                <span className="bg-gray-100 text-gray-500 text-xs px-3 py-1 rounded-full">
                                    {msg.content}
                                </span>
                            ) : (
                                <div
                                    className={cn(
                                        "max-w-[70%] rounded-2xl px-4 py-2 text-sm",
                                        msg.isMe
                                            ? "bg-primary text-white rounded-br-none"
                                            : "bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-sm"
                                    )}
                                >
                                    <p>{msg.content}</p>
                                    <p className={cn("text-[10px] mt-1 text-right", msg.isMe ? "text-white/70" : "text-gray-400")}>
                                        {msg.time}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="p-4 border-t border-gray-100 bg-white rounded-b-xl">
                    <form className="flex items-center space-x-2" onSubmit={(e) => e.preventDefault()}>
                        <Input placeholder="Écrivez votre message..." className="flex-1 bg-gray-50 border-none focus-visible:ring-1" />
                        <Button type="submit" size="icon" className="bg-primary hover:bg-primary/90 text-white">
                            <Send className="h-4 w-4" />
                        </Button>
                    </form>
                </div>
            </Card>
        </div>
    )
}
