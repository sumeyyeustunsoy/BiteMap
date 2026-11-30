export function createExperience(input) {
  return {
    id: input.id || crypto.randomUUID(),
    name: input.name.trim(),
    place: input.place.trim(),
    price: Number(input.price),
    rating: Number(input.rating),
    category: input.category || 'Diğer',
    note: (input.note || '').trim(),
    date: input.date || new Date().toISOString().slice(0, 10),
    image: input.image || '',
    isFavorite: Boolean(input.isFavorite),
  }
}
