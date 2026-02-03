"use client"

import { useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Radio, RotateCcw } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { createEnigmaState, enigmaEncrypt } from "@/lib/ciphers"
import { ChallengeCard } from "../challenge-card"

const ACCENT_COLOR = "var(--wwii-red)"
const KEYBOARD_ROWS = [
  ["Й", "Ц", "У", "К", "Е", "Н", "Г", "Ш", "Щ", "З", "Х"],
  ["Ф", "Ы", "В", "А", "П", "Р", "О", "Л", "Д", "Ж", "Э"],
  ["Я", "Ч", "С", "М", "И", "Т", "Ь", "Б", "Ю", "Ё", "Ъ"],
]

export function WWIIEra() {
  const [enigmaState, setEnigmaState] = useState(createEnigmaState())
  const [inputText, setInputText] = useState("")
  const [outputText, setOutputText] = useState("")
  const [lastPressed, setLastPressed] = useState<string | null>(null)
  const [lastOutput, setLastOutput] = useState<string | null>(null)

  const handleKeyPress = useCallback((key: string) => {
    const result = enigmaEncrypt(key, enigmaState)
    setEnigmaState(prev => ({ ...prev, positions: result.newPositions }))
    setInputText(prev => prev + key)
    setOutputText(prev => prev + result.encrypted)
    setLastPressed(key)
    setLastOutput(result.encrypted)
    
    // Clear highlight after animation
    setTimeout(() => {
      setLastPressed(null)
      setLastOutput(null)
    }, 300)
  }, [enigmaState])

  const handleReset = () => {
    setEnigmaState(createEnigmaState())
    setInputText("")
    setOutputText("")
    setLastPressed(null)
    setLastOutput(null)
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
            <Radio className="w-6 h-6" style={{ color: ACCENT_COLOR }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-balance">Вторая мировая война</h1>
            <p className="text-muted-foreground text-sm">1940 - Машина Энигма</p>
          </div>
        </div>
      </motion.div>

      {/* History Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="border-wwii-red/20">
          <CardContent className="p-6">
            <p className="text-muted-foreground leading-relaxed">
              <span className="font-bold text-foreground">Машина Энигма</span> использовала вращающиеся роторы 
              для создания сложных паттернов подстановки. Каждое нажатие клавиши меняло шифр, делая его 
              невзламываемым. <span className="font-bold text-foreground">Алан Тьюринг</span> и команда Блетчли-Парка 
              взломали её, сократив войну примерно на 2 года.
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
            <CardTitle className="text-lg" style={{ color: ACCENT_COLOR }}>Как работает машина Энигма</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <h4 className="font-semibold">Принцип работы:</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Энигма - это <span className="font-bold text-foreground">электромеханическая роторная машина</span>. 
                Она использует <span className="font-bold text-foreground">вращающиеся диски (роторы)</span>, 
                которые создают постоянно меняющуюся подстановку букв.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-secondary/50 space-y-3">
              <h4 className="font-semibold text-sm">Почему Энигма была "невзламываемой":</h4>
              <ul className="text-xs text-muted-foreground space-y-2">
                <li className="flex items-start gap-2">
                  <span style={{ color: ACCENT_COLOR }}>1.</span>
                  <span><span className="font-bold">3 ротора</span> с перемешанными алфавитами внутри</span>
                </li>
                <li className="flex items-start gap-2">
                  <span style={{ color: ACCENT_COLOR }}>2.</span>
                  <span><span className="font-bold">После каждого нажатия</span> первый ротор поворачивается на 1 позицию</span>
                </li>
                <li className="flex items-start gap-2">
                  <span style={{ color: ACCENT_COLOR }}>3.</span>
                  <span>Когда первый ротор делает полный оборот (33 буквы), <span className="font-bold">поворачивается второй</span></span>
                </li>
                <li className="flex items-start gap-2">
                  <span style={{ color: ACCENT_COLOR }}>4.</span>
                  <span>Когда второй делает оборот - <span className="font-bold">поворачивается третий</span></span>
                </li>
              </ul>
              <p className="text-xs text-muted-foreground mt-2 p-2 bg-background rounded">
                Это как одометр в машине! Сначала крутятся единицы, потом десятки, потом сотни.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-secondary/50 space-y-3">
              <h4 className="font-semibold text-sm">Главная особенность:</h4>
              <p className="text-xs text-muted-foreground">
                Даже если вы нажмёте одну букву несколько раз подряд, каждый раз получите <span className="font-bold text-foreground">разный</span> результат!
              </p>
              <div className="font-mono text-xs mt-2 space-y-1">
                <p>Нажимаем А три раза:</p>
                <p>1-е нажатие: А → <span style={{ color: ACCENT_COLOR }}>Ж</span> (ротор в позиции 0)</p>
                <p>2-е нажатие: А → <span style={{ color: ACCENT_COLOR }}>М</span> (ротор повернулся в позицию 1)</p>
                <p>3-е нажатие: А → <span style={{ color: ACCENT_COLOR }}>Щ</span> (ротор в позиции 2)</p>
              </div>
            </div>

            <div className="p-4 rounded-lg border border-border space-y-2">
              <h4 className="font-semibold text-sm">Как работает код:</h4>
              <div className="font-mono text-xs bg-background p-3 rounded overflow-x-auto">
                <pre className="text-muted-foreground">{`// Сигнал проходит через каждый ротор
for (ротор of роторы) {
  позиция = (позиция + ротор.сдвиг) % 33
  буква = ротор.алфавит[позиция]
}

// После шифрования - поворачиваем роторы
ротор1.позиция++
if (ротор1.позиция == 33) {
  ротор1.позиция = 0
  ротор2.позиция++  // "переносим" на следующий
}`}</pre>
              </div>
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
          <CardHeader className="border-b border-border">
            <div className="flex items-center justify-between">
              <CardTitle>Симулятор Энигмы</CardTitle>
              <Button variant="outline" size="sm" onClick={handleReset}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Сброс
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {/* Machine Body */}
            <div 
              className="p-6 space-y-6"
              style={{ 
                background: `linear-gradient(180deg, 
                  color-mix(in oklch, ${ACCENT_COLOR} 5%, var(--card)) 0%,
                  var(--card) 100%)` 
              }}
            >
              {/* Rotor Display */}
              <div className="flex justify-center gap-4">
                {enigmaState.positions.map((pos, i) => (
                  <motion.div
                    key={i}
                    className="relative"
                  >
                    <div 
                      className="w-16 h-20 rounded-lg border-2 flex items-center justify-center font-mono text-2xl font-bold"
                      style={{ 
                        borderColor: ACCENT_COLOR,
                        backgroundColor: "var(--secondary)"
                      }}
                    >
                      <motion.span
                        key={pos}
                        initial={{ y: -10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                      >
                        {'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'[pos]}
                      </motion.span>
                    </div>
                    <p className="text-xs text-center text-muted-foreground mt-1 font-mono">
                      Ротор {i + 1}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Lightboard */}
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
                  Ламповая панель
                </Label>
                <div className="p-4 rounded-lg bg-background/50 border border-border">
                  <div className="space-y-2">
                    {KEYBOARD_ROWS.map((row, rowIndex) => (
                      <div key={rowIndex} className="flex justify-center gap-1">
                        {row.map((key) => (
                          <motion.div
                            key={key}
                            className="w-8 h-8 rounded-full flex items-center justify-center font-mono text-sm border"
                            animate={{
                              backgroundColor: lastOutput === key ? ACCENT_COLOR : "var(--secondary)",
                              color: lastOutput === key ? "var(--background)" : "var(--foreground)",
                              borderColor: lastOutput === key ? ACCENT_COLOR : "var(--border)"
                            }}
                            transition={{ duration: 0.1 }}
                          >
                            {key}
                          </motion.div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Keyboard */}
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
                  Клавиатура
                </Label>
                <div 
                  className="p-4 rounded-lg border-2"
                  style={{ 
                    borderColor: `color-mix(in oklch, ${ACCENT_COLOR} 30%, transparent)`,
                    backgroundColor: "var(--background)"
                  }}
                >
                  <div className="space-y-2">
                    {KEYBOARD_ROWS.map((row, rowIndex) => (
                      <div key={rowIndex} className="flex justify-center gap-1">
                        {row.map((key) => (
                          <motion.button
                            key={key}
                            onClick={() => handleKeyPress(key)}
                            className="w-10 h-10 rounded-lg font-mono font-bold text-sm border-2 transition-colors"
                            style={{ 
                              borderColor: lastPressed === key ? ACCENT_COLOR : "var(--border)",
                              backgroundColor: lastPressed === key 
                                ? `color-mix(in oklch, ${ACCENT_COLOR} 20%, transparent)` 
                                : "var(--secondary)"
                            }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95, y: 2 }}
                          >
                            {key}
                          </motion.button>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Output Display */}
            <div className="p-6 border-t border-border space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground font-mono">ВВОД</Label>
                  <div className="p-3 rounded-lg bg-secondary min-h-16 font-mono text-sm tracking-widest break-all">
                    {inputText || <span className="text-muted-foreground">Нажимайте клавиши...</span>}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground font-mono">ВЫВОД</Label>
                  <div 
                    className="p-3 rounded-lg min-h-16 font-mono text-sm tracking-widest break-all font-bold"
                    style={{ 
                      backgroundColor: `color-mix(in oklch, ${ACCENT_COLOR} 15%, transparent)`,
                      color: ACCENT_COLOR
                    }}
                  >
                    <AnimatePresence mode="popLayout">
                      {outputText.split("").map((char, i) => (
                        <motion.span
                          key={`${i}-${char}`}
                          initial={{ opacity: 0, scale: 1.5 }}
                          animate={{ opacity: 1, scale: 1 }}
                        >
                          {char}
                        </motion.span>
                      ))}
                    </AnimatePresence>
                    {!outputText && <span className="text-muted-foreground font-normal">Зашифрованный вывод...</span>}
                  </div>
                </div>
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
            <CardTitle className="text-lg" style={{ color: ACCENT_COLOR }}>Как работать с симулятором</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-4 rounded-lg bg-secondary/50 space-y-2">
              <p className="text-sm font-semibold">Элементы интерфейса:</p>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li><span className="font-bold">Роторы (вверху):</span> показывают текущие позиции. Буквы меняются при каждом нажатии!</li>
                <li><span className="font-bold">Ламповая панель:</span> загорается буква-результат шифрования</li>
                <li><span className="font-bold">Клавиатура:</span> нажимайте буквы для шифрования</li>
                <li><span className="font-bold">Ввод/Вывод:</span> история того, что вы ввели и что получилось</li>
              </ul>
            </div>
            <div className="p-4 rounded-lg bg-secondary/50 space-y-2">
              <p className="text-sm font-semibold">Попробуйте эксперимент:</p>
              <ol className="text-xs text-muted-foreground space-y-1 list-decimal list-inside">
                <li>Нажмите кнопку "Сброс"</li>
                <li>Нажмите букву А несколько раз подряд</li>
                <li>Посмотрите на результат - каждый раз разная буква!</li>
              </ol>
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="font-bold">Для задания:</span> Просто введите слово ПРИВЕТ на клавиатуре симулятора.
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
          encryptedMessage="АТАКА НА РАССВЕТЕ"
          hint="Это задание на понимание принципа работы. Введите слово ПРИВЕТ на клавиатуре симулятора, затем введите его в поле ответа."
          correctAnswer="ПРИВЕТ"
          accentColor={ACCENT_COLOR}
          eraName="Вторая мировая"
        />
      </motion.div>
    </div>
  )
}
