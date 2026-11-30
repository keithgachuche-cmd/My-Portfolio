import { useEffect, useState } from 'react'
import { profile } from '../data'
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons'
import photo from '../assets/Torrez_pic.jpeg'

// Set to true for a black and white look
const GRAYSCALE = false

// Types the title once, then stays on screen
function useTyping(word) {
  const [text, setText] = useState('')

  useEffect(() => {
    if (text === word) return
    const timer = setTimeout(() => {
      setText(word.slice(0, text.length + 1))
    }, 90)
    return () => clearTimeout(timer)
  }, [text, word])

  return text
}

export default function Hero() {
  const typed = useTyping(profile.roles[0])

  const socials = [
    { label: 'GitHub', href: profile.github, icon: <GithubIcon /> },
    { label: 'LinkedIn', href: profile.linkedin, icon: <LinkedinIcon /> },
    { label: 'Email', href: `mailto:${profile.email}`, icon: <MailIcon /> },
  ]

  return (
    <section
      id="home"
      className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24"
    >
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-800">
          <span className="h-2 w-2 rounded-full bg-amber-500" />
          Open to full stack roles
        </span>
        <p className="mt-5 text-sm font-semibold uppercase tracking-widest text-slate-500">
          Hello, I’m
        </p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight md:text-5xl">
          {profile.name}
        </h1>
        <h2 className="mt-3 min-h-10 text-2xl font-bold text-blue-900 md:text-3xl">
          {typed}
          <span className="animate-pulse">|</span>
        </h2>
        <p className="mt-4 max-w-md text-lg leading-8 text-slate-600">
          {profile.intro}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={profile.resume}
            download
            className="rounded-md bg-blue-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            className="rounded-md border-2 border-blue-900 px-5 py-3 text-sm font-bold text-blue-900 transition hover:bg-blue-50"
          >
            Contact Me
          </a>
        </div>

        <div className="mt-8 flex gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="flex h-10 w-10 items-center justify-center rounded-md bg-slate-100 text-blue-900 transition hover:bg-blue-900 hover:text-white"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <div className="relative h-80 w-80 overflow-hidden rounded-full border-4 border-blue-900 bg-white shadow-xl sm:h-96 sm:w-96 md:h-[26rem] md:w-[26rem]">
          <img
            src={photo}
            alt={profile.name}
            className={`h-full w-full object-cover object-[50%_40%] ${
              GRAYSCALE ? 'grayscale' : ''
            }`}
          />
        </div>
      </div>
    </section>
  )
}