const STORAGE_KEY = 'bitemap.experiences.v1'

export class LocalExperienceRepository {
  getAll() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') }
    catch { return [] }
  }

  saveAll(experiences) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(experiences))
  }
}
