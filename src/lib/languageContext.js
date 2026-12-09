import { createContext, useContext } from 'react'

// Contextul de limbă al layout-ului principal (provider în App.jsx).
export const LanguageContext = createContext()

export function useLanguage() {
  return useContext(LanguageContext)
}
