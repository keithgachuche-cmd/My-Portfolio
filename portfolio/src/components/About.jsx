import { profile, education } from '../data'

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold">About me</h2>
          {profile.about.map((paragraph) => (
            <p key={paragraph} className="mt-4 leading-8 text-slate-600">
              {paragraph}
            </p>
          ))}
        </div>

        <div>
          <h2 className="text-3xl font-extrabold">Education</h2>
          <div className="mt-4 border-l-2 border-amber-400 pl-6">
            <p className="text-sm font-semibold text-slate-500">{education.when}</p>
            <h3 className="text-lg font-bold">{education.school}</h3>
            <p className="mt-1 text-slate-600">{education.detail}</p>
          </div>
        </div>
      </div>
    </section>
  )
}