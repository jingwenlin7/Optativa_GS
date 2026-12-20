import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-100">
      <h1 className="text-3xl font-bold text-sky-700">Vite + React + Tailwind</h1>
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        className="rounded bg-sky-600 px-4 py-2 font-semibold text-white hover:bg-sky-700"
      >
        Contador: {count}
      </button>
    </main>
  )
}

export default App
