<script setup>
import { onBeforeUnmount, reactive, ref, watch } from 'vue'
import { ImagePlus, X } from 'lucide-vue-next'
import { lockBodyScroll, unlockBodyScroll } from '../../../../shared/utils/bodyScrollLock.js'

const props = defineProps({ open: Boolean, experience: { type: Object, default: null } })
const emit = defineEmits(['close', 'save'])
const blank = () => ({ name: '', place: '', price: '', rating: 5, category: 'Öğle yemeği', note: '', date: new Date().toISOString().slice(0, 10), image: '' })
const form = reactive(blank())
const fileInput = ref(null)
const imageError = ref('')
let bodyScrollLocked = false
watch(() => [props.open, props.experience], () => { Object.assign(form, props.experience ? { ...props.experience } : blank()) }, { immediate: true })
watch(() => props.open, (isOpen) => {
  if (isOpen && !bodyScrollLocked) {
    lockBodyScroll()
    bodyScrollLocked = true
  } else if (!isOpen && bodyScrollLocked) {
    unlockBodyScroll()
    bodyScrollLocked = false
  }
}, { immediate: true })
onBeforeUnmount(() => { if (bodyScrollLocked) unlockBodyScroll() })

function compressImage(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file)
    const image = new Image()
    image.onload = () => {
      const scale = Math.min(1, 1200 / Math.max(image.naturalWidth, image.naturalHeight))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(image.naturalWidth * scale)
      canvas.height = Math.round(image.naturalHeight * scale)
      canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height)
      canvas.toBlob((blob) => {
        URL.revokeObjectURL(objectUrl)
        if (!blob) return reject(new Error('Fotoğraf dönüştürülemedi.'))
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result)
        reader.onerror = () => reject(new Error('Fotoğraf okunamadı.'))
        reader.readAsDataURL(blob)
      }, 'image/jpeg', 0.78)
    }
    image.onerror = () => { URL.revokeObjectURL(objectUrl); reject(new Error('Bu fotoğraf açılamadı.')) }
    image.src = objectUrl
  })
}

async function selectImage(event) {
  const file = event.target.files?.[0]
  event.target.value = ''
  if (!file) return
  imageError.value = ''
  if (!file.type.startsWith('image/')) { imageError.value = 'Lütfen bir fotoğraf dosyası seç.'; return }
  if (file.size > 15 * 1024 * 1024) { imageError.value = 'Fotoğraf 15 MB’dan küçük olmalı.'; return }
  try { form.image = await compressImage(file) }
  catch (error) { imageError.value = error.message }
}

function removeImage() { form.image = ''; imageError.value = '' }

function submit() {
  if (!form.name.trim() || !form.price || Number(form.price) < 0) return
  emit('save', { ...form })
}
</script>

<template>
  <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center overflow-hidden overscroll-none bg-ink/45 p-3 backdrop-blur-sm sm:p-5" @click.self="emit('close')">
    <section class="flex h-[calc(100dvh-1.5rem)] max-h-[calc(100dvh-1.5rem)] w-full max-w-xl flex-col overflow-hidden rounded-[1.5rem] bg-paper shadow-2xl sm:h-auto sm:max-h-[calc(100dvh-2.5rem)] sm:rounded-[1.7rem]" role="dialog" aria-modal="true" aria-labelledby="editor-title">
      <header class="flex shrink-0 items-start justify-between px-5 pb-2 pt-4 sm:px-8 sm:pb-3 sm:pt-5"><div><p class="text-[.68rem] font-bold uppercase tracking-[.16em] text-leaf">Yeni keşif</p><h2 id="editor-title" class="mt-0.5 font-display text-xl font-extrabold sm:text-2xl">{{ experience ? 'Kaydı düzenle' : 'Ne tattın?' }}</h2></div><button aria-label="Kapat" class="rounded-full bg-white p-2" @click="emit('close')"><X :size="18" /></button></header>
      <form class="grid min-h-0 flex-1 touch-pan-y gap-2 overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch] px-5 pb-0 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-2 sm:px-8" @submit.prevent="submit">
        <label class="sm:col-span-2"><span class="label">Yemek adı *</span><input v-model="form.name" required maxlength="70" class="field" placeholder="Örn. Mantarlı risotto" /></label>
        <label><span class="label">Mekân</span><input v-model="form.place" maxlength="80" class="field" placeholder="Kafe veya restoran" /></label>
        <label><span class="label">Fiyat (₺) *</span><input v-model.number="form.price" required min="0" type="number" class="field" placeholder="180" /></label>
        <label><span class="label">Kategori</span><select v-model="form.category" class="field"><option>Öğle yemeği</option><option>Kahvaltı</option><option>Tatlı</option><option>İçecek</option><option>Akşam yemeği</option><option>Sokak lezzeti</option><option>Diğer</option></select></label>
        <label><span class="label">Puanın (1–5)</span><select v-model.number="form.rating" class="field"><option :value="5">5 — Bayıldım</option><option :value="4">4 — Çok iyi</option><option :value="3">3 — Fena değil</option><option :value="2">2 — Beklentimin altında</option><option :value="1">1 — Beğenmedim</option></select></label>
        <label><span class="label">Denediğin tarih</span><input v-model="form.date" type="date" class="field" /></label>
        <div>
          <span class="label">Yemek fotoğrafı</span>
          <input ref="fileInput" class="sr-only" type="file" accept="image/*" aria-label="Cihazdan yemek fotoğrafı seç" @change="selectImage" />
          <div v-if="form.image" class="flex h-11 items-center gap-2 rounded-xl border border-black/10 bg-white p-1.5">
            <img :src="form.image" alt="Seçilen yemek fotoğrafının önizlemesi" class="h-8 w-10 rounded-lg object-cover" />
            <span class="min-w-0 flex-1 truncate text-xs font-semibold text-leaf">Fotoğraf seçildi</span>
            <button type="button" class="rounded-lg px-2 py-1 text-xs font-bold text-leaf hover:bg-[#eef4df]" @click="fileInput?.click()">Değiştir</button>
            <button type="button" class="rounded-lg p-1.5 text-muted hover:bg-black/5" aria-label="Fotoğrafı kaldır" @click="removeImage"><X :size="15" /></button>
          </div>
          <button v-else type="button" class="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#b8c6ba] bg-white px-3 text-sm font-semibold text-leaf transition hover:border-leaf hover:bg-[#f2f7ec]" @click="fileInput?.click()"><ImagePlus :size="17" /> Fotoğraf ekleyiniz</button>
          <p v-if="imageError" class="mt-1 text-xs font-medium text-red-600">{{ imageError }}</p>
        </div>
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
