"use client"

import { useState, useEffect, useRef, useMemo } from "react"
import { motion } from "framer-motion"
import { Cpu, Copy, Check } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { simulateHash } from "@/lib/ciphers"
import { ChallengeCard } from "../challenge-card"

const ACCENT_COLOR = "var(--modern-cyan)"

function MatrixRain({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const chars = "01アイウエオカキクケコサシスセソ"
    const fontSize = 14
    const columns = Math.floor(canvas.width / fontSize)
    const drops: number[] = Array(columns).fill(1)

    let animationId: number

    const draw = () => {
      ctx.fillStyle = "rgba(10, 8, 20, 0.05)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.fillStyle = active ? "#22d3ee" : "#334155"
      ctx.font = `${fontSize}px monospace`

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)]
        ctx.fillText(char, i * fontSize, drops[i] * fontSize)

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i]++
      }

      animationId = requestAnimationFrame(draw)
    }

    if (active) {
      draw()
    }

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [active])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-30"
    />
  )
}

export function ModernEra() {
  const [plaintext, setPlaintext] = useState("password123")
  const [copied, setCopied] = useState(false)
  const [isHashing, setIsHashing] = useState(false)
  const [displayedHash, setDisplayedHash] = useState("")

  const hash = useMemo(() => simulateHash(plaintext), [plaintext])

  // Animate hash generation
  useEffect(() => {
    if (!hash) {
      setDisplayedHash("")
      return
    }

    setIsHashing(true)
    let index = 0
    const interval = setInterval(() => {
      if (index <= hash.length) {
        setDisplayedHash(hash.slice(0, index) + "█".repeat(Math.min(8, hash.length - index)))
        index += 2
      } else {
        setDisplayedHash(hash)
        setIsHashing(false)
        clearInterval(interval)
      }
    }, 30)

    return () => clearInterval(interval)
  }, [hash])

  const handleCopy = () => {
    navigator.clipboard.writeText(hash)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <div className="flex items-center gap-3">
          <div 
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `color-mix(in oklch, ${ACCENT_COLOR} 20%, transparent)` }}
          >
            <Cpu className="w-6 h-6" style={{ color: ACCENT_COLOR }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-balance">Современная эпоха</h1>
            <p className="text-muted-foreground text-sm">2000+ - AES и хеширование</p>
          </div>
        </div>
      </motion.div>

      {/* History Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="border-modern-cyan/20">
          <CardContent className="p-6">
            <p className="text-muted-foreground leading-relaxed">
              Современная криптография основана на <span className="font-bold text-foreground">математической сложности</span>. 
              Хеш-функции вроде SHA-256 создают односторонние преобразования - легко вычислить, но практически 
              невозможно обратить. <span className="font-bold text-foreground">Шифрование AES</span> защищает 
              всё от банковских операций до мессенджеров.
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Detailed Explanation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-lg" style={{ color: ACCENT_COLOR }}>Что такое хеширование</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <h4 className="font-semibold">Принцип работы:</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Хеш-функция - это <span className="font-bold text-foreground">односторонняя функция</span>. 
                Она превращает любые данные (текст, файл, пароль) в строку <span className="font-bold text-foreground">фиксированной длины</span>, 
                и этот процесс <span className="font-bold text-foreground">невозможно обратить</span>.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-secondary/50 space-y-3">
              <h4 className="font-semibold text-sm">Главное отличие от шифрования:</h4>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-3 rounded bg-background">
                  <p className="font-bold mb-1">Шифрование</p>
                  <p className="text-muted-foreground">Можно расшифровать обратно (если есть ключ)</p>
                  <p className="font-mono mt-1">Текст → Шифр → Текст</p>
                </div>
                <div className="p-3 rounded bg-background">
                  <p className="font-bold mb-1" style={{ color: ACCENT_COLOR }}>Хеширование</p>
                  <p className="text-muted-foreground">Нельзя восстановить исходные данные!</p>
                  <p className="font-mono mt-1">Текст → Хеш → ???</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-secondary/50 space-y-3">
              <h4 className="font-semibold text-sm">Три главных свойства хеша:</h4>
              <ul className="text-xs text-muted-foreground space-y-2">
                <li className="flex items-start gap-2">
                  <span style={{ color: ACCENT_COLOR }}>1.</span>
                  <span><span className="font-bold">Детерминированность:</span> одни и те же данные ВСЕГДА дают одинаковый хеш</span>
                </li>
                <li className="flex items-start gap-2">
                  <span style={{ color: ACCENT_COLOR }}>2.</span>
                  <span><span className="font-bold">Односторонность:</span> нельзя "расхешировать" данные обратно</span>
                </li>
                <li className="flex items-start gap-2">
                  <span style={{ color: ACCENT_COLOR }}>3.</span>
                  <span><span className="font-bold">Лавинный эффект:</span> изменение 1 символа полностью меняет весь хеш</span>
                </li>
              </ul>
              <div className="font-mono text-xs mt-2 space-y-1">
                <p>"привет" → <span style={{ color: ACCENT_COLOR }}>a7b9c3d4e5f6...</span></p>
                <p>"Привет" → <span style={{ color: ACCENT_COLOR }}>8f2e1a0b3c4d...</span> (совершенно другой!)</p>
                <p>"привет " → <span style={{ color: ACCENT_COLOR }}>1d2e3f4a5b6c...</span> (добавили пробел - всё изменилось!)</p>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-secondary/50 space-y-3">
              <h4 className="font-semibold text-sm">Где используется хеширование:</h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li><span className="font-bold">Хранение паролей:</span> сайты хранят не пароли, а их хеши</li>
                <li><span className="font-bold">Проверка целостности:</span> скачали файл? Сравните хеш с оригиналом</li>
                <li><span className="font-bold">Блокчейн:</span> криптовалюты построены на хешах</li>
                <li><span className="font-bold">Цифровые подписи:</span> подтверждение авторства документов</li>
              </ul>
            </div>

            <div className="p-4 rounded-lg border border-border space-y-2">
              <h4 className="font-semibold text-sm">Как работает код (упрощённо):</h4>
              <div className="font-mono text-xs bg-background p-3 rounded overflow-x-auto">
                <pre className="text-muted-foreground">{`// Проходим по каждому символу
for (символ of текст) {
  код = символ.charCodeAt()  // число
  
  // "Магическая" формула перемешивания
  хеш = ((хеш << 5) - хеш) + код
}

// Превращаем число в 64 hex-символа
return хеш.toString(16).padStart(64, '0')`}</pre>
              </div>
              <p className="text-xs text-muted-foreground">
                Это упрощённая симуляция. Настоящий SHA-256 использует сложные битовые операции и занимает сотни строк кода!
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Interactive Demo */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Генератор хешей
              <span 
                className="text-xs font-normal px-2 py-1 rounded-full"
                style={{ 
                  backgroundColor: `color-mix(in oklch, ${ACCENT_COLOR} 20%, transparent)`,
                  color: ACCENT_COLOR
                }}
              >
                Симуляция
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Input */}
            <div className="space-y-2">
              <Label htmlFor="plaintext">Входные данные</Label>
              <Input
                id="plaintext"
                value={plaintext}
                onChange={(e) => setPlaintext(e.target.value)}
                placeholder="Введите текст для хеширования..."
                className="font-mono"
              />
            </div>

            {/* Visual Process */}
            <div className="relative rounded-lg overflow-hidden h-48">
              <MatrixRain active={isHashing} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4 z-10">
                  <div className="flex items-center gap-3 justify-center">
                    <motion.div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: ACCENT_COLOR }}
                      animate={isHashing ? {
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 1, 0.5]
                      } : { scale: 1, opacity: 1 }}
                      transition={{ repeat: isHashing ? Infinity : 0, duration: 0.5 }}
                    />
                    <span className="font-mono text-sm text-muted-foreground">
                      {isHashing ? "ХЕШИРОВАНИЕ..." : "ГОТОВО"}
                    </span>
                  </div>
                  <p 
                    className="text-xs font-mono px-4 py-2 rounded bg-background/80"
                    style={{ color: ACCENT_COLOR }}
                  >
                    {"SHA-256 (Симуляция)"}
                  </p>
                </div>
              </div>
            </div>

            {/* Result */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Результат хеширования</Label>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCopy}
                  className="h-8"
                >
                  {copied ? (
                    <Check className="w-4 h-4 mr-1" style={{ color: ACCENT_COLOR }} />
                  ) : (
                    <Copy className="w-4 h-4 mr-1" />
                  )}
                  {copied ? "Скопировано!" : "Копировать"}
                </Button>
              </div>
              <div 
                className="p-4 rounded-lg font-mono text-xs break-all leading-relaxed"
                style={{ 
                  backgroundColor: `color-mix(in oklch, ${ACCENT_COLOR} 10%, transparent)`,
                  color: ACCENT_COLOR
                }}
              >
                {displayedHash || "Введите текст для генерации хеша..."}
              </div>
            </div>

            {/* Info */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
              <div className="text-center p-3 rounded-lg bg-secondary/50">
                <p className="text-2xl font-bold">{hash.length}</p>
                <p className="text-xs text-muted-foreground">Символов</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-secondary/50">
                <p className="text-2xl font-bold">{hash.length * 4}</p>
                <p className="text-xs text-muted-foreground">Бит</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Key Concepts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Ключевые концепции</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div 
              className="p-4 rounded-lg border"
              style={{ borderColor: `color-mix(in oklch, ${ACCENT_COLOR} 30%, transparent)` }}
            >
              <h4 className="font-semibold mb-2">Односторонняя функция</h4>
              <p className="text-sm text-muted-foreground">
                Хеш-функции спроектированы как необратимые. Невозможно восстановить 
                исходные данные по хеш-значению.
              </p>
            </div>
            <div 
              className="p-4 rounded-lg border"
              style={{ borderColor: `color-mix(in oklch, ${ACCENT_COLOR} 30%, transparent)` }}
            >
              <h4 className="font-semibold mb-2">Детерминированность</h4>
              <p className="text-sm text-muted-foreground">
                Одни и те же данные всегда дают одинаковый хеш. Измените один символ - 
                и весь хеш изменится кардинально.
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Challenge Explanation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-lg" style={{ color: ACCENT_COLOR }}>Как "взламывают" хеши</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Хеш нельзя расшифровать математически. Но можно <span className="font-bold text-foreground">угадать</span> исходные данные!
            </p>
            <div className="p-4 rounded-lg bg-secondary/50 space-y-2">
              <p className="text-sm font-semibold">Методы "взлома" хешей:</p>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li><span className="font-bold">Словарная атака:</span> пробуем популярные пароли (password, 123456, qwerty...)</li>
                <li><span className="font-bold">Радужные таблицы:</span> заранее вычисленные хеши миллионов паролей</li>
                <li><span className="font-bold">Брутфорс:</span> перебор всех возможных комбинаций (очень долго!)</li>
              </ul>
            </div>
            <div className="p-4 rounded-lg bg-secondary/50 space-y-2">
              <p className="text-sm font-semibold">Интересный факт:</p>
              <p className="text-xs text-muted-foreground">
                Хеш <span className="font-mono">5E884898DA28...</span> - это SHA-256 хеш слова "password". 
                Он есть в каждой базе утёкших паролей! Поэтому никогда не используйте простые пароли.
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="font-bold">Подсказка к заданию:</span> Какой самый распространённый пароль из 8 букв, 
              который люди используют, когда их просят придумать пароль?
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Challenge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <ChallengeCard
          encryptedMessage="5E884898DA28..."
          hint="Это SHA-256 хеш самого популярного пароля в мире. 8 букв, по-английски. Начинается на P..."
          correctAnswer="PASSWORD"
          accentColor={ACCENT_COLOR}
          eraName="Современность"
        />
      </motion.div>
    </div>
  )
}
