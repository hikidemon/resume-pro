import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useLang } from '../i18n/LanguageContext'
import LiveProjectButton from './LiveProjectButton'

const projects = [
  {
    num: '01',
    name: 'Emerald City',
    desc: 'CRM-система для школы',
    stack: 'Vue 3 / TS / Element Plus / Pinia / GSAP',
    github: 'https://github.com/hikidemon/school',
    imgs: ['/emerald-auth.jpg', '/emerald-schedule.jpg', '/emerald-students.jpg'],
  },
  {
    num: '02',
    name: 'Nebula Odyssey',
    desc: '3D-игра в браузере',
    stack: 'Next.js 15 / Three.js / R3F / shadcn/ui',
    github: 'https://github.com/hikidemon/nebula-odyssey',
    imgs: ['/nebula-odyssey.png', '/nebula-4.jpg', '/nebula-3.jpg'],
  },
  {
    num: '03',
    name: 'Massage',
    desc: 'Сайт онлайн-записи',
    stack: 'React 19 / TS / Supabase / Framer Motion',
    github: 'https://github.com/hikidemon/yurkova-marina-massage',
    imgs: ['/m2.jpg', '/m1.png', '/m3.jpg'],
  },
  {
    num: '04',
    name: 'NovaDash',
    desc: 'Набор кастомных дашбордов с аналитикой, финансами и e-commerce метриками',
    stack: 'React 18 / TS / shadcn/ui / Recharts',
    github: '',
    imgs: ['/novadash-analytics.jpg', '/novadash-ecommerce.jpg', '/novadash-finance.jpg'],
  },
  {
    num: '05',
    name: 'NodeForge',
    desc: 'Production-ready REST API с JWT аутентификацией, валидацией и тестами',
    stack: 'Express.js / MongoDB / JWT / Jest',
    github: '',
    imgs: ['/nodeforge-api.svg', '/nodeforge-jwt.svg', '/nodeforge-rest.svg'],
  },
]

function ProjectCard({ project, index }: { project: { num: string; name: string; desc: string; stack: string; github?: string; imgs: string[] }; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const totalCards = projects.length
  const targetScale = 1 - (totalCards - 1 - index) * 0.03
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale])

  return (
    <div ref={ref} className="h-[92vh] flex items-start justify-center sticky top-24 md:top-32" style={{ top: `${index * 28}px` }}>
      <motion.div
        style={{ scale }}
        className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 sm:p-7 md:p-9"
      >
        <div className="flex items-start justify-between mb-5 sm:mb-7">
          <div className="flex items-start gap-3 sm:gap-4 md:gap-6">
            <span className="font-black text-[#D7E2EA] leading-none" style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}>
              {project.num}
            </span>
            <div className="flex flex-col pt-3">
              <span className="text-[#D7E2EA] font-medium uppercase text-sm sm:text-base">{project.name}</span>
              <span className="text-[#D7E2EA]/60 font-light text-xs sm:text-sm">{project.desc}</span>
              <span className="text-[#B600A8] font-light text-[10px] sm:text-xs mt-1">{project.stack}</span>
            </div>
          </div>
          {project.github && <LiveProjectButton href={project.github} />}
        </div>
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {project.imgs.map((src, i) => (
            <img key={i} src={src} alt="" className="w-full rounded-[24px] sm:rounded-[32px] md:rounded-[40px] object-cover aspect-[4/3]" loading="lazy" />
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default function ProjectsSection() {
  const { t } = useLang()

  return (
    <section id="projects" className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 relative px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      <h2 className="hero-heading font-black uppercase text-center mb-16 sm:mb-20 md:mb-28" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
        {t.projects.title}
      </h2>
      <div className="max-w-7xl mx-auto">
        {projects.map((project, i) => (
          <ProjectCard key={project.num} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
