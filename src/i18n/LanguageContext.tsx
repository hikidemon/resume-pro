import { createContext, useContext, useState, type ReactNode } from 'react'
import { ru, en, type Lang, type Translations } from './translations'

type LangContext = {
  lang: Lang
  t: Translations
  toggle: () => void
}

const Ctx = createContext<LangContext>({ lang: 'ru', t: ru, toggle: () => {} })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('ru')
  const toggle = () => setLang(l => l === 'ru' ? 'en' : 'ru')
  const t = lang === 'ru' ? ru : en

  return <Ctx.Provider value={{ lang, t, toggle }}>{children}</Ctx.Provider>
}

export const useLang = () => useContext(Ctx)