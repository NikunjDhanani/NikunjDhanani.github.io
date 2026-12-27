import content from '@/lib/content.json'
import { Card, Section, Tags } from './components'

const nav = ['About', 'Work', 'Experience', 'Skills', 'Contact']

export default function Home() {
  return (
    <>
      <div className="wrap">
        <nav aria-label="Main">
          <a className="name" href="#top">Nikunj Dhanani</a>
          <div>{nav.map(x => <a key={x} href={`#${x.toLowerCase()}`}>{x}</a>)}</div>
        </nav>
        <header id="top">
          <p className="pill">Open to roles and freelance projects</p>
          <h1>Senior frontend engineer who <em>designs too.</em></h1>
          <p className="lead">React, Next.js, TypeScript and AI development for businesses and product teams.</p>
          <a className="button" href="#contact">Get in touch</a>
        </header>
      </div>

      <main>
        <Section id="about" number="01" title="About" note="What I bring to your team.">
          <div className="about">
            <p className="statement">I turn ambitious product ideas into <em>fast, accessible web applications</em> that people enjoy using.</p>
            <div>{content.about.map(x => <p key={x} className="muted">{x}</p>)}</div>
          </div>
          <div className="stats">
            {content.stats.map(s => <div key={s.value}><strong>{s.value}</strong><span>{s.label}</span></div>)}
          </div>
        </Section>

        <Section id="work" number="02" title="Selected work" note="A web application first, then websites.">
          <div className="stack">
            {content.apps.map((w, i) => <Card key={w.name} work={w} featured reverse={i % 2 === 1} />)}
          </div>
          <h3 className="subheading">Websites I have built</h3>
          <div className="grid two">{content.sites.slice(0, 2).map(w => <Card key={w.name} work={w} />)}</div>
          <div className="grid three">{content.sites.slice(2).map(w => <Card key={w.name} work={w} />)}</div>
        </Section>

        <Section id="experience" number="03" title="Experience" note="Where I have worked." warm>
          {content.jobs.map(job => (
            <div className="job" key={job.period}>
              <div>
                <p className="period">{job.period}</p>
                <h3>{job.role}</h3>
                <p className="muted">{job.company}</p>
              </div>
              <div>
                <ul className="points">{job.points.map(x => <li key={x}>{x}</li>)}</ul>
                <Tags items={job.tags} />
              </div>
            </div>
          ))}
        </Section>

        <Section id="projects" number="04" title="University projects" note="Web applications and machine learning.">
          <div className="grid projects">
            {content.projects.map(p => (
              <div key={p.name}><h3>{p.name}</h3><p className="muted">{p.text}</p><Tags items={p.tags} /></div>
            ))}
          </div>
        </Section>

        <Section id="skills" number="05" title="Skills" note="Tools and ways of working." warm>
          <div className="grid skills">
            {content.skills.map(s => <div key={s.name}><h3>{s.name}</h3><p className="muted">{s.text}</p></div>)}
          </div>
        </Section>

        <Section id="education" number="06" title="Education" note="Degrees, certifications and achievements.">
          {content.degrees.map(d => <p className="row" key={d.name}><strong>{d.name}</strong><br />{d.detail}</p>)}
          <h3 className="listing">Certifications</h3>
          {content.certifications.map(x => <p className="row" key={x}>{x}</p>)}
          <h3 className="listing">Achievements</h3>
          {content.achievements.map(x => <p className="row" key={x}>{x}</p>)}
        </Section>
      </main>

      <footer id="contact">
        <h2>Let&apos;s work together.</h2>
        <div>
          <a href="mailto:nikunjdhanani024@gmail.com">nikunjdhanani024@gmail.com</a>
          <a href="tel:+447880205836">+44 7880 205836</a>
          <a href="https://www.linkedin.com/in/nikdhanani" target="_blank" rel="noopener">LinkedIn</a>
        </div>
      </footer>
    </>
  )
}
