// Fase 5 (modifica el contexto): formulario controlado que guarda el nombre en el contexto.
// - draft (useState): lo que se está escribiendo.
// - setUserName (del contexto): se llama al enviar, y desde ese momento
//   todos los componentes que usen useUser() ven el nombre nuevo.
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useUser } from '@/context/useUser'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function NameForm() {
  const { setUserName } = useUser()
  const [draft, setDraft] = useState('')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault() // evita que la página se recargue
    setUserName(draft)
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-sm flex-col gap-3">
      <Label htmlFor="user-name">¿Cómo te llamas?</Label>
      <Input
        id="user-name"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="Tu nombre"
      />
      <Button type="submit">Guardar nombre</Button>
    </form>
  )
}
