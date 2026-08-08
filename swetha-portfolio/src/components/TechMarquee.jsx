import { techStack } from '../data/portfolioData'

const all = Object.values(techStack).flat()
const loop = [...all, ...all]

export default function TechMarquee() {
  return (
    <section className="relative overflow-hidden py-10">
      <div className="flex w-max animate-marquee gap-4 whitespace-nowrap">
        {loop.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="glass rounded-full px-5 py-2 font-mono text-xs text-white/55"
          >
            {tech}
          </span>
        ))}
      </div>
    </section>
  )
}
