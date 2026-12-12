<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { api } from '../api'
import PostItem from '../components/PostItem.vue'

const router = useRouter()
const posts = ref([])

onMounted(async () => {
  posts.value = await api('/api/posts')
})

async function logout() {
  await api('/auth/logout')
  router.push('/login')
}

async function deleteAll() {
  await api('/api/posts', 'DELETE')
  posts.value = []
}
</script>

<template>
  <div class="indexbody">
    <aside></aside>
    <main>
      <button class="reset-btn" @click="logout">Logout</button>
      <PostItem v-for="p in posts" :key="p.id" :post="p" />
      <div class="buttons">
        <button class="reset-btn" @click="router.push('/add')">Add post</button>
        <button class="reset-btn" @click="deleteAll">Delete all</button>
      </div>
    </main>
    <aside></aside>
  </div>
</template>