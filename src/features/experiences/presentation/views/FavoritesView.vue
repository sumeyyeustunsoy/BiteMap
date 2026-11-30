<script setup>
import { computed } from 'vue'
import { Heart, Search } from 'lucide-vue-next'
import ExperienceCard from '../components/ExperienceCard.vue'

const props = defineProps({ experiences: { type: Array, default: () => [] } })
const emit = defineEmits(['edit', 'delete', 'favorite', 'browse'])
const favorites = computed(() => props.experiences.filter((item) => item.isFavorite))
</script>

<template>
  <main class="mx-auto min-h-[calc(100vh-5rem)] max-w-7xl px-5 pb-20 pt-10 lg:px-8">
    <header class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-leaf"><Heart :size="15" class="fill-rose-500 text-rose-500" /> KİŞİSEL SEÇKİN</p>
        <h1 class="mt-1 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Favorilerim <span class="text-muted">({{ favorites.length }})</span></h1>
        <p class="mt-2 max-w-xl text-sm leading-6 text-muted">Kalple işaretlediğin yemekler burada bir arada.</p>
      </div>
      <button class="rounded-full border border-black/10 bg-white px-4 py-2.5 text-sm font-bold text-ink transition hover:border-leaf" @click="emit('browse')">Keşiflerime dön</button>
    </header>

    <section v-if="favorites.length" class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <ExperienceCard v-for="item in favorites" :key="item.id" :experience="item" @edit="emit('edit', $event)" @delete="emit('delete', $event)" @favorite="emit('favorite', $event)" />
    </section>

    <section v-else class="mt-8 rounded-[1.5rem] border border-dashed border-[#cdd5cc] bg-white/70 px-6 py-16 text-center">
      <span class="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#fff0f1] text-rose-500"><Heart :size="24" /></span>
      <h2 class="mt-4 font-display text-xl font-extrabold">Favori listen henüz boş</h2>
      <p class="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">Keşif kartlarındaki kalbe dokunarak beğendiğin yemekleri burada biriktir.</p>
      <button class="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-leaf" @click="emit('browse')"><Search :size="16" /> Keşiflere göz at</button>
    </section>
  </main>
</template>
