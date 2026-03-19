import { useState, useEffect } from 'react'
import { pizzas, matchPizza } from './pizzas'
import './App.css'

const allEmojis = [
  "🍅", "🧀", "🌿", "🇮🇹", "❤️", "😌", "🫶", "🤌",
  "🔥", "🌶️", "💪", "😈", "🥵", "💥", "⚡", "🤘",
  "🏖️", "🌴", "🍍", "☀️", "🏝️", "🌊", "🐚", "🥥",
  "🍄", "🌲", "🦌", "🏕️", "🌳", "🐻", "🪵", "🍂",
  "🥗", "🥦", "🌱", "🥬", "💚", "🌻", "🧘", "🌈",
  "🥙", "🌙", "🎉", "🍖", "🥳", "🌃", "💃", "🕺",
  "🎭", "🎨", "🌍", "👑", "🍷", "🎩", "💎", "🌟",
]

function App() {
  const [selected, setSelected] = useState([])
  const [phase, setPhase] = useState("picking") // picking | baking | result
  const [result, setResult] = useState(null)

  function toggleEmoji(emoji) {
    if (phase !== "picking") return
    setSelected(prev => {
      if (prev.includes(emoji)) return prev.filter(e => e !== emoji)
      if (prev.length >= 3) return prev
      return [...prev, emoji]
    })
  }

  function removeSlot(index) {
    if (phase !== "picking") return
    setSelected(prev => prev.filter((_, i) => i !== index))
  }

  function bake() {
    if (selected.length < 2) return
    setPhase("baking")
    setTimeout(() => {
      const pizza = matchPizza(selected)
      setResult(pizza)
      setPhase("result")
    }, 2000)
  }

  function reset() {
    setSelected([])
    setResult(null)
    setPhase("picking")
  }

  return (
    <div className="app">
      <header className="header">
        <h1>
          Pizza <span className="fire">Oven</span> 🍕
        </h1>
        <p>Valj 2-3 emojis som matchar din vibe — vi bakar din pizza!</p>
      </header>

      <div className="oven">
        <div className="oven-inner">
          {phase === "picking" && (
            <div className="emoji-section">
              <label>Din vibe idag?</label>

              <div className="emoji-input-row">
                {[0, 1, 2].map(i => (
                  <div
                    key={i}
                    className={`emoji-slot ${selected[i] ? 'filled' : ''}`}
                    onClick={() => selected[i] && removeSlot(i)}
                  >
                    {selected[i] || "?"}
                  </div>
                ))}
              </div>

              <div className="emoji-picker">
                {allEmojis.map(emoji => (
                  <button
                    key={emoji}
                    className={`emoji-btn ${selected.includes(emoji) ? 'selected' : ''}`}
                    onClick={() => toggleEmoji(emoji)}
                  >
                    {emoji}
                  </button>
                ))}
              </div>

              <button
                className="bake-btn"
                disabled={selected.length < 2}
                onClick={bake}
              >
                {selected.length < 2
                  ? `Valj minst ${2 - selected.length} till...`
                  : "Baka min pizza! 🔥"
                }
              </button>
            </div>
          )}

          {phase === "baking" && (
            <div className="baking">
              <div className="oven-fire">🔥🍕🔥</div>
              <p>Bakar din pizza...</p>
            </div>
          )}

          {phase === "result" && result && (
            <div className="result">
              <div className="result-pizza-emoji">{result.emoji}</div>
              <h2>{result.name}</h2>
              <p className="tagline">{result.tagline}</p>
              <p className="description">{result.description}</p>
              <div className="ingredients">
                {result.ingredients.map(ing => (
                  <span key={ing} className="ingredient-chip">{ing}</span>
                ))}
              </div>
              <button className="reset-btn" onClick={reset}>
                Prova igen! 🔄
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="menu">
        <h3>Vara Pizzor</h3>
        <div className="menu-grid">
          {pizzas.map(pizza => (
            <div key={pizza.name} className="menu-card">
              <div className="card-emoji">{pizza.emoji}</div>
              <h4>{pizza.name}</h4>
              <p>{pizza.ingredients.length} ingredienser</p>
            </div>
          ))}
        </div>
      </div>

      <footer className="footer">
        Pizza Oven &copy; 2026 — Bakat med karlek
      </footer>
    </div>
  )
}

export default App
