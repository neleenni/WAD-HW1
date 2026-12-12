<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { api } from '../api'

const router = useRouter()
const body = ref('')

async function add() {
  if (!body.value.trim()) return
  await api('/api/posts', 'POST', { body: body.value })
  router.push('/')
}
</script>

<template>
  <div class="addpost-container">
    <h3>Add Post</h3>
    <form @submit.prevent="add">
      <div class="addpost-row">
        <label for="body">Body</label>
        <textarea id="body" v-model="body" placeholder="body" required></textarea>
      </div>
      <button type="submit">Add</button>
    </form>
  </div>
</template>