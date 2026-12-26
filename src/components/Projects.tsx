import Image from "next/image";
import Tilt from "./Tilt";
import { projects } from "@/content/projects";

export default function Projects() {
  return (
    <section id="projects" className="section bg-tint" aria-labelledby="projects-title">
      <div className="wrap">
        <h2 id="projects-title" className="section-title">
          Personal projects
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-soft">
          Built on my own, from the idea to the hosting. You can try all four online without
          an account, and the code is public.
        </p>

        <div className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {projects.map((p) => (
            <article key={p.id} className="rise" aria-labelledby={`${p.id}-title`}>
              <Tilt>
              <a
                href={p.live}
                target="_blank"
                rel="noopener"
                tabIndex={-1}
                aria-hidden="true"
                className={`panel-${p.id} block aspect-[16/9] overflow-hidden rounded-xl px-6 pt-6 sm:px-10 sm:pt-8`}
              >
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  sizes="(min-width: 82rem) 520px, (min-width: 48rem) 42vw, 85vw"
                  className="w-full rounded-t-md"
                />
              </a>
              </Tilt>
              <h3 id={`${p.id}-title`} className="mt-5 text-2xl sm:text-3xl">
                {p.name}
              </h3>
              <p className="mt-2 text-lg font-semibold leading-snug">{p.promise}</p>
              <p className="mt-3 text-soft">{p.how}</p>
              <p className="mt-3">
                <strong className="font-semibold">Tested:</strong> {p.result}{" "}
                <a href={p.source} target="_blank" rel="noopener" className="link">
                  How<span className="sr-only"> {p.name} was tested</span>
                </a>
              </p>
              <p className="mt-3 text-[0.9375rem] text-soft">{p.stack}</p>
              <div className="mt-3 flex flex-wrap gap-x-6">
                <a href={p.live} target="_blank" rel="noopener" className="link py-2">
                  Open {p.name}
                </a>
                <a href={p.code} target="_blank" rel="noopener" className="link py-2">
                  Code<span className="sr-only"> of {p.name}</span>
                </a>
              </div>
              {p.note && <p className="text-[0.9375rem] text-soft">{p.note}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
