import { useLang } from '../i18n/LanguageContext'
import FadeIn from './FadeIn'

function FadeInItem({ item, index }: { item: { num: string; name: string; desc: string }; index: number }) {
  return (
    <FadeIn delay={index * 0.1} className="flex items-start gap-4 sm:gap-6 md:gap-10 py-8 sm:py-10 md:py-12 border-b border-[rgba(12,12,12,0.15)] last:border-b-0">
      <span className="font-black text-[#0C0C0C] flex-shrink-0 leading-none" style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}>
        {item.num}
      </span>
      <div className="flex flex-col justify-center">
        <h3 className="font-medium uppercase text-[#0C0C0C]" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
          {item.name}
        </h3>
        <p className="font-light leading-relaxed max-w-2xl opacity-60 text-[#0C0C0C]" style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}>
          {item.desc}
        </p>
      </div>
    </FadeIn>
  )
}

export default function ServicesSection() {
  const { t } = useLang()

  return (
    <section id="services" className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      <h2 className="text-[#0C0C0C] font-black uppercase text-center mb-16 sm:mb-20 md:mb-28" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
        {t.services.title}
      </h2>
      <div className="max-w-5xl mx-auto">
        {t.services.items.map((item, i) => (
          <FadeInItem key={i + 1} item={{ num: `0${i + 1}`, ...item }} index={i} />
        ))}
      </div>
    </section>
  )
}
