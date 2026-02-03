"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import { Feather } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { vigenereEncrypt } from "@/lib/ciphers"
import { ChallengeCard } from "../challenge-card"

const ACCENT_COLOR = "var(--renaissance-emerald)"
const RU_UPPER = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'

export function RenaissanceEra() {
  const [plaintext, setPlaintext] = useState("СЕКРЕТНОЕ СООБЩЕНИЕ")
  const [keyword, setKeyword] = useState("КЛЮЧ")

  const encrypted = useMemo(() => vigenereEncrypt(plaintext, keyword), [plaintext, keyword])

  // Calculate the repeated key for visualization
  const expandedKey = useMemo(() => {
    if (!keyword) return ""
    const cleanPlain = plaintext.split('').filter(c => RU_UPPER.includes(c)).join('')
    const cleanKey = keyword.toUpperCase().split('').filter(c => RU_UPPER.includes(c)).join('')
    if (!cleanKey) return ""
    return Array.from({ length: cleanPlain.length }, (_, i) => 
      cleanKey[i % cleanKey.length]
    ).join("")
  }, [plaintext, keyword])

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
            <Feather className="w-6 h-6" style={{ color: ACCENT_COLOR }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-balance">Эпоха Возрождения</h1>
            <p className="text-muted-foreground text-sm">1553 - Шифр Виженера</p>
          </div>
        </div>
      </motion.div>

      {/* History Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="border-renaissance-emerald/20">
          <CardContent className="p-6">
            <p className="text-muted-foreground leading-relaxed">
              <span className="font-bold text-foreground">Джован Баттиста Белласо</span> изобрёл этот шифр, 
              который позже ошибочно приписали Блезу де Виженеру. Считался невзламываемым 300 лет - 
              получив прозвище {"\"le chiffre indechiffrable\""} (нерасшифровываемый шифр).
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
            <CardTitle className="text-lg" style={{ color: ACCENT_COLOR }}>Как работает шифр Виженера</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <h4 className="font-semibold">Принцип работы:</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Шифр Виженера - это <span className="font-bold text-foreground">полиалфавитный шифр</span>. 
                В отличие от шифра Цезаря, здесь используется <span className="font-bold text-foreground">ключевое слово</span>, 
                и каждая буква шифруется с разным сдвигом!
              </p>
            </div>

            <div className="p-4 rounded-lg bg-secondary/50 space-y-3">
              <h4 className="font-semibold text-sm">Почему это сильнее Цезаря?</h4>
              <p className="text-xs text-muted-foreground">
                В шифре Цезаря буква А <span className="font-bold">всегда</span> превращается в одну и ту же букву. 
                В Виженере одна и та же буква может стать <span className="font-bold">разными</span> буквами в зависимости от позиции!
              </p>
              <div className="font-mono text-xs mt-2">
                <p><span className="text-muted-foreground">Текст:</span>  М А М А</p>
                <p><span className="text-muted-foreground">Ключ:</span>  К Л Ю Ч</p>
                <p><span style={{ color: ACCENT_COLOR }}>Шифр:</span>  Ц М Й Щ</p>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Обе буквы М превратились в разные буквы (Ц и Й), обе А тоже разные (М и Щ)!
              </p>
            </div>

            <div className="p-4 rounded-lg bg-secondary/50 space-y-3">
              <h4 className="font-semibold text-sm">Пошаговый пример: "ПРИВЕТ" с ключом "КЛЮЧ"</h4>
              <div className="overflow-x-auto">
                <table className="font-mono text-xs w-full">
                  <thead>
                    <tr className="text-muted-foreground">
                      <th className="text-left pr-4">Буква</th>
                      <th className="text-left pr-4">Ключ</th>
                      <th className="text-left pr-4">Расчёт</th>
                      <th className="text-left">Результат</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>П (16)</td><td>К (11)</td><td>(16+11) % 33 = 27</td><td style={{ color: ACCENT_COLOR }}>Ц</td></tr>
                    <tr><td>Р (17)</td><td>Л (12)</td><td>(17+12) % 33 = 29</td><td style={{ color: ACCENT_COLOR }}>Ъ</td></tr>
                    <tr><td>И (9)</td><td>Ю (32)</td><td>(9+32) % 33 = 8</td><td style={{ color: ACCENT_COLOR }}>Б</td></tr>
                    <tr><td>В (2)</td><td>Ч (24)</td><td>(2+24) % 33 = 26</td><td style={{ color: ACCENT_COLOR }}>Ф</td></tr>
                    <tr><td>Е (5)</td><td>К (11)</td><td>(5+11) % 33 = 16</td><td style={{ color: ACCENT_COLOR }}>Й</td></tr>
                    <tr><td>Т (19)</td><td>Л (12)</td><td>(19+12) % 33 = 31</td><td style={{ color: ACCENT_COLOR }}>Ш</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="text-sm font-bold mt-2">Результат: ПРИВЕТ → <span style={{ color: ACCENT_COLOR }}>ЦЪБФЙШ</span></p>
            </div>

            <div className="p-4 rounded-lg border border-border space-y-2">
              <h4 className="font-semibold text-sm">Как работает код:</h4>
              <div className="font-mono text-xs bg-background p-3 rounded overflow-x-auto">
                <pre className="text-muted-foreground">{`// Ключ повторяется циклически
ключ = "КЛЮЧ" → "КЛЮЧКЛЮЧ..."

// Для каждой буквы текста:
позиция_буквы = АЛФАВИТ.indexOf(буква)
позиция_ключа = АЛФАВИТ.indexOf(ключ[i])

// Складываем позиции
результат = (позиция_буквы + позиция_ключа) % 33`}</pre>
              </div>
              <p className="text-xs text-muted-foreground">
                Ключ <span className="font-bold">повторяется</span>, пока не покроет весь текст. 
                Чем длиннее и сложнее ключ, тем надёжнее шифр!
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
            <CardTitle>Интерактивный шифр</CardTitle>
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

            {/* Keyword */}
            <div className="space-y-2">
              <Label htmlFor="keyword">Секретное ключевое слово</Label>
              <Input
                id="keyword"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value.toUpperCase().replace(/[^А-ЯЁ]/gi, ""))}
                placeholder="Введите ключевое слово..."
                className="font-mono uppercase tracking-wider"
                style={{ borderColor: `color-mix(in oklch, ${ACCENT_COLOR} 50%, transparent)` }}
              />
            </div>

            {/* Visualization */}
            <div className="space-y-3">
              <Label>Как это работает</Label>
              <div className="p-4 rounded-lg bg-secondary/50 space-y-4 overflow-x-auto">
                {/* Original text */}
                <div>
                  <p className="text-xs text-muted-foreground mb-2 font-mono">ИСХОДНЫЙ ТЕКСТ</p>
                  <div className="flex gap-1">
                    {plaintext.split("").map((char, i) => {
                      const isLetter = RU_UPPER.includes(char)
                      return (
                        <motion.span
                          key={`plain-${i}`}
                          className={`w-8 h-10 flex items-center justify-center font-mono text-sm rounded ${
                            isLetter ? "bg-secondary" : ""
                          }`}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.03 }}
                        >
                          {char}
                        </motion.span>
                      )
                    })}
                  </div>
                </div>

                {/* Expanded key */}
                <div>
                  <p className="text-xs text-muted-foreground mb-2 font-mono">ПОВТОРЯЮЩИЙСЯ КЛЮЧ</p>
                  <div className="flex gap-1">
                    {plaintext.split("").map((char, i) => {
                      const isLetter = RU_UPPER.includes(char)
                      const letterIndex = plaintext.slice(0, i + 1).split('').filter(c => RU_UPPER.includes(c)).length - 1
                      const keyChar = isLetter && expandedKey[letterIndex] ? expandedKey[letterIndex] : ""
                      return (
                        <motion.span
                          key={`key-${i}`}
                          className="w-8 h-10 flex items-center justify-center font-mono text-sm rounded font-bold"
                          style={isLetter ? { 
                            backgroundColor: `color-mix(in oklch, ${ACCENT_COLOR} 30%, transparent)`,
                            color: ACCENT_COLOR 
                          } : {}}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: i * 0.03 + 0.2 }}
                        >
                          {keyChar}
                        </motion.span>
                      )
                    })}
                  </div>
                </div>

                {/* Encrypted */}
                <div>
                  <p className="text-xs text-muted-foreground mb-2 font-mono">ШИФРОТЕКСТ</p>
                  <div className="flex gap-1">
                    {encrypted.split("").map((char, i) => {
                      const isLetter = RU_UPPER.includes(char)
                      return (
                        <motion.span
                          key={`enc-${i}`}
                          className={`w-8 h-10 flex items-center justify-center font-mono text-sm rounded font-bold ${
                            isLetter ? "bg-foreground text-background" : ""
                          }`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.03 + 0.4 }}
                        >
                          {char}
                        </motion.span>
                      )
                    })}
                  </div>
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
              Чтобы расшифровать, нужно <span className="font-bold text-foreground">вычитать</span> позицию ключа вместо сложения.
            </p>
            <div className="p-4 rounded-lg bg-secondary/50 space-y-2">
              <p className="text-sm font-semibold">Алгоритм расшифровки:</p>
              <ol className="text-xs text-muted-foreground space-y-1 list-decimal list-inside">
                <li>Повторите ключ до длины шифротекста</li>
                <li>Для каждой буквы: найдите её позицию</li>
                <li>Вычтите позицию соответствующей буквы ключа</li>
                <li>Если результат отрицательный, прибавьте 33</li>
              </ol>
            </div>
            <div className="p-3 rounded bg-secondary/30 font-mono text-xs">
              <p className="text-muted-foreground">Пример: Ц (27) - К (11) = 16 → <span style={{ color: ACCENT_COLOR }}>П</span></p>
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="font-bold">Совет:</span> Используйте симулятор! Введите предполагаемый ответ и ключ "КЛЮЧ" - 
              если результат совпадёт с зашифрованным сообщением, вы угадали!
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
          encryptedMessage="ЦЪБФЙШ ЩКЪ"
          hint="Ключевое слово: КЛЮЧ. Расшифровка = вычитание: Ц-К=П, Ъ-Л=Р, Б-Ю=И..."
          correctAnswer="ПРИВЕТ МИР"
          accentColor={ACCENT_COLOR}
          eraName="Возрождение"
        />
      </motion.div>
    </div>
  )
}
