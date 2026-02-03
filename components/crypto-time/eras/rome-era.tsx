"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import { Scroll, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { caesarEncrypt } from "@/lib/ciphers"
import { ChallengeCard } from "../challenge-card"

const ACCENT_COLOR = "var(--rome-gold)"
const ALPHABET = "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ"

export function RomeEra() {
  const [plaintext, setPlaintext] = useState("ПРИВЕТ МИР")
  const [shift, setShift] = useState(3)

  const encrypted = useMemo(() => caesarEncrypt(plaintext, shift), [plaintext, shift])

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
            <Scroll className="w-6 h-6" style={{ color: ACCENT_COLOR }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-balance">Древний Рим</h1>
            <p className="text-muted-foreground text-sm">50 до н.э. - Шифр Цезаря</p>
          </div>
        </div>
      </motion.div>

      {/* History Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="border-rome-gold/20">
          <CardContent className="p-6">
            <p className="text-muted-foreground leading-relaxed">
              <span className="font-bold text-foreground">Юлий Цезарь</span> использовал этот шифр для защиты 
              военных секретов. Каждая буква сдвигается на фиксированное число позиций - просто, но эффективно для своего времени. 
              Шифр носит его имя по сей день.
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
            <CardTitle className="text-lg" style={{ color: ACCENT_COLOR }}>Как работает шифр Цезаря</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <h4 className="font-semibold">Принцип работы:</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Шифр Цезаря - это <span className="font-bold text-foreground">шифр подстановки со сдвигом</span>. 
                Каждая буква исходного текста заменяется на букву, находящуюся на фиксированное число позиций дальше в алфавите.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-secondary/50 space-y-3">
              <h4 className="font-semibold text-sm">Пример с сдвигом 3:</h4>
              <div className="font-mono text-xs space-y-1">
                <p><span className="text-muted-foreground">Исходный:</span> А Б В Г Д Е Ё Ж З И...</p>
                <p><span style={{ color: ACCENT_COLOR }}>Сдвинутый:</span> Г Д Е Ё Ж З И Й К Л...</p>
              </div>
              <p className="text-xs text-muted-foreground">
                А превращается в Г, Б в Д, В в Е и так далее. После Я идём в начало алфавита.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-secondary/50 space-y-3">
              <h4 className="font-semibold text-sm">Шифруем слово "ПРИВЕТ" (сдвиг 3):</h4>
              <div className="font-mono text-xs space-y-1">
                <p>П (позиция 16) + 3 = <span style={{ color: ACCENT_COLOR }}>Т</span> (позиция 19)</p>
                <p>Р (позиция 17) + 3 = <span style={{ color: ACCENT_COLOR }}>У</span> (позиция 20)</p>
                <p>И (позиция 9) + 3 = <span style={{ color: ACCENT_COLOR }}>Л</span> (позиция 12)</p>
                <p>В (позиция 2) + 3 = <span style={{ color: ACCENT_COLOR }}>Е</span> (позиция 5)</p>
                <p>Е (позиция 5) + 3 = <span style={{ color: ACCENT_COLOR }}>З</span> (позиция 8)</p>
                <p>Т (позиция 19) + 3 = <span style={{ color: ACCENT_COLOR }}>Х</span> (позиция 22)</p>
              </div>
              <p className="text-sm font-bold mt-2">Результат: ПРИВЕТ → <span style={{ color: ACCENT_COLOR }}>ТУЛЕЗХ</span></p>
            </div>

            <div className="p-4 rounded-lg border border-border space-y-2">
              <h4 className="font-semibold text-sm">Как работает код:</h4>
              <div className="font-mono text-xs bg-background p-3 rounded overflow-x-auto">
                <pre className="text-muted-foreground">{`// Находим позицию буквы в алфавите
позиция = АЛФАВИТ.indexOf(буква)

// Сдвигаем и возвращаемся в начало если вышли за край
новая_позиция = (позиция + сдвиг) % 33

// Берём букву по новой позиции
результат = АЛФАВИТ[новая_позиция]`}</pre>
              </div>
              <p className="text-xs text-muted-foreground">
                Символ <span className="font-mono">% 33</span> - это остаток от деления. Если позиция больше 32, 
                мы "заворачиваемся" в начало алфавита.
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
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span>Интерактивный шифр</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Input */}
            <div className="space-y-2">
              <Label htmlFor="plaintext">Ваше сообщение</Label>
              <Input
                id="plaintext"
                value={plaintext}
                onChange={(e) => setPlaintext(e.target.value.toUpperCase().replace(/[^А-ЯЁ ]/gi, ''))}
                placeholder="Введите текст для шифрования..."
                className="font-mono uppercase tracking-wider"
              />
            </div>

            {/* Shift Control */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Величина сдвига</Label>
                <span 
                  className="font-mono font-bold text-lg"
                  style={{ color: ACCENT_COLOR }}
                >
                  {shift}
                </span>
              </div>
              <Slider
                value={[shift]}
                onValueChange={(v) => setShift(v[0])}
                min={1}
                max={32}
                step={1}
                className="py-2"
              />
            </div>

            {/* Alphabet Visualization */}
            <div className="space-y-3">
              <Label>Визуализация сдвига алфавита</Label>
              <div className="relative p-4 rounded-lg bg-secondary/50 overflow-hidden">
                {/* Original alphabet */}
                <div className="flex justify-center gap-0.5 mb-2">
                  {ALPHABET.split("").map((letter, i) => (
                    <motion.span
                      key={`orig-${letter}`}
                      className="w-6 h-8 flex items-center justify-center text-xs font-mono text-muted-foreground"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.02 }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </div>
                
                {/* Arrows */}
                <div className="flex justify-center gap-0.5 mb-2">
                  {ALPHABET.split("").map((_, i) => (
                    <motion.div
                      key={`arrow-${i}`}
                      className="w-6 h-4 flex items-center justify-center text-muted-foreground/50"
                    >
                      <ArrowRight className="w-3 h-3 rotate-90" />
                    </motion.div>
                  ))}
                </div>

                {/* Shifted alphabet */}
                <div className="flex justify-center gap-0.5">
                  {ALPHABET.split("").map((_, i) => {
                    const shiftedChar = ALPHABET[(i + shift) % 33]
                    return (
                      <motion.span
                        key={`shift-${i}`}
                        className="w-6 h-8 flex items-center justify-center text-xs font-mono font-bold rounded"
                        style={{ 
                          color: ACCENT_COLOR,
                          backgroundColor: `color-mix(in oklch, ${ACCENT_COLOR} 20%, transparent)`
                        }}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.02 + 0.3 }}
                      >
                        {shiftedChar}
                      </motion.span>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Result */}
            <div className="space-y-2">
              <Label>Результат шифрования</Label>
              <div 
                className="p-4 rounded-lg font-mono text-lg tracking-widest text-center font-bold"
                style={{ 
                  backgroundColor: `color-mix(in oklch, ${ACCENT_COLOR} 15%, transparent)`,
                  color: ACCENT_COLOR
                }}
              >
                {encrypted || "..."}
              </div>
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
            <CardTitle className="text-lg" style={{ color: ACCENT_COLOR }}>Как решать задание</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Чтобы расшифровать сообщение, нужно сдвинуть буквы <span className="font-bold text-foreground">назад</span> (в обратную сторону).
            </p>
            <div className="p-4 rounded-lg bg-secondary/50 space-y-2">
              <p className="text-sm font-semibold">Алгоритм расшифровки:</p>
              <ol className="text-xs text-muted-foreground space-y-1 list-decimal list-inside">
                <li>Возьмите зашифрованную букву</li>
                <li>Найдите её позицию в алфавите</li>
                <li>Отнимите величину сдвига (3 для классического шифра Цезаря)</li>
                <li>Если получилось отрицательное число, прибавьте 33</li>
                <li>Найдите букву по новой позиции</li>
              </ol>
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="font-bold">Совет:</span> Используйте симулятор выше! Попробуйте разные значения сдвига, 
              пока не увидите осмысленное слово.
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
          encryptedMessage="ТУЛЕЗХ ПЛУ"
          hint="Сдвиг 3 (любимый сдвиг Цезаря). Чтобы расшифровать, сдвиньте буквы НАЗАД на 3 позиции: Т→П, У→Р, Л→И..."
          correctAnswer="ПРИВЕТ МИР"
          accentColor={ACCENT_COLOR}
          eraName="Древний Рим"
        />
      </motion.div>
    </div>
  )
}
