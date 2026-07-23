import { useLang } from './LanguageContext'

export default function LangSwitcher() {
  const { lang, toggle } = useLang()

  return (
    <button
      onClick={toggle}
      className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200"
    >
      {lang === 'ru' ? 'EN' : 'RU'}
    </button>
  )
}