// Russian alphabet (33 letters)
const RU_UPPER = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'
const RU_LOWER = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя'
const RU_LENGTH = 33

// Caesar Cipher (Russian)
export function caesarEncrypt(text: string, shift: number): string {
  return text
    .split('')
    .map((char) => {
      const upperIndex = RU_UPPER.indexOf(char)
      if (upperIndex !== -1) {
        return RU_UPPER[(upperIndex + shift + RU_LENGTH) % RU_LENGTH]
      }
      const lowerIndex = RU_LOWER.indexOf(char)
      if (lowerIndex !== -1) {
        return RU_LOWER[(lowerIndex + shift + RU_LENGTH) % RU_LENGTH]
      }
      return char
    })
    .join('')
}

export function caesarDecrypt(text: string, shift: number): string {
  return caesarEncrypt(text, RU_LENGTH - (shift % RU_LENGTH))
}

// Vigenère Cipher (Russian)
export function vigenereEncrypt(text: string, keyword: string): string {
  if (!keyword) return text
  // Clean keyword - only Russian uppercase letters
  const cleanKeyword = keyword.toUpperCase().split('').filter(c => RU_UPPER.includes(c)).join('')
  if (!cleanKeyword) return text
  
  let keyIndex = 0
  return text
    .split('')
    .map((char) => {
      const upperIndex = RU_UPPER.indexOf(char)
      if (upperIndex !== -1) {
        const shift = RU_UPPER.indexOf(cleanKeyword[keyIndex % cleanKeyword.length])
        keyIndex++
        return RU_UPPER[(upperIndex + shift + RU_LENGTH) % RU_LENGTH]
      }
      const lowerIndex = RU_LOWER.indexOf(char)
      if (lowerIndex !== -1) {
        const shift = RU_UPPER.indexOf(cleanKeyword[keyIndex % cleanKeyword.length])
        keyIndex++
        return RU_LOWER[(lowerIndex + shift + RU_LENGTH) % RU_LENGTH]
      }
      return char
    })
    .join('')
}

export function vigenereDecrypt(text: string, keyword: string): string {
  if (!keyword) return text
  const cleanKeyword = keyword.toUpperCase().split('').filter(c => RU_UPPER.includes(c)).join('')
  if (!cleanKeyword) return text
  
  let keyIndex = 0
  return text
    .split('')
    .map((char) => {
      const upperIndex = RU_UPPER.indexOf(char)
      if (upperIndex !== -1) {
        const shift = RU_UPPER.indexOf(cleanKeyword[keyIndex % cleanKeyword.length])
        keyIndex++
        return RU_UPPER[(upperIndex - shift + RU_LENGTH) % RU_LENGTH]
      }
      const lowerIndex = RU_LOWER.indexOf(char)
      if (lowerIndex !== -1) {
        const shift = RU_UPPER.indexOf(cleanKeyword[keyIndex % cleanKeyword.length])
        keyIndex++
        return RU_LOWER[(lowerIndex - shift + RU_LENGTH) % RU_LENGTH]
      }
      return char
    })
    .join('')
}

// Enigma-style cipher (simplified rotating substitution) - Russian
export function createEnigmaState() {
  const alphabet = RU_UPPER
  // Create three rotors with shuffled Russian alphabets
  const rotor1 = 'ЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯАБВГДЕ'
  const rotor2 = 'ЯЮЭЬЫЪЩШЧЦХФУТСРПОНМЛКИЙЗЖЁЕДГВБА'
  const rotor3 = 'МНОПРСТУФХЦЧШЩЪЫЬЭЮЯАБВГДЕЁЖЗИЙКЛ'
  
  return {
    alphabet,
    rotors: [rotor1, rotor2, rotor3],
    positions: [0, 0, 0]
  }
}

export function enigmaEncrypt(char: string, state: { 
  alphabet: string, 
  rotors: string[], 
  positions: number[] 
}): { encrypted: string, newPositions: number[] } {
  const upperChar = char.toUpperCase()
  if (!RU_UPPER.includes(upperChar)) {
    return { encrypted: char, newPositions: state.positions }
  }
  
  let charIndex = state.alphabet.indexOf(upperChar)
  const newPositions = [...state.positions]
  
  // Pass through each rotor
  for (let i = 0; i < 3; i++) {
    const rotatedIndex = (charIndex + newPositions[i]) % RU_LENGTH
    const rotorChar = state.rotors[i][rotatedIndex]
    charIndex = state.alphabet.indexOf(rotorChar)
  }
  
  // Rotate first rotor, carry over to others
  newPositions[0] = (newPositions[0] + 1) % RU_LENGTH
  if (newPositions[0] === 0) {
    newPositions[1] = (newPositions[1] + 1) % RU_LENGTH
    if (newPositions[1] === 0) {
      newPositions[2] = (newPositions[2] + 1) % RU_LENGTH
    }
  }
  
  return { 
    encrypted: state.alphabet[charIndex], 
    newPositions 
  }
}

// Modern Hash Simulation (not real crypto, just visual simulation)
export function simulateHash(text: string): string {
  if (!text) return ''
  
  let hash = 0
  for (let i = 0; i < text.length; i++) {
    const char = text.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  
  // Generate a long hex-like string for visual effect
  const hex = Math.abs(hash).toString(16).padStart(8, '0')
  const extended = Array.from({ length: 8 }, (_, i) => {
    const seed = hash + i * 12345
    return Math.abs(seed).toString(16).padStart(8, '0').slice(0, 8)
  }).join('')
  
  return extended.toUpperCase()
}
