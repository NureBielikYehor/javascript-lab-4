<script setup>
import { computed, reactive, ref } from 'vue'

const props = defineProps({
  event: {
    type: Object,
    required: true,
  },
  submitRegistration: {
    type: Function,
    required: true,
  },
})

const form = reactive({
  name: '',
  email: '',
  note: '',
})

const errors = reactive({
  name: '',
  email: '',
})

const serverError = ref('')
const successMessage = ref('')
const isSubmitting = ref(false)

const helperMessage = computed(() =>
  props.event.isSoldOut
    ? 'Для цієї події вільних місць уже немає.'
    : 'Для перевірки rollback можна ввести email, що містить "fail".',
)

const validate = () => {
  errors.name = form.name.trim() ? '' : 'Вкажіть імʼя.'

  if (!form.email.trim()) {
    errors.email = 'Вкажіть email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Некоректний формат email.'
  } else {
    errors.email = ''
  }

  return !errors.name && !errors.email
}

const resetForm = () => {
  form.name = ''
  form.email = ''
  form.note = ''
}

const onSubmit = async () => {
  serverError.value = ''
  successMessage.value = ''

  if (!validate() || props.event.isSoldOut) {
    return
  }

  isSubmitting.value = true

  const result = await props.submitRegistration({
    eventId: props.event.id,
    name: form.name,
    email: form.email,
    note: form.note,
  })

  isSubmitting.value = false

  if (!result.ok) {
    serverError.value = result.error
    return
  }

  successMessage.value = 'Дані збережено локально та підтверджено після асинхронного запиту.'
  resetForm()
}
</script>

<template>
  <form class="panel form" @submit.prevent="onSubmit">
    <div class="form__heading">
      <h2>Реєстрація на подію</h2>
      <p>{{ helperMessage }}</p>
    </div>

    <div class="field">
      <label for="name">Імʼя</label>
      <input id="name" v-model="form.name" type="text" placeholder="Наприклад, Ірина Коваль" />
      <span v-if="errors.name" class="field__error">{{ errors.name }}</span>
    </div>

    <div class="field">
      <label for="email">Email</label>
      <input id="email" v-model="form.email" type="email" placeholder="name@example.com" />
      <span v-if="errors.email" class="field__error">{{ errors.email }}</span>
    </div>

    <div class="field">
      <label for="note">Коментар</label>
      <textarea
        id="note"
        v-model="form.note"
        rows="4"
        placeholder="Побажання або питання до організаторів"
      ></textarea>
    </div>

    <div v-if="serverError" class="status status--error">
      {{ serverError }}
    </div>

    <div v-if="successMessage" class="status status--success">
      {{ successMessage }}
    </div>

    <div class="form__actions">
      <button class="button" type="submit" :disabled="isSubmitting || event.isSoldOut">
        {{ isSubmitting ? 'Надсилання...' : 'Зареєструватися' }}
      </button>
      <span class="form__meta">{{ event.seatsLeft }} вільних місць</span>
    </div>
  </form>
</template>

<style scoped>
.form {
  display: grid;
  gap: 1rem;
  padding: 1.5rem;
}

.form__heading {
  display: grid;
  gap: 0.35rem;
}

.form__heading h2,
.form__heading p {
  margin: 0;
}

.form__heading p,
.form__meta {
  color: var(--text-muted);
}

.form__actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>
