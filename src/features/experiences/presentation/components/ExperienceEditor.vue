<script setup>
import { reactive, watch } from 'vue'
import { X } from 'lucide-vue-next'

const props = defineProps({ open: Boolean, experience: { type: Object, default: null } })
const emit = defineEmits(['close', 'save'])
const blank = () => ({ name: '', place: '', price: '', rating: 5, category: 'Öğle yemeği', note: '', date: new Date().toISOString().slice(0, 10), image: '' })
const form = reactive(blank())
watch(() => [props.open, props.experience], () => { Object.assign(form, props.experience ? { ...props.experience } : blank()) }, { immediate: true })
function submit() {
  if (!form.name.trim() || !form.price || Number(form.price) < 0) return
  emit('save', { ...form })
}
</script>

<template>
  <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-3 backdrop-blur-sm sm:p-5" @click.self="emit('close')">
    <section class="flex max-h-[calc(100dvh-1.5rem)] w-full max-w-xl flex-col overflow-hidden rounded-[1.5rem] bg-paper shadow-2xl sm:max-h-[calc(100dvh-2.5rem)] sm:rounded-[1.7rem]" role="dialog" aria-modal="true" aria-labelledby="editor-title">
      <header class="flex shrink-0 items-start justify-between px-5 pb-2 pt-4 sm:px-8 sm:pb-3 sm:pt-5"><div><p class="text-[.68rem] font-bold uppercase tracking-[.16em] text-leaf">Yeni keşif</p><h2 id="editor-title" class="mt-0.5 font-display text-xl font-extrabold sm:text-2xl">{{ experience ? 'Kaydı düzenle' : 'Ne tattın?' }}</h2></div><button aria-label="Kapat" class="rounded-full bg-white p-2" @click="emit('close')"><X :size="18" /></button></header>
      <form class="grid min-h-0 gap-2 overflow-hidden px-5 pb-0 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-2 sm:px-8" @submit.prevent="submit">
        <label class="sm:col-span-2"><span class="label">Yemek adı *</span><input v-model="form.name" required maxlength="70" class="field" placeholder="Örn. Mantarlı risotto" /></label>
        <label><span class="label">Mekân</span><input v-model="form.place" maxlength="80" class="field" placeholder="Kafe veya restoran" /></label>
        <label><span class="label">Fiyat (₺) *</span><input v-model.number="form.price" required min="0" type="number" class="field" placeholder="180" /></label>
        <label><span class="label">Kategori</span><select v-model="form.category" class="field"><option>Öğle yemeği</option><option>Kahvaltı</option><option>Tatlı</option><option>İçecek</option><option>Akşam yemeği</option><option>Sokak lezzeti</option><option>Diğer</option></select></label>
        <label><span class="label">Puanın (1–5)</span><select v-model.number="form.rating" class="field"><option :value="5">5 — Bayıldım</option><option :value="4">4 — Çok iyi</option><option :value="3">3 — Fena değil</option><option :value="2">2 — Beklentimin altında</option><option :value="1">1 — Beğenmedim</option></select></label>
        <label><span class="label">Denediğin tarih</span><input v-model="form.date" type="date" class="field" /></label>
        <label><span class="label">Fotoğraf bağlantısı (isteğe bağlı)</span><input v-model="form.image" type="url" class="field" placeholder="https://…" /></label>
        <label class="sm:col-span-2"><span class="label">Kısa notun</span><textarea v-model="form.note" maxlength="240" rows="2" class="field note-field resize-none" placeholder="Tadı, porsiyonu, fiyatına değer miydi?" /></label>
        <div class="-mx-5 mt-0.5 flex gap-3 border-t border-black/5 bg-paper px-5 pb-4 pt-2 sm:-mx-8 sm:col-span-2 sm:px-8 sm:pb-5"><button type="button" class="flex-1 rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-bold" @click="emit('close')">Vazgeç</button><button class="flex-1 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white hover:bg-leaf">{{ experience ? 'Değişiklikleri kaydet' : 'Keşfi kaydet' }}</button></div>
      </form>
    </section>
  </div>
</template>

<style scoped>
.label { display: block; margin-bottom: .3rem; font-size: .75rem; font-weight: 700; color: #59655e; }
.field { width: 100%; min-height: 2.75rem; border: 1px solid #e3e6df; border-radius: .85rem; background: white; padding: .58rem .8rem; outline: none; color: #20342d; }
.note-field { min-height: 4.25rem; }
.field:focus { border-color: #34745b; box-shadow: 0 0 0 3px rgb(52 116 91 / 12%); }
</style>
