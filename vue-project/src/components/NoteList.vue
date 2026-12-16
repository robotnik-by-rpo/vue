<script setup>
import NoteItem from './NoteItem.vue'

defineProps({
  notes: { type: Array, required: true },
  categories: { type: Array, required: true },
})

defineEmits(['remove', 'toggle', 'update'])
</script>

<template>
  <div class="note-list">
    <p v-if="notes.length === 0" class="empty">Заметок не найдено</p>

    <NoteItem
      v-for="note in notes"
      :key="note.id"
      :note="note"
      :categories="categories"
      @remove="$emit('remove', note.id)"
      @toggle="$emit('toggle', note.id)"
      @update="(data) => $emit('update', note.id, data)"
    />
  </div>
</template>

<style scoped>
.note-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.empty {
  margin: 0;
  padding: 16px;
  border: 1px dashed #000000;
  color: #555555;
  text-align: center;
  font-size: 13px;
}
</style>