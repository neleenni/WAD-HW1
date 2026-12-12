<script setup>
defineProps({ post: { type: Object, required: true } })

const format = (d) =>
  new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
</script>

<template>
  <RouterLink class="post" :to="`/post/${post.id}`">
    <div class="post-date">{{ format(post.date) }}</div>
    <p class="post-text">{{ post.body }}</p>
  </RouterLink>
</template>