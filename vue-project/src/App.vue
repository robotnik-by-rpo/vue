<script setup>
import { ref, computed } from 'vue'
import { useNotes } from './composables/useNotes'
import NoteForm from './components/NoteForm.vue'
import NoteList from './components/NoteList.vue'

const { notes, addNote, removeNote, toggleDone, updateNote } = useNotes()

const searchQuery = ref('')
const filterCategory = ref('all')
const filterStatus = ref('all')
const sortBy = ref('date-desc')

const categories = [
  { value: 'work', label: 'Работа' },
  { value: 'personal', label: 'Личное' },
  { value: 'study', label: 'Учёба' },
  { value: 'ideas', label: 'Идеи' },
]

const filteredNotes = computed(() => {
  let result = notes.value

  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(n =>
      n.title.toLowerCase().includes(q) ||
      n.content.toLowerCase().includes(q)
    )
  }

  if (filterCategory.value !== 'all') {
    result = result.filter(n => n.category === filterCategory.value)
  }

  if (filterStatus.value === 'active') {
    result = result.filter(n => !n.done)
  } else if (filterStatus.value === 'done') {
    result = result.filter(n => n.done)
  }

  result = [...result]
  if (sortBy.value === 'date-desc') {
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  } else if (sortBy.value === 'date-asc') {
    result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
  } else if (sortBy.value === 'priority') {
    const order = { high: 0, medium: 1, low: 2 }
    result.sort((a, b) => order[a.priority] - order[b.priority])
  }

  return result
})
</script>

<template>
  <div class="app">
    <header class="app-header">
      <h1>Заметки</h1>
      <p class="stats">
        Всего: {{ notes.length }} ·
        Активных: {{ notes.filter(n => !n.done).length }} ·
        Выполнено: {{ notes.filter(n => n.done).length }}
      </p>
    </header>

    <main class="layout">
      <section class="column">
        <NoteForm @save="addNote" :categories="categories" />
      </section>

      <section class="column">
        <div class="filters">
          <input
            type="text"
            class="field"
            placeholder="Поиск..."
            v-model="searchQuery"
          />

          <select class="field" v-model="filterCategory">
            <option value="all">Все категории</option>
            <option v-for="c in categories" :key="c.value" :value="c.value">
              {{ c.label }}
            </option>
          </select>

          <div class="radio-row">
            <label><input type="radio" value="all" v-model="filterStatus" /> Все</label>
            <label><input type="radio" value="active" v-model="filterStatus" /> Активные</label>
            <label><input type="radio" value="done" v-model="filterStatus" /> Выполненные</label>
          </div>

          <select class="field" v-model="sortBy">
            <option value="date-desc">Сначала новые</option>
            <option value="date-asc">Сначала старые</option>
            <option value="priority">По приоритету</option>
          </select>
        </div>

        <NoteList
          :notes="filteredNotes"
          :categories="categories"
          @remove="removeNote"
          @toggle="toggleDone"
          @update="updateNote"
        />
      </section>
    </main>
  </div>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #ffffff;
  color: #000000;
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  font-size: 14px;
  line-height: 1.5;
}

.app {
  max-width: 960px;
  margin: 0 auto;
  padding: 24px 16px;
}

.app-header {
  border-bottom: 1px solid #000000;
  padding-bottom: 12px;
  margin-bottom: 24px;
}

.app-header h1 {
  margin: 0 0 4px;
  font-size: 20px;
  font-weight: 600;
}

.stats {
  margin: 0;
  color: #555555;
  font-size: 12px;
}

.layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
}

@media (max-width: 768px) {
  .layout {
    grid-template-columns: 1fr;
  }
}

.column {
  min-width: 0;
}

.filters {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
}

.field {
  width: 100%;
  padding: 6px 8px;
  border: 1px solid #000000;
  background: #ffffff;
  color: #000000;
  font: inherit;
  border-radius: 0;
}

.field:focus {
  outline: 2px solid #000000;
  outline-offset: 1px;
}

.radio-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 13px;
}

.radio-row label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
}
</style>