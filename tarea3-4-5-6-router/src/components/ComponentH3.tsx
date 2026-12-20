// Tarea 5 · H3: el texto del botón alterna entre ON y OFF.
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function ComponentH3() {
  const [isOn, setIsOn] = useState(false)

  return (
    <section className="flex items-center gap-4">
      <h3 className="text-xl font-medium">Interruptor: {isOn ? 'encendido' : 'apagado'}</h3>
      <Button onClick={() => setIsOn(!isOn)}>{isOn ? 'ON' : 'OFF'}</Button>
    </section>
  )
}
