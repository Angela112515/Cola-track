"use client"

import React, { createContext, useContext, useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { authApi } from "@/lib/api"

interface User {
    username: string
    role: "technician" | "manager"
}

interface AuthContextType {
    user: User | null
    login: (username: string, role: string, token: string) => void
    logout: () => void
    isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const router = useRouter()
    const pathname = usePathname()

    useEffect(() => {
        // Initialize from local storage
        const token = localStorage.getItem("token")
        const role = localStorage.getItem("role") as "technician" | "manager"
        const username = localStorage.getItem("username")

        if (token && role && username) {
            setUser({ username, role })
        }
        setIsLoading(false)
    }, [])

    const login = (username: string, role: string, token: string) => {
        localStorage.setItem("token", token)
        localStorage.setItem("role", role)
        localStorage.setItem("username", username)
        setUser({ username, role: role as "technician" | "manager" })
        router.push("/dashboard")
    }

    const logout = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("role")
        localStorage.removeItem("username")
        setUser(null)
        router.push("/")
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider")
    }
    return context
}
