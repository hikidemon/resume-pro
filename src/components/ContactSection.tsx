import { useLang } from '../i18n/LanguageContext'

export default function ContactSection() {
  const { t } = useLang()

  return (
    <section id="contact" className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 relative px-5 sm:px-8 md:px-10 py-16 sm:py-20">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-6 sm:gap-8">
        <h2 className="hero-heading font-black uppercase text-center leading-none" style={{ fontSize: 'clamp(2rem, 8vw, 90px)' }}>
          {t.contact.title}
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 z-10">
          <a href="tel:+79069265265" className="group flex items-center gap-3 px-5 py-3 rounded-2xl border border-[#D7E2EA]/10 bg-[#D7E2EA]/5 hover:bg-[#D7E2EA]/10 transition-all duration-300">
            <svg className="w-5 h-5 text-[#B600A8] group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
            <span className="text-[#D7E2EA]/70 group-hover:text-[#D7E2EA] font-light text-sm sm:text-base transition-colors">{t.contact.phone}</span>
          </a>
          <a href="mailto:4alldamn@gmail.com" className="group flex items-center gap-3 px-5 py-3 rounded-2xl border border-[#D7E2EA]/10 bg-[#D7E2EA]/5 hover:bg-[#D7E2EA]/10 transition-all duration-300">
            <svg className="w-5 h-5 text-[#B600A8] group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
            <span className="text-[#D7E2EA]/70 group-hover:text-[#D7E2EA] font-light text-sm sm:text-base transition-colors">{t.contact.email}</span>
          </a>
          <a href="https://t.me/sakuradiete" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 px-5 py-3 rounded-2xl border border-[#D7E2EA]/10 bg-[#D7E2EA]/5 hover:bg-[#D7E2EA]/10 transition-all duration-300">
            <svg className="w-5 h-5 text-[#B600A8] group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
            <span className="text-[#D7E2EA]/70 group-hover:text-[#D7E2EA] font-light text-sm sm:text-base transition-colors">{t.contact.telegram}</span>
          </a>
          <a href="https://github.com/hikidemon" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 px-5 py-3 rounded-2xl border border-[#D7E2EA]/10 bg-[#D7E2EA]/5 hover:bg-[#D7E2EA]/10 transition-all duration-300">
            <svg className="w-5 h-5 text-[#B600A8] group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12 24 5.37 18.63 0 12 0z" /></svg>
            <span className="text-[#D7E2EA]/70 group-hover:text-[#D7E2EA] font-light text-sm sm:text-base transition-colors">{t.contact.github}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
