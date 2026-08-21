import type { ContactInput } from '../schemas'

export interface StoredMessage {
  id: string
  name: string
  email: string
  message: string
  receivedAt: string
}

/**
 * Almacén de mensajes de contacto.
 *
 * Es deliberadamente una implementación en memoria detrás de una interfaz: el
 * día que haya una base de datos real sólo se reemplaza esta clase, sin tocar
 * los handlers. También mantiene un tope de mensajes para que un proceso de
 * larga vida no acumule memoria sin límite.
 */
export class MessageStore {
  #messages: StoredMessage[] = []
  #nextId = 1

  constructor(private readonly capacity = 200) {}

  save(input: Omit<ContactInput, 'website'>): StoredMessage {
    const stored: StoredMessage = {
      id: `msg_${this.#nextId++}`,
      name: input.name,
      email: input.email,
      message: input.message,
      receivedAt: new Date().toISOString(),
    }
    this.#messages.push(stored)
    if (this.#messages.length > this.capacity) {
      this.#messages.shift()
    }
    return stored
  }

  /** Copia defensiva: quien lea no puede mutar el estado interno. */
  list(): StoredMessage[] {
    return [...this.#messages]
  }

  get size(): number {
    return this.#messages.length
  }

  clear(): void {
    this.#messages = []
  }
}
