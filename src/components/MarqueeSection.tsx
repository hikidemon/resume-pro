import { useEffect, useRef } from 'react'

interface SkillCardProps {
  name: string
  gradient: string
  icon: string
}

const row1Skills: SkillCardProps[] = [
  { name: 'Vue.js', gradient: 'from-[#42b883] to-[#35495e]', icon: '⚡' },
  { name: 'React', gradient: 'from-[#61dafb] to-[#20232a]', icon: '⚛️' },
  { name: 'TypeScript', gradient: 'from-[#3178c6] to-[#235a97]', icon: '📘' },
  { name: 'Tailwind', gradient: 'from-[#38bdf8] to-[#0ea5e9]', icon: '🎨' },
  { name: 'Next.js', gradient: 'from-[#000] to-[#333]', icon: '▲' },
  { name: 'Framer Motion', gradient: 'from-[#0055ff] to-[#aa00ff]', icon: '✨' },
  { name: 'UI/UX', gradient: 'from-[#ff6b6b] to-[#ee5a24]', icon: '🎯' },
  { name: 'Figma', gradient: 'from-[#f24e1e] to-[#a259ff]', icon: '🖌️' },
  { name: 'GSAP', gradient: 'from-[#88ce02] to-[#5a8c01]', icon: '🌀' },
  { name: 'Pinia', gradient: 'from-[#ffd859] to-[#f0c040]', icon: '🍍' },
]

const row2Skills: SkillCardProps[] = [
  { name: 'Node.js', gradient: 'from-[#339933] to-[#236b24]', icon: '💚' },
  { name: 'Git', gradient: 'from-[#f05032] to-[#c43c1e]', icon: '🔀' },
  { name: 'API', gradient: 'from-[#7c3aed] to-[#4f46e5]', icon: '🔌' },
  { name: 'SCSS', gradient: 'from-[#c6538c] to-[#a03d6f]', icon: '💅' },
  { name: 'Element Plus', gradient: 'from-[#409eff] to-[#2d7fd3]', icon: '🧩' },
  { name: 'Three.js', gradient: 'from-[#000] to-[#444]', icon: '🌐' },
  { name: 'Supabase', gradient: 'from-[#3ecf8e] to-[#1e8a5e]', icon: '🔥' },
  { name: 'Vitest', gradient: 'from-[#729b1a] to-[#527010]', icon: '🧪' },
  { name: 'shadcn/ui', gradient: 'from-[#000] to-[#222]', icon: '📦' },
  { name: 'Express', gradient: 'from-[#666] to-[#333]', icon: '🚀' },
]

function SkillCard({ name, gradient, icon }: SkillCardProps) {
  return (
    <div
      className={`w-[420px] h-[270px] rounded-2xl flex-shrink-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br ${gradient} marquee-img`}
    >
      <span className="text-6xl sm:text-7xl">{icon}</span>
      <span className="text-white font-bold uppercase tracking-wider text-xl sm:text-2xl">{name}</span>
    </div>
  )
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const row1Ref = useRef<HTMLDivElement>(null)
  const row2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const scrollVal = (window.scrollY - rect.top + window.innerHeight) * 0.3
      if (row1Ref.current) {
        row1Ref.current.style.transform = `translate3d(${scrollVal}px, 0, 0)`
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translate3d(${-scrollVal}px, 0, 0)`
      }
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const row1 = [...row1Skills, ...row1Skills]
  const row2 = [...row2Skills, ...row2Skills]

  return (
    <section ref={sectionRef} className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden">
      <div ref={row1Ref} className="flex gap-3 mb-3" style={{ willChange: 'transform' }}>
        {row1.map((skill, i) => (
          <SkillCard key={`${skill.name}-${i}`} {...skill} />
        ))}
      </div>
      <div ref={row2Ref} className="flex gap-3" style={{ willChange: 'transform' }}>
        {row2.map((skill, i) => (
          <SkillCard key={`${skill.name}-${i}`} {...skill} />
        ))}
      </div>
    </section>
  )
}
