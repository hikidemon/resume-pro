import { useRef, type CSSProperties } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

function WordSpan({ word, scrollYProgress, start, end }: { word: string; scrollYProgress: any; start: number; end: number }) {
  const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1])
  return <motion.span style={{ opacity }}>{word} </motion.span>
}

interface AnimatedTextProps {
  text: string
  className?: string
  style?: CSSProperties
}

export default function AnimatedText({ text, className, style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })

  const words = text.split(' ')

  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, i) => {
        const start = i / words.length
        const end = Math.min(start + 1 / words.length, 1)
        return <WordSpan key={i} word={word} scrollYProgress={scrollYProgress} start={start} end={end} />
      })}
    </p>
  )
}
