import { ref, computed } from 'vue'

const notes = ref([])
let nextId = 1

export function useNotes() {
  const addNote = (note) => {
    notes.value.push({
      id: nextId++,
      createdAt: new Date().toISOString(),
      done: false,
      ...note,
    })
  }

  const removeNote = (id) => {
    notes.value = notes.value.filter(n => n.id !== id)
  }

  const toggleDone = (id) => {
    const note = notes.value.find(n => n.id === id)
    if (note) note.done = !note.done
  }

  const updateNote = (id, data) => {
    const index = notes.value.findIndex(n => n.id === id)
    if (index !== -1) {
      notes.value[index] = { ...notes.value[index], ...data }
    }
  }

  return { notes, addNote, removeNote, toggleDone, updateNote }
}