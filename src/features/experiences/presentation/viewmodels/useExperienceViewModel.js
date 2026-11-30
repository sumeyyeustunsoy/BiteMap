import { computed, ref } from 'vue'
import { createExperience } from '../../domain/entities/Experience.js'
import { LocalExperienceRepository } from '../../data/repositories/LocalExperienceRepository.js'

export function useExperienceViewModel() {
  const repository = new LocalExperienceRepository()
  // Eski kayıtlarda fiyat boş/metin olarak kalmışsa toplamı NaN'a düşürme.
  const experiences = ref(repository.getAll().map((item) => {
    const price = Number(item.price)
    return { ...item, price: Number.isFinite(price) ? price : 0 }
  }))
  const query = ref('')
  const category = ref('Tümü')
  const sort = ref('recent')
  const sortComparators = {
    recent: (a, b) => b.date.localeCompare(a.date),
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
    ratingAsc: (a, b) => a.rating - b.rating,
    ratingDesc: (a, b) => b.rating - a.rating,
  }
  const editorOpen = ref(false)
  const editing = ref(null)

  const categories = computed(() => ['Tümü', ...new Set(experiences.value.map((item) => item.category))])
  const filteredExperiences = computed(() => {
    const normalized = query.value.trim().toLocaleLowerCase('tr-TR')
    return experiences.value
      .filter((item) => category.value === 'Tümü' || item.category === category.value)
      .filter((item) => !normalized || `${item.name} ${item.place} ${item.note} ${item.category}`.toLocaleLowerCase('tr-TR').includes(normalized))
      .sort(sortComparators[sort.value] || sortComparators.recent)
  })
  const averageRating = computed(() => experiences.value.length ? (experiences.value.reduce((sum, item) => sum + item.rating, 0) / experiences.value.length).toFixed(1) : '—')
  const totalSpend = computed(() => experiences.value.reduce((sum, item) => {
    const price = Number(item.price)
    return sum + (Number.isFinite(price) ? price : 0)
  }, 0))

  function persist() { repository.saveAll(experiences.value) }
  function openCreate() { editing.value = null; editorOpen.value = true }
  function openEdit(item) { editing.value = { ...item }; editorOpen.value = true }
  function closeEditor() { editorOpen.value = false; editing.value = null }
  function saveExperience(input) {
    const experience = createExperience({ ...input, id: editing.value?.id })
    if (editing.value) experiences.value = experiences.value.map((item) => item.id === experience.id ? experience : item)
    else experiences.value = [experience, ...experiences.value]
    persist(); closeEditor()
  }
  function deleteExperience(id) {
    experiences.value = experiences.value.filter((item) => item.id !== id)
    persist()
  }
  function toggleFavoriteExperience(id) {
    experiences.value = experiences.value.map((item) => item.id === id ? { ...item, isFavorite: !item.isFavorite } : item)
    persist()
  }

  return { experiences, filteredExperiences, categories, query, category, sort, editorOpen, editing, averageRating, totalSpend, openCreate, openEdit, closeEditor, saveExperience, deleteExperience, toggleFavoriteExperience }
}
