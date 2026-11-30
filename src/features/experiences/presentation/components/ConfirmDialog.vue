<script setup>
import { onBeforeUnmount, watch } from 'vue'
import { AlertTriangle, X } from 'lucide-vue-next'
import { lockBodyScroll, unlockBodyScroll } from '../../../../shared/utils/bodyScrollLock.js'

const props = defineProps({
  open: { type: Boolean, default: false },
  itemName: { type: String, default: '' },
})
const emit = defineEmits(['close', 'confirm'])
let bodyScrollLocked = false

function handleKeydown(event) {
  if (event.key === 'Escape') emit('close')
}

watch(() => props.open, (open) => {
  if (open) {
    if (!bodyScrollLocked) {
      lockBodyScroll()
      bodyScrollLocked = true
    }
    window.addEventListener('keydown', handleKeydown)
  } else {
    if (bodyScrollLocked) {
      unlockBodyScroll()
      bodyScrollLocked = false
    }
    window.removeEventListener('keydown', handleKeydown)
  }
}, { immediate: true })

onBeforeUnmount(() => {
  if (bodyScrollLocked) unlockBodyScroll()
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div v-if="open" class="fixed inset-0 z-[80] grid place-items-center bg-ink/50 px-4 py-6 backdrop-blur-sm" @click.self="emit('close')">
    <section class="w-full max-w-md rounded-[1.6rem] border border-white/70 bg-paper p-6 shadow-2xl sm:p-7" role="alertdialog" aria-modal="true" aria-labelledby="delete-dialog-title" aria-describedby="delete-dialog-description">
      <div class="flex items-start gap-4">
        <span class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#fff0f1] text-rose-600"><AlertTriangle :size="22" /></span>
        <div class="min-w-0 flex-1 pt-0.5">
          <h2 id="delete-dialog-title" class="font-display text-xl font-extrabold text-ink">Keşfi silmek istiyor musun?</h2>
          <p id="delete-dialog-description" class="mt-2 break-words text-sm leading-6 text-muted"><strong class="font-bold text-ink">“{{ itemName }}”</strong> kaydı keşiflerinden ve favorilerinden kaldırılacak.</p>
        </div>
        <button type="button" aria-label="Pencereyi kapat" class="rounded-full bg-white p-2 text-muted transition hover:text-ink" @click="emit('close')"><X :size="17" /></button>
      </div>
      <div class="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button type="button" class="rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-bold text-ink transition hover:bg-[#f1f2ed]" @click="emit('close')">Vazgeç</button>
        <button type="button" class="rounded-full bg-rose-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-200" @click="emit('confirm')">Evet, sil</button>
      </div>
    </section>
  </div>
</template>
