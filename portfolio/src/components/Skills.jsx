import { skills } from '../data'

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 bg-blue-950 py-20 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-extrabold">Skills and technologies</h2>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {skills.map((group) => (
            <div key={group.title}>
              <h3 className="font-bold text-amber-400">{group.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md bg-blue-900 px-3 py-1.5 text-sm font-semibold"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}