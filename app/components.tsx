import type { ReactNode } from 'react'

export function Section({ id, number, title, note, warm, children }: { id: string; number: string; title: string; note: string; warm?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={warm ? 'section warm' : 'section'}>
      <div className="wrap">
        <div className="heading">
          <h2><span>{number}</span>{title}</h2>
          <p>{note}</p>
        </div>
        {children}
      </div>
    </section>
  )
}

export function Tags({ items }: { items: string[] }) {
  return <ul className="tags">{items.map(x => <li key={x}>{x}</li>)}</ul>
}

export interface Work {
  name: string; text: string; tags: string[]; image: string; width: number; height: number; alt: string
  live?: string; demo?: string
}

export function Card({ work, featured, reverse }: { work: Work; featured?: boolean; reverse?: boolean }) {
  const link = work.live ?? work.demo
  return (
    <article className={['card', featured && 'featured', reverse && 'reverse'].filter(Boolean).join(' ')}>
      <div className="shot">
        <img src={work.image} alt={work.alt} width={work.width} height={work.height} loading="lazy" />
      </div>
      <div className="body">
        <h3>{work.name}</h3>
        <p>{work.text}</p>
        <Tags items={work.tags} />
        {link && (
          <a className="more" href={link} target="_blank" rel="noopener">
            {work.live ? 'Visit live site' : 'Open live app'}<span className="hidden"> : {work.name}</span>
          </a>
        )}
      </div>
    </article>
  )
}
