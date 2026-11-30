import { projects } from '../data'

export default function Projects() {
  return (
    <section id="work" className="scroll-mt-16 bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-bold">Selected projects</h2>
        <p className="mt-2 text-slate-600">Two projects that are live right now.</p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <article
              key={p.title}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 flex-1 text-slate-600">{p.description}</p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-900"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex gap-4 font-semibold text-blue-900">
                <a href={p.demo} target="_blank" rel="noreferrer" className="hover:underline">
                  Live demo
                </a>
                <a href={p.code} target="_blank" rel="noreferrer" className="hover:underline">
                  Code
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}