<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Search, Plus, MapPin, Star, Wallet, SlidersHorizontal, Utensils, Compass, Map, ArrowDownUp, ChevronDown, Sparkles, X } from 'lucide-vue-next'
import ExperienceCard from '../components/ExperienceCard.vue'
import ExperienceEditor from '../components/ExperienceEditor.vue'
import PersonalMapDialog from '../components/PersonalMapDialog.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import FavoritesView from './FavoritesView.vue'
import { useExperienceViewModel } from '../viewmodels/useExperienceViewModel.js'
import { formatPrice } from '../../../../shared/utils/formatters.js'

const vm = useExperienceViewModel()
const deleteTarget = ref(null)
const mapOpen = ref(false)
function pageFromHash() {
  if (window.location.hash === '#/favorites') return 'favorites'
  if (window.location.hash === '#/all-discoveries') return 'all-discoveries'
  return 'discoveries'
}
const currentPage = ref(pageFromHash())
const visibleExperiences = computed(() => currentPage.value === 'discoveries' ? vm.filteredExperiences.value.slice(0, 6) : vm.filteredExperiences.value)
function syncPageFromHistory() { currentPage.value = pageFromHash() }
function navigatePage(page) {
  currentPage.value = page
  const nextHash = page === 'favorites' ? '#/favorites' : page === 'all-discoveries' ? '#/all-discoveries' : '#/'
  if (window.location.hash !== nextHash) window.history.pushState({ page }, '', nextHash)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
const sortOpen = ref(false)
const sortDropdown = ref(null)
const sortOptions = [
  { value: 'recent', label: 'En yeni' },
  { value: 'priceAsc', label: 'Fiyat: düşükten yükseğe' },
  { value: 'priceDesc', label: 'Fiyat: yüksekten düşüğe' },
  { value: 'ratingAsc', label: 'Puan: düşükten yükseğe' },
  { value: 'ratingDesc', label: 'Puan: yüksekten düşüğe' },
]
const sortLabels = Object.fromEntries(sortOptions.map(({ value, label }) => [value, label]))
function selectSort(value) { vm.sort.value = value; sortOpen.value = false }
function closeSortOnOutside(event) { if (!sortDropdown.value?.contains(event.target)) sortOpen.value = false }
onMounted(() => { document.addEventListener('pointerdown', closeSortOnOutside); window.addEventListener('popstate', syncPageFromHistory) })
onBeforeUnmount(() => { document.removeEventListener('pointerdown', closeSortOnOutside); window.removeEventListener('popstate', syncPageFromHistory) })
const countLabel = computed(() => `${vm.experiences.value.length} keşif`)
function remove(id) {
  deleteTarget.value = vm.experiences.value.find((entry) => entry.id === id) || null
}
function confirmRemove() {
  if (deleteTarget.value) vm.deleteExperience(deleteTarget.value.id)
  deleteTarget.value = null
}
</script>

<template>
  <div class="min-h-screen bg-paper">
    <header class="sticky top-0 z-30 border-b border-black/5 bg-paper/90 backdrop-blur-xl">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#top" class="flex items-center gap-2.5"><span class="grid h-10 w-10 place-items-center rounded-2xl bg-ink text-lime"><Utensils :size="20" /></span><span class="font-display text-xl font-extrabold tracking-tight">Bite<span class="text-leaf">Map</span></span></a>
        <nav class="hidden items-center gap-8 text-sm font-semibold sm:flex"><a href="#/" :class="currentPage === 'discoveries' ? 'text-ink' : 'text-muted transition hover:text-ink'" @click.prevent="navigatePage('discoveries')">Keşiflerim</a><a href="#/favorites" :class="currentPage === 'favorites' ? 'text-ink' : 'text-muted transition hover:text-ink'" @click.prevent="navigatePage('favorites')">Favorilerim</a></nav>
        <button class="flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-bold text-white transition hover:bg-leaf" @click="vm.openCreate"><Plus :size="17" /> <span class="hidden sm:inline">Keşif ekle</span><span class="sm:hidden">Ekle</span></button>
      </div>
    </header>

    <main v-if="currentPage !== 'favorites'" id="top" class="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
      <section v-if="currentPage === 'discoveries'" class="relative mt-7 overflow-hidden rounded-[2rem] bg-ink px-7 py-9 text-white sm:px-12 sm:py-12 lg:mt-10 lg:px-16 lg:py-16">
        <div class="absolute -right-14 -top-24 h-72 w-72 rounded-full border-[38px] border-white/[.04]"></div><div class="absolute -bottom-36 right-52 h-72 w-72 rounded-full bg-leaf/30 blur-3xl"></div>
        <div class="relative grid items-center gap-8 lg:grid-cols-[1.2fr_.8fr]">
          <div><p class="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-lime"><Sparkles :size="14" /> Kendi lezzet günlüğün</p><h1 class="max-w-xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.7rem]">Her lokma,<br /><span class="text-lime">bir keşif.</span></h1><p class="mt-5 max-w-lg text-sm leading-6 text-white/70 sm:text-base">Denediğin yemekleri, fiyatları ve küçük notlarını kaydet. Bir sonraki güzel öğle yemeğin burada başlasın.</p><button class="mt-7 inline-flex items-center gap-2 rounded-full bg-lime px-5 py-3 font-bold text-ink transition hover:bg-white" @click="vm.openCreate"><Plus :size="18" /> <span>{{ vm.experiences.value.length ? 'Keşif ekle' : 'İlk keşfini ekle' }}</span></button></div>
          <div class="hidden justify-self-end lg:block"><div class="relative h-64 w-64 rounded-full border border-white/15 p-5"><div class="grid h-full w-full place-items-center rounded-full bg-[#29453a]"><div class="grid h-24 w-24 place-items-center rounded-[2rem] bg-lime text-ink shadow-xl"><Map :size="42" /></div></div><span class="absolute right-0 top-9 grid h-11 w-11 place-items-center rounded-2xl bg-white text-leaf shadow-lg"><MapPin :size="20" /></span><span class="absolute bottom-7 left-1 grid h-11 w-11 place-items-center rounded-2xl bg-[#f5b75a] text-ink shadow-lg"><Star :size="20" class="fill-current" /></span></div></div>
        </div>
      </section>

      <section v-if="currentPage === 'discoveries'" class="mt-7 grid gap-4 sm:grid-cols-3">
        <div class="flex items-center gap-4 rounded-2xl border border-black/5 bg-white p-5 shadow-sm"><span class="grid h-11 w-11 place-items-center rounded-2xl bg-[#eef4df] text-leaf"><Utensils :size="20" /></span><div><p class="text-xs font-semibold text-muted">Toplam keşif</p><p class="mt-0.5 text-xl font-extrabold">{{ countLabel }}</p></div></div>
        <div class="flex items-center gap-4 rounded-2xl border border-black/5 bg-white p-5 shadow-sm"><span class="grid h-11 w-11 place-items-center rounded-2xl bg-[#fff5dc] text-amber-600"><Star :size="20" /></span><div><p class="text-xs font-semibold text-muted">Ortalama puan</p><p class="mt-0.5 text-xl font-extrabold">{{ vm.averageRating }} <span class="text-sm font-medium text-muted">/ 5</span></p></div></div>
        <div class="flex items-center gap-4 rounded-2xl border border-black/5 bg-white p-5 shadow-sm"><span class="grid h-11 w-11 place-items-center rounded-2xl bg-[#eaf1ee] text-leaf"><Wallet :size="20" /></span><div><p class="text-xs font-semibold text-muted">Kaydettiğin harcama</p><p class="mt-0.5 text-xl font-extrabold">{{ formatPrice(vm.totalSpend.value) }}</p></div></div>
      </section>

      <section id="discover" class="mt-12 scroll-mt-24">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div><p class="text-xs font-bold uppercase tracking-[.16em] text-leaf">{{ currentPage === 'discoveries' ? 'Lezzet arşivin' : 'Tüm kayıtların' }}</p><h2 class="mt-1 font-display text-3xl font-extrabold tracking-tight">{{ currentPage === 'discoveries' ? 'Keşiflerim' : 'Tüm keşiflerim' }} <span class="text-muted">({{ vm.experiences.value.length }})</span></h2></div>
          <div class="flex flex-wrap items-center gap-3"><button v-if="currentPage === 'all-discoveries'" class="rounded-full border border-black/10 bg-white px-4 py-2.5 text-sm font-bold" @click="navigatePage('discoveries')">Geri dön</button><button v-if="currentPage === 'discoveries'" class="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2.5 text-sm font-bold" @click="mapOpen = true"><Compass :size="16" class="text-leaf" /> Kişisel haritam</button></div>
        </div>
        <div class="mt-6 flex flex-col gap-3 md:flex-row"><div class="relative flex-1"><Search :size="18" class="absolute left-4 top-1/2 -translate-y-1/2 text-muted" /><input v-model="vm.query.value" class="w-full rounded-full border border-black/10 bg-white py-3 pl-11 pr-10 text-sm outline-none transition focus:border-leaf" placeholder="Yemek, mekân veya not ara…" /><button v-if="vm.query.value" class="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted" aria-label="Aramayı temizle" @click="vm.query.value = ''"><X :size="15" /></button></div><label class="relative"><SlidersHorizontal :size="16" class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-leaf" /><select v-model="vm.category.value" class="w-full appearance-none rounded-full border border-black/10 bg-white py-3 pl-10 pr-9 text-sm font-semibold outline-none md:w-48"><option v-for="item in vm.categories.value" :key="item">{{ item }}</option></select></label><div ref="sortDropdown" class="relative w-full md:w-64"><button type="button" class="relative w-full rounded-full border border-black/10 bg-white py-3 pl-9 pr-8 text-left text-sm font-semibold outline-none transition focus:border-leaf" aria-haspopup="listbox" :aria-expanded="sortOpen" @click.stop="sortOpen = !sortOpen"><ArrowDownUp :size="16" class="absolute left-4 top-1/2 -translate-y-1/2 text-leaf" /><span>{{ sortLabels[vm.sort.value] || sortLabels.recent }}</span><ChevronDown :size="16" class="absolute right-4 top-1/2 -translate-y-1/2 text-muted" /></button><div v-if="sortOpen" class="absolute right-0 top-full z-40 mt-1 w-full overflow-hidden rounded-xl border border-black/10 bg-white shadow-card" role="listbox" aria-label="Sıralama seçeneği"><button v-for="option in sortOptions" :key="option.value" type="button" class="w-full whitespace-normal break-words px-4 py-2.5 text-left text-sm leading-5 transition hover:bg-[#f2f7ec]" :class="vm.sort.value === option.value ? 'bg-[#eef4df] font-semibold text-ink' : 'text-[#3d4942]'" role="option" :aria-selected="vm.sort.value === option.value" @click="selectSort(option.value)">{{ option.label }}</button></div></div></div>
        <div v-if="vm.filteredExperiences.value.length" class="mt-6 scroll-mt-24 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"><ExperienceCard v-for="item in visibleExperiences" :key="item.id" :experience="item" @edit="vm.openEdit" @delete="remove" @favorite="vm.toggleFavoriteExperience" /></div>
        <div v-if="currentPage === 'discoveries' && vm.filteredExperiences.value.length > 6" class="mt-7 flex justify-center"><button class="rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-bold transition hover:border-leaf hover:text-leaf" @click="navigatePage('all-discoveries')">Daha fazla</button></div>
        <div v-if="!vm.filteredExperiences.value.length" class="mt-6 scroll-mt-24 rounded-[1.5rem] border border-dashed border-[#cdd5cc] bg-white/70 px-6 py-14 text-center"><span class="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#eef4df] text-leaf"><Search :size="24" /></span><h3 class="mt-4 font-display text-xl font-extrabold">{{ vm.experiences.value.length ? 'Bu aramayla eşleşen keşif yok' : 'Lezzet arşivin henüz boş' }}</h3><p class="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">{{ vm.experiences.value.length ? 'Başka bir yemek veya mekân adı dene.' : 'İlk yemeğini ekle; fiyatını, puanını ve küçük notunu burada sakla.' }}</p><button v-if="!vm.experiences.value.length" class="mt-5 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white" @click="vm.openCreate">İlk keşfini kaydet</button></div>
      </section>
      <footer class="mt-16 border-t border-black/5 pt-6 text-center text-xs text-muted">BiteMap · Her lokmanın bir hikâyesi var.</footer>
    </main>
    <FavoritesView v-else :experiences="vm.experiences.value" @edit="vm.openEdit" @delete="remove" @favorite="vm.toggleFavoriteExperience" @browse="navigatePage('discoveries')" />
    <ExperienceEditor :open="vm.editorOpen.value" :experience="vm.editing.value" @close="vm.closeEditor" @save="vm.saveExperience" />
    <PersonalMapDialog v-if="mapOpen" :experiences="vm.experiences.value" @close="mapOpen = false" @add="mapOpen = false; vm.openCreate()" />
    <ConfirmDialog :open="Boolean(deleteTarget)" :item-name="deleteTarget?.name || ''" @close="deleteTarget = null" @confirm="confirmRemove" />
  </div>
</template>
