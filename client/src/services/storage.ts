export const storage = {
  get(key: string) {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : []
  },

  set(key: string, value: any) {
    localStorage.setItem(key, JSON.stringify(value))
  }
}