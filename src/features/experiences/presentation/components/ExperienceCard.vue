<script setup>
import { MapPin, Star, Pencil, Trash2, Utensils, Heart } from 'lucide-vue-next'
import { formatDate, formatPrice } from '../../../../shared/utils/formatters.js'

defineProps({ experience: { type: Object, required: true } })
defineEmits(['edit', 'delete', 'favorite'])
const fallbackImage = 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80'
</script>

<template>
  <article class="group overflow-hidden rounded-[1.4rem] border border-black/5 bg-white shadow-card transition hover:-translate-y-1">
    <div class="relative h-48 overflow-hidden bg-[#e9eee4]">
      <img :src="experience.image || fallbackImage" :alt="experience.name" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      <span class="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-ink">{{ experience.category }}</span>
      <button type="button" :aria-label="experience.isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'" :aria-pressed="Boolean(experience.isFavorite)" class="absolute right-3 top-3 rounded-full bg-white p-2 shadow transition hover:scale-105" @click="$emit('favorite', experience.id)"><Heart :size="17" :class="experience.isFavorite ? 'fill-rose-500 text-rose-500' : 'text-ink'" /></button>
      <div class="absolute right-14 top-3 flex gap-2 opacity-0 transition group-hover:opacity-100 focus-within:opacity-100 max-sm:opacity-100">
        <button aria-label="Düzenle" class="rounded-full bg-white p-2 text-ink shadow" @click="$emit('edit', experience)"><Pencil :size="15" /></button>
        <button aria-label="Sil" class="rounded-full bg-white p-2 text-red-600 shadow" @click="$emit('delete', experience.id)"><Trash2 :size="15" /></button>
      </div>
    </div>
    <div class="p-5">
      <div class="flex items-start justify-between gap-3">
        <div><p class="mb-1 text-xs font-semibold uppercase tracking-[.13em] text-muted">{{ formatDate(experience.date) }}</p><h3 class="font-display text-xl font-extrabold tracking-tight">{{ experience.name }}</h3></div>
        <span class="flex shrink-0 items-center gap-1 rounded-full bg-[#fff6dc] px-2.5 py-1 text-sm font-bold"><Star :size="14" class="fill-amber-400 text-amber-400" />{{ experience.rating.toFixed(1) }}</span>
      </div>
      <p class="mt-2 flex items-center gap-1.5 text-sm text-muted"><MapPin :size="15" />{{ experience.place || 'Mekân eklenmemiş' }}</p>
      <p v-if="experience.note" class="mt-3 line-clamp-2 min-h-10 text-sm leading-5 text-[#59655e]">“{{ experience.note }}”</p>
      <div class="mt-4 flex items-center justify-between border-t border-black/5 pt-4"><span class="flex items-center gap-1.5 text-xs font-medium text-muted"><Utensils :size="14" />Lezzet notu</span><strong class="text-lg font-extrabold text-leaf">{{ formatPrice(experience.price) }}</strong></div>
    </div>
  </article>
</template>
