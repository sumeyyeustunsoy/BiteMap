<script setup>
import { computed } from 'vue'
import { MapPin, X } from 'lucide-vue-next'

const props = defineProps({ experiences: { type: Array, required: true } })
const emit = defineEmits(['close', 'add'])
const locations = computed(() => [...new Set(props.experiences.map((item) => item.place?.trim()).filter(Boolean))])
function experiencesAt(place) {
  return props.experiences.filter((item) => item.place?.trim() === place)
}
function mapUrl(place) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place}, Türkiye`)}`
}
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-sm" @click.self="emit('close')">
    <section class="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-paper p-6 shadow-2xl sm:p-8" role="dialog" aria-modal="true" aria-labelledby="map-title">
      <div class="flex items-start justify-between gap-4">
        <div>
          <p class="text-xs font-bold uppercase tracking-[.16em] text-leaf">Yemek durakların</p>
          <h2 id="map-title" class="mt-1 font-display text-2xl font-extrabold">Kişisel haritam</h2>
          <p class="mt-2 text-sm text-muted">Kaydettiğin mekânları görüntüle ve haritada aç.</p>
        </div>
        <button class="rounded-full bg-white p-2 text-muted" aria-label="Haritayı kapat" @click="emit('close')"><X :size="18" /></button>
      </div>

      <div v-if="locations.length" class="mt-6 space-y-3">
        <article v-for="location in locations" :key="location" class="flex items-center justify-between gap-4 rounded-2xl border border-black/5 bg-white p-4">
          <div class="flex min-w-0 items-center gap-3">
            <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eaf1ee] text-leaf"><MapPin :size="19" /></span>
            <div class="min-w-0"><h3 class="truncate font-bold">{{ location }}</h3><p class="mt-0.5 text-xs text-muted">{{ experiencesAt(location).length }} keşif</p></div>
          </div>
          <a class="shrink-0 rounded-full bg-ink px-4 py-2 text-xs font-bold text-white transition hover:bg-leaf" :href="mapUrl(location)" target="_blank" rel="noopener noreferrer">Haritada aç</a>
        </article>
      </div>

      <div v-else class="mt-6 rounded-2xl border border-dashed border-[#cdd5cc] bg-white/70 px-5 py-8 text-center">
        <MapPin :size="24" class="mx-auto text-leaf" />
        <h3 class="mt-3 font-bold">Henüz mekân kaydetmedin</h3>
        <p class="mt-1 text-sm leading-6 text-muted">Keşif eklerken “Mekân” alanına restoran veya kafe adını yaz. Buradan haritada açabilirsin.</p>
        <button class="mt-4 rounded-full bg-ink px-4 py-2.5 text-sm font-bold text-white" @click="emit('add')">İlk keşfini ekle</button>
      </div>

      <p v-if="experiences.some((item) => !item.place?.trim())" class="mt-4 text-xs leading-5 text-muted">Mekân bilgisi olmayan keşifler listede görünmez. Keşfi düzenleyip mekân adını ekleyebilirsin.</p>
    </section>
  </div>
</template>
