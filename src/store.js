import { create } from 'zustand'
export const useStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('kindkart-user') || 'null'),
  dark: false,
  language: 'English',
  login: (user) => { localStorage.setItem('kindkart-user', JSON.stringify(user)); set({ user }) },
  logout: () => { localStorage.removeItem('kindkart-user'); set({ user: null }) },
  toggleDark: () => set(s => ({ dark: !s.dark })),
  setLanguage: (language) => set({ language })
}))
