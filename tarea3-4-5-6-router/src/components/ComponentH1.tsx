// Tarea 5 · H1: cada pulsación suma 1 (1, 2, 3, 4...).
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function ComponentH1() {
  const [count, setCount] = useState(0)

  return (
    <section className="flex items-center gap-4">
      <h1 className="text-3xl font-bold">Contador: {count}</h1>
      {/* Forma funcional: el nuevo valor depende del anterior */}
      <Button onClick={() => setCount((prev) => prev + 1)}>Sumar 1</Button>
    </section>
  )
}
