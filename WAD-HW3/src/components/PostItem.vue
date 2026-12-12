<<!--
  See on eraldi komponent, mis EI saa sisu ise kaasa, vaid ainult postituse
  id. Kogu sisu (autor, tekst, pilt, laigid) võtab ta Vuex store'ist.
  Nii on täidetud nõue "post relies on the Vuex global store".
-->
script setup>
// computed – arvutatud väärtus, mis uueneb ise, kui sõltuvad andmed muutuvad
import { computed } from 'vue'
import { useStore } from 'vuex'

// PROPS = andmed, mida vanemkomponent (HomeView) sellele komponendile kaasa annab.
// Anname ainult postId. Kõik muu tuleb store'ist.
const props = defineProps({
  postId: { type: Number, required: true },
})
// Võtame store'i kasutusele
const store = useStore()

// Leiame store'ist selle id-ga postituse (getter postById).
// computed tähendab: kui store'is laigid muutuvad, uueneb "post" ise
// ja ekraan joonistub uuesti.
const post = computed(() => store.getters.postById(props.postId))

// Vite'i baas-tee piltide linkide jaoks (pildid asuvad public/pic/ kaustas)
const base = import.meta.env.BASE_URL

const formattedDate = computed(() =>
  new Date(post.value.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }),
)
// Like nupu klikk: saadame store'ile action "likePost" selle postituse id-ga.
// Store suurendab laike 1 võrra ja kuna "post" on computed, uueneb number ekraanil.
function like() {
  store.dispatch('likePost', props.postId)
}
</script>

<template>
<!-- v-if="post": joonistame ainult siis, kui postitus leiti (vältib vigu enne laadimist) -->
  <div class="post" v-if="post">
    <div class="post-header">
      <img :src="base + post.authorPic" :alt="post.author" class="author-pic" />
      <span class="post-author">{{ post.author }}</span>
      <span class="post-date">{{ formattedDate }}</span>
    </div>
    <!-- Postituse sisu: pilt (valikuline) ja tekst -->
    <div class="post-content">
      <img v-if="post.image" :src="base + post.image" alt="post image" class="post-image" />
      <p class="post-text">{{ post.text }}</p>
    </div>
    <div class="post-footer">
      <button class="like-btn" @click="like" title="Like">🩷</button>
      <span class="like-count">{{ post.likes }} likes</span>
    </div>
  </div>
</template>