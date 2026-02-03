"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Lock, Unlock, Trophy, RotateCcw } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import confetti from "canvas-confetti"

interface ChallengeCardProps {
  encryptedMessage: string
  hint: string
  correctAnswer: string
  accentColor: string
  eraName: string
}

export function ChallengeCard({
  encryptedMessage,
  hint,
  correctAnswer,
  accentColor,
  eraName,
}: ChallengeCardProps) {
  const [answer, setAnswer] = useState("")
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [attempts, setAttempts] = useState(0)

  const handleCheck = () => {
    const normalizedAnswer = answer.trim().toUpperCase()
    const normalizedCorrect = correctAnswer.trim().toUpperCase()
    
    if (normalizedAnswer === normalizedCorrect) {
      setIsCorrect(true)
      // Trigger confetti!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: [accentColor, '#ffffff', '#ffd700'],
      })
      // Second burst
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: [accentColor, '#ffffff'],
        })
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: [accentColor, '#ffffff'],
        })
      }, 200)
    } else {
      setIsCorrect(false)
      setAttempts(prev => prev + 1)
    }
  }

  const handleReset = () => {
    setAnswer("")
    setIsCorrect(null)
  }

  return (
    <Card 
      className="border-2 overflow-hidden"
      style={{ borderColor: `color-mix(in oklch, ${accentColor} 30%, transparent)` }}
    >
      <CardHeader className="pb-4">
        <div className="flex items-center gap-3">
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `color-mix(in oklch, ${accentColor} 20%, transparent)` }}
          >
            {isCorrect ? (
              <Trophy className="w-5 h-5" style={{ color: accentColor }} />
            ) : (
              <Lock className="w-5 h-5" style={{ color: accentColor }} />
            )}
          </div>
          <div>
            <CardTitle className="text-lg">Взломай код</CardTitle>
            <p className="text-xs text-muted-foreground font-mono">Задание: {eraName}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Encrypted message display */}
        <div 
          className="p-4 rounded-lg font-mono text-center"
          style={{ backgroundColor: `color-mix(in oklch, ${accentColor} 10%, transparent)` }}
        >
          <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">
            Зашифрованное сообщение
          </p>
          <p 
            className="text-xl font-bold tracking-widest"
            style={{ color: accentColor }}
          >
            {encryptedMessage}
          </p>
        </div>

        {/* Hint */}
        <div className="p-3 rounded-lg bg-secondary/50 space-y-2">
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2 py-1 rounded bg-secondary font-mono font-bold" style={{ color: accentColor }}>ПОДСКАЗКА</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{hint}</p>
        </div>

        {/* Instructions */}
        <div className="text-xs text-muted-foreground p-2 rounded bg-secondary/30">
          <span className="font-bold">Как отвечать:</span> Введите расшифрованное сообщение ЗАГЛАВНЫМИ буквами и нажмите кнопку или Enter.
        </div>

        <AnimatePresence mode="wait">
          {isCorrect ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="space-y-4"
            >
              <div 
                className="p-4 rounded-lg text-center"
                style={{ backgroundColor: `color-mix(in oklch, ${accentColor} 20%, transparent)` }}
              >
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Unlock className="w-5 h-5" style={{ color: accentColor }} />
                  <span className="font-bold" style={{ color: accentColor }}>
                    РАСШИФРОВАНО!
                  </span>
                </div>
                <p className="text-lg font-bold">{correctAnswer}</p>
              </div>
              <Button 
                variant="outline" 
                className="w-full bg-transparent"
                onClick={handleReset}
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Попробовать снова
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="input"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-3"
            >
              <div>
                <Input
                  placeholder="Введите расшифрованное сообщение..."
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
                  className="font-mono uppercase tracking-wider"
                  style={isCorrect === false ? { borderColor: 'var(--destructive)' } : {}}
                />
                {isCorrect === false && (
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-xs text-destructive mt-1"
                  >
                    Не совсем! Попробуйте ещё. (Попыток: {attempts})
                  </motion.p>
                )}
              </div>
              <Button 
                className="w-full font-semibold"
                style={{ 
                  backgroundColor: accentColor,
                  color: 'var(--background)'
                }}
                onClick={handleCheck}
              >
                <Lock className="w-4 h-4 mr-2" />
                Расшифровать
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  )
}
