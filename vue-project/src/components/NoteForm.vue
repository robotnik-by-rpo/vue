<script setup>
import { ref } from 'vue'

const props = defineProps({
  categories: { type: Array, required: true },
})

const emit = defineEmits(['save'])

const defaultForm = () => ({
  title: '',
  content: '',
  category: props.categories[0]?.value || 'work',
  priority: 'medium',
  pinned: false,
  tags: [],
  dueDate: '',
})

const form = ref(defaultForm())
const tagInput = ref('')
const errors = ref({})

const validate = () => {
  errors.value = {}
  if (!form.value.title.trim()) {
    errors.value.title = 'Введите название'
  }
  if (form.value.title.length > 80) {
    errors.value.title = 'Максимум 80 символов'
  }
  return Object.keys(errors.value).length === 0
}

const handleSubmit = () => {
  if (!validate()) return
  emit('save', { ...form.value, title: form.value.title.trim() })
  form.value = defaultForm()
  tagInput.value = ''
  errors.value = {}
}

const addTag = () => {
  const tag = tagInput.value.trim().toLowerCase()
  if (tag && !form.value.tags.includes(tag) && form.value.tags.length < 6) {
    form.value.tags.push(tag)
  }
  tagInput.value = ''
}

const removeTag = (tag) => {
  form.value.tags = form.value.tags.filter(t => t !== tag)
}
</script>

<template>
  <form class="note-form" @submit.prevent="handleSubmit">
    <h2>Новая заметка</h2>

    <label class="label">Название</label>
    <input
      type="text"
      class="field"
      :class="{ error: errors.title }"
      placeholder="Название"
      v-model="form.title"
    />
    <p v-if="errors.title" class="error-text">{{ errors.title }}</p>

    <label class="label">Содержание</label>
    <textarea
      class="field"
      rows="3"
      placeholder="Текст..."
      v-model="form.content"
    ></textarea>

    <div class="row">
      <div>
        <label class="label">Категория</label>
        <select class="field" v-model="form.category">
          <option v-for="c in categories" :key="c.value" :value="c.value">
            {{ c.label }}
          </option>
        </select>
      </div>
      <div>
        <label class="label">Приоритет</label>
        <select class="field" v-model="form.priority">
          <option value="high">Высокий</option>
          <option value="medium">Средний</option>
          <option value="low">Низкий</option>
        </select>
      </div>
    </div>

    <label class="label">Срочность</label>
    <div class="inline">
      <label><input type="radio" value="yes" v-model="form.dueDate" /> Срочно</label>
      <label><input type="radio" value="" v-model="form.dueDate" /> Не срочно</label>
    </div>

    <div class="inline">
      <label><input type="checkbox" v-model="form.pinned" /> Закрепить</label>
    </div>

    <label class="label">Теги</label>
    <div class="tag-input">
      <input
        type="text"
        class="field"
        placeholder="Тег + Enter"
        v-model="tagInput"
        @keydown.enter.prevent="addTag"
      />
      <button type="button" class="btn" @click="addTag">+</button>
    </div>
    <div v-if="form.tags.length" class="tags">
      <span v-for="tag in form.tags" :key="tag" class="tag">
        #{{ tag }}
        <button type="button" class="tag-remove" @click="removeTag(tag)">×</button>
      </span>
    </div>

    <button type="submit" class="btn btn-full">Добавить</button>
  </form>
</template>

<style scoped>
.note-form {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.note-form h2 {
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 600;
}

.label {
  font-size: 12px;
  color: #555555;
  margin-top: 6px;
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

.field.error {
  border-color: #cc0000;
}

.error-text {
  margin: 0;
  color: #cc0000;
  font-size: 12px;
}

.row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.inline {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 13px;
}

.inline label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
}

.tag-input {
  display: flex;
  gap: 4px;
}

.tag-input .field {
  flex: 1;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 6px;
  border: 1px solid #000000;
  font-size: 12px;
}

.tag-remove {
  border: none;
  background: none;
  color: #000000;
  cursor: pointer;
  padding: 0;
  font: inherit;
  line-height: 1;
}

.btn {
  padding: 6px 10px;
  border: 1px solid #000000;
  background: #ffffff;
  color: #000000;
  font: inherit;
  cursor: pointer;
  border-radius: 0;
}

.btn:hover {
  background: #000000;
  color: #ffffff;
}

.btn-full {
  margin-top: 10px;
  width: 100%;
}
</style>