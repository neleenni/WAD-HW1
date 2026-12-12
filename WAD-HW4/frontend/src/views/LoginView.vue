<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { api } from '../api'

const router = useRouter()
const email = ref('')
const password = ref('')
const error = ref('')

async function login() {
  try {
    await api('/auth/login', 'POST', { email: email.value.trim(), password: password.value })
    router.push('/')
  } catch (e) {
    error.value = e.message
  }
}
</script>

<template>
  <div class="login-container">
    <form @submit.prevent="login">
      <div class="form-row">
        <label for="email">Email</label>
        <input id="email" type="email" v-model="email" placeholder="Email" required />
      </div>
      <div class="form-row">
        <label for="password">Password</label>
        <input id="password" type="password" v-model="password" placeholder="Password" required />
      </div>
      <div class="buttons">
        <button type="submit">Login</button> Or
        <button type="button" @click="router.push('/signup')">Signup</button>
      </div>
      <div v-if="error" class="error-box">{{ error }}</div>
    </form>
  </div>
</template>