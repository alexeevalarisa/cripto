"use client"

import React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Lock, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Timeline, type Era } from "@/components/crypto-time/timeline"
import { RomeEra } from "@/components/crypto-time/eras/rome-era"
import { RenaissanceEra } from "@/components/crypto-time/eras/renaissance-era"
import { WWIIEra } from "@/components/crypto-time/eras/wwii-era"
import { ModernEra } from "@/components/crypto-time/eras/modern-era"

const eraComponents: Record<Era, React.ComponentType> = {
  rome: RomeEra,
  renaissance: RenaissanceEra,
  wwii: WWIIEra,
  modern: ModernEra,
}

export default function CryptoTimePage() {
  const [selectedEra, setSelectedEra] = useState<Era>("rome")
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const EraComponent = eraComponents[selectedEra]

  return (
    <div className="min-h-screen bg-background">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Lock className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold">КриптоВремя</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </header>

      <div className="relative flex">
        {/* Mobile Sidebar Overlay */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* Sidebar */}
        <aside
          className={`
            fixed lg:sticky top-0 left-0 z-50 h-screen w-72 
            bg-sidebar border-r border-sidebar-border
            transform transition-transform duration-300 ease-in-out
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          `}
        >
          {/* Logo */}
          <div className="p-6 border-b border-sidebar-border">
            <div className="flex items-center gap-3">
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ 
                  background: "linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)"
                }}
              >
                <Shield className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-bold text-lg">КриптоВремя</h1>
                <p className="text-xs text-muted-foreground">История шифрования</p>
              </div>
            </div>
          </div>

          <Timeline 
            selectedEra={selectedEra} 
            onSelectEra={(era) => {
              setSelectedEra(era)
              setSidebarOpen(false)
            }} 
          />
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-h-screen">
          <div className="max-w-4xl mx-auto p-6 lg:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedEra}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <EraComponent />
              </motion.div>
            </AnimatePresence>

            {/* Footer */}
            <footer className="mt-12 pt-8 border-t border-border">
              <div className="text-center text-sm text-muted-foreground space-y-2">
                <p>
                  Интерактивное путешествие по истории криптографии
                </p>
                <p className="font-medium">
                  ГБОУ 1560 «Лидер»
                </p>
              </div>
            </footer>
          </div>
        </main>
      </div>
    </div>
  )
}
