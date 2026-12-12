<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { api } from '../api'

const route = useRoute()
const router = useRouter()
const url = `/api/posts/${route.params.id}`
const body = ref('')

onMounted(async () => {
  try {
    body.value = (await api(url)).body
  } catch {
    router.push('/')
  }
})

async function update() {
  if (!body.value.trim()) return
  await api(url, 'PUT', { body: body.value })
  router.push('/')
}

async function remove() {
  await api(url, 'DELETE')
  router.push('/')
}
</script>

<template>
  <div class="addpost-container">
    <h3>A Post</h3>
    <form @submit.prevent="update">
      <div class="addpost-row">
        <label for="body">Body</label>
        <textarea id="body" v-model="body" placeholder="body" required></textarea>
      </div>
      <div class="buttons">
        <button type="submit">Update</button>
        <button type="button" @click="remove">Delete</button>
      </div>
    </form>
  </div>
</template>