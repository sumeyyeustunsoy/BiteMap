export function createExperience(input) {
  const parsedPrice = Number(input.price)
  return {
    id: input.id || crypto.randomUUID(),
    name: input.name.trim(),
    place: input.place.trim(),
    price: Number.isFinite(parsedPrice) ? parsedPrice : 0,
    rating: Number(input.rating),
    category: input.category || 'Diğer',
    note: (input.note || '').trim(),
    date: input.date || new Date().toISOString().slice(0, 10),
    image: input.image || '',
    isFavorite: Boolean(input.isFavorite),
  }
}
