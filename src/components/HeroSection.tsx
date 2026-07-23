import { useLang } from '../i18n/LanguageContext'
import LangSwitcher from '../i18n/LangSwitcher'
import FadeIn from './FadeIn'
import Magnet from './Magnet'
import ContactButton from './ContactButton'

export default function HeroSection() {
  const { t } = useLang()
  const navLinks = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.skills, href: '#services' },
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.contact, href: '#contact' },
  ]

  return (
    <section className="h-screen flex flex-col relative overflow-x-clip">
      <FadeIn as="nav" delay={0} y={-20} className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200"
          >
            {link.label}
          </a>
        ))}
        <LangSwitcher />
      </FadeIn>

      <div className="flex-1 flex flex-col justify-center relative overflow-hidden">
        <FadeIn as="div" delay={0.15} y={40}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none w-full text-[7vw] sm:text-[8vw] md:text-[9vw] lg:text-[10vw] mt-6 sm:mt-4 md:-mt-5">
            {t.hero.greeting}
          </h1>
        </FadeIn>
      </div>

      <div className="flex justify-between items-end pb-7 sm:pb-8 md:pb-10 px-6 md:px-10">
        <FadeIn as="div" delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            {t.hero.subtitle}
          </p>
        </FadeIn>
        <FadeIn as="div" delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>

      <Magnet padding={150} strength={3} activeTransition="transform 0.3s ease-out" inactiveTransition="transform 0.6s ease-in-out" className="absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0">
        <img
          src="/me.png"
          alt="Никита"
          className="w-full h-auto"
        />
      </Magnet>
    </section>
  )
}
