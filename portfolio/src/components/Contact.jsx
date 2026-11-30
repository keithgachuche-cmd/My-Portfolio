import { profile } from '../data'

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-extrabold">Let’s work together</h2>
        <p className="mt-2 max-w-xl text-slate-600">
          I’m looking for my first full stack developer role. Send me a message
          and I’ll get back to you.
        </p>

        <a
          href={`https://mail.google.com/mail/?view=cm&to=${profile.email}&su=Hello%20Keith`}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-3 rounded-md bg-blue-900 px-7 py-4 text-base font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-800"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
          Email me
        </a>

        <div className="mt-8 flex gap-6 text-sm font-bold text-blue-900">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
