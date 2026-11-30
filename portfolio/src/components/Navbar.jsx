import { profile } from '../data'

const links = ['Home', 'Work', 'Skills', 'About', 'Contact']

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#home"
          className="font-script text-3xl font-bold leading-none text-blue-900"
        >
          {profile.name}
        </a>

        <ul className="hidden gap-8 text-sm font-semibold md:flex">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="text-slate-700 transition hover:text-blue-900"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="rounded-md bg-blue-900 px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-800"
        >
          Hire me
        </a>
      </div>
    </nav>
  )
}