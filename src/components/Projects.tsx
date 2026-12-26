import Image from "next/image";
import { projects } from "@/content/projects";

export default function Projects() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="wrap">
        <h2 id="work-title" className="section-title">
          Open them yourself
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-soft">
          My own projects, from the idea to the hosting. No account needed, and the code
          is public.
        </p>

        {projects.map((p) => (
          <article
            key={p.id}
            id={p.id}
            aria-labelledby={`${p.id}-title`}
            className="mt-16 lg:mt-24"
          >
            <a
              href={p.live}
              target="_blank"
              rel="noopener"
              tabIndex={-1}
              aria-hidden="true"
              className={`panel-${p.id} block overflow-hidden rounded-xl px-4 pt-4 sm:px-12 sm:pt-12 lg:px-20 lg:pt-16`}
            >
              <Image
                src={p.image.full}
                alt={p.image.alt}
                sizes="(min-width: 82rem) 1070px, 85vw"
                className="hidden w-full rounded-t-lg sm:block"
              />
              <Image
                src={p.image.small}
                alt={p.image.alt}
                sizes="90vw"
                className="w-full rounded-t-lg sm:hidden"
              />
            </a>

            <div className="mt-8 grid gap-x-16 gap-y-8 lg:grid-cols-2">
              <div>
                <h3 id={`${p.id}-title`} className="text-3xl sm:text-4xl">
                  {p.name}
                </h3>
                <p className="mt-3 text-xl font-semibold leading-snug">{p.audience}</p>
                <p className="mt-4 max-w-xl text-soft">{p.description}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <a href={p.live} target="_blank" rel="noopener" className="button button-solid">
                    Open {p.name}
                  </a>
                  <a href={p.code} target="_blank" rel="noopener" className="link py-2">
                    {p.name} code on GitHub
                  </a>
                </div>
                {p.coldStart && (
                  <p className="mt-3 text-[0.9375rem] text-soft">{p.coldStart}</p>
                )}
              </div>

              <div>
                <dl>
                  {p.results.map((r) => (
                    <div
                      key={r.label}
                      className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4 border-t border-line py-3 sm:grid-cols-[10rem_1fr]"
                    >
                      <dt className="col-start-2 row-start-1">{r.label}</dt>
                      <dd className="col-start-1 row-start-1 whitespace-nowrap text-2xl font-bold tracking-tight sm:text-3xl">
                        {r.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="space-y-2 border-t border-line pt-4 text-[0.9375rem] text-soft">
                  <p>
                    {p.source.text}{" "}
                    <a href={p.source.url} target="_blank" rel="noopener" className="link inline-block py-1.5 text-ink">
                      How it was measured
                    </a>
                  </p>
                  <p>{p.limit}</p>
                  <p>Built with {p.stack}.</p>
                </div>
              </div>
            </div>
          </article>
        ))}

      </div>
    </section>
  );
}
