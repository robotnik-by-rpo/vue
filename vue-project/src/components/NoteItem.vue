<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  note: { type: Object, required: true },
  categories: { type: Array, required: true },
})

const emit = defineEmits(['remove', 'toggle', 'update'])

const isEditing = ref(false)
const edited = ref({ ...props.note })

const categoryLabel = computed(() => {
  return props.categories.find(c => c.value === props.note.category)?.label || 'Без категории'
})

const priorityLabel = computed(() => ({
  high: 'Высокий',
  medium: 'Средний',
  low: 'Низкий',
}[props.note.priority]))

const formatDate = (iso) => {
  return new Date(iso).toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const startEdit = () => {
  edited.value = { ...props.note }
  isEditing.value = true
}

const saveEdit = () => {
  if (!edited.value.title.trim()) return
  emit('update', {
    title: edited.value.title.trim(),
    content: edited.value.content,
    category: edited.value.category,
    priority: edited.value.priority,
    pinned: edited.value.pinned,
  })
  isEditing.value = false
}

const cancelEdit = () => {
  isEditing.value = false
}
</script>

<template>
  <div class="note" :class="{ done: note.done, pinned: note.pinned }">
    <template v-if="!isEditing">
      <div class="note-top">
        <input
          type="checkbox"
          :checked="note.done"
          @change="$emit('toggle')"
        />
        <span class="title" :class="{ struck: note.done }">{{ note.title }}</span>
        <span v-if="note.pinned" class="mark">закреплено</span>
        <span class="mark">{{ priorityLabel }}</span>
        <span class="mark">{{ categoryLabel }}</span>
        <button class="link" @click="startEdit">ред.</button>
        <button class="link" @click="$emit('remove')">удал.</button>
      </div>

      <p v-if="note.content" class="content">{{ note.content }}</p>

      <div class="meta">
        <span>{{ formatDate(note.createdAt) }}</span>
        <span v-for="tag in note.tags" :key="tag" class="mark">#{{ tag }}</span>
      </div>
    </template>

    <template v-else>
      <form @submit.prevent="saveEdit" class="edit">
        <input type="text" class="field" v-model="edited.title" placeholder="Название" />
        <textarea class="field" rows="2" v-model="edited.content" placeholder="Содержание"></textarea>
        <div class="row">
          <select class="field" v-model="edited.category">
            <option v-for="c in categories" :key="c.value" :value="c.value">{{ c.label }}</option>
          </select>
          <select class="field" v-model="edited.priority">
            <option value="high">Высокий</option>
            <option value="medium">Средний</option>
            <option value="low">Низкий</option>
          </select>
        </div>
        <label class="inline">
          <input type="checkbox" v-model="edited.pinned" /> Закрепить
        </label>
        <div class="actions">
          <button type="submit" class="btn">Сохранить</button>
          <button type="button" class="btn" @click="cancelEdit">Отмена</button>
        </div>
      </form>
    </template>
  </div>
</template>

<style scoped>
.note {
  border: 1px solid #000000;
  padding: 8px 10px;
}

.note.done .title {
  text-decoration: line-through;
  color: #555555;
}

.note.pinned {
  border-width: 2px;
}

.note-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.title {
  font-weight: 600;
  margin-right: auto;
}

.mark {
  font-size: 11px;
  padding: 1px 4px;
  border: 1px solid #000000;
  color: #000000;
}

.link {
  border: none;
  background: none;
  color: #000000;
  text-decoration: underline;
  cursor: pointer;
  padding: 0;
  font: inherit;
  font-size: 12px;
}

.content {
  margin: 6px 0 4px;
  white-space: pre-wrap;
  word-break: break-word;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 11px;
  color: #555555;
}

.edit {
  display: flex;
  flex-direction: column;
  gap: 6px;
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

.row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.inline {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  cursor: pointer;
}

.actions {
  display: flex;
  gap: 6px;
}

.btn {
  padding: 4px 10px;
  border: 1px solid #000000;
  background: #ffffff;
  color: #000000;
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  border-radius: 0;
}

.btn:hover {
  background: #000000;
  color: #ffffff;
}
</style>