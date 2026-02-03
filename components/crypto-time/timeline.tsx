"use client"

import { motion } from "framer-motion"
import { Scroll, Feather, Radio, Cpu } from "lucide-react"
import { cn } from "@/lib/utils"

export type Era = "rome" | "renaissance" | "wwii" | "modern"

interface TimelineProps {
  selectedEra: Era
  onSelectEra: (era: Era) => void
}

const eras = [
  {
    id: "rome" as Era,
    name: "Древний Рим",
    year: "50 до н.э.",
    icon: Scroll,
    color: "rome-gold",
    description: "Шифр Цезаря",
  },
  {
    id: "renaissance" as Era,
    name: "Возрождение",
    year: "1553",
    icon: Feather,
    color: "renaissance-emerald",
    description: "Шифр Виженера",
  },
  {
    id: "wwii" as Era,
    name: "Вторая мировая",
    year: "1940",
    icon: Radio,
    color: "wwii-red",
    description: "Машина Энигма",
  },
  {
    id: "modern" as Era,
    name: "Современность",
    year: "2000+",
    icon: Cpu,
    color: "modern-cyan",
    description: "AES и хеширование",
  },
]

export function Timeline({ selectedEra, onSelectEra }: TimelineProps) {
  return (
    <div className="flex flex-col h-full py-8 px-4">
      <div className="mb-8">
        <h2 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">
          Машина времени
        </h2>
        <div className="h-px bg-border" />
      </div>

      <div className="relative flex-1">
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />

        <div className="space-y-2">
          {eras.map((era, index) => {
            const Icon = era.icon
            const isSelected = selectedEra === era.id

            return (
              <motion.button
                key={era.id}
                onClick={() => onSelectEra(era.id)}
                className={cn(
                  "relative w-full flex items-start gap-4 p-3 rounded-lg transition-all text-left",
                  isSelected
                    ? `bg-${era.color}/10 border border-${era.color}/30`
                    : "hover:bg-secondary/50"
                )}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Icon circle */}
                <div
                  className={cn(
                    "relative z-10 w-6 h-6 rounded-full flex items-center justify-center transition-all",
                    isSelected
                      ? `bg-${era.color} text-background`
                      : "bg-secondary text-muted-foreground"
                  )}
                  style={isSelected ? {
                    backgroundColor: `var(--${era.color})`
                  } : {}}
                >
                  <Icon className="w-3 h-3" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "font-mono text-xs",
                        isSelected ? `text-${era.color}` : "text-muted-foreground"
                      )}
                      style={isSelected ? { color: `var(--${era.color})` } : {}}
                    >
                      {era.year}
                    </span>
                  </div>
                  <h3
                    className={cn(
                      "font-semibold text-sm truncate",
                      isSelected ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {era.name}
                  </h3>
                  <p className="text-xs text-muted-foreground truncate">
                    {era.description}
                  </p>
                </div>

                {/* Active indicator */}
                {isSelected && (
                  <motion.div
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-l-full"
                    style={{ backgroundColor: `var(--${era.color})` }}
                    layoutId="activeIndicator"
                  />
                )}
              </motion.button>
            )
          })}
        </div>
      </div>

      <div className="mt-auto pt-8 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          Выберите эпоху для начала
        </p>
      </div>
    </div>
  )
}
