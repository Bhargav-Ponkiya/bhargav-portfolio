import { jobs, skills } from "@/content/experience";

// Highlights the **marked** part, like the source in the Debrief sample.
function Marked({ text }: { text: string }) {
  return text
    .split("**")
    .map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="wrap">
        <h2 id="experience-title" className="section-title">
          Four years of shipping
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-soft">
          I started before I finished my degree. Since then: healthcare tools, online
          shops, compliance software, and now leading engineering at an AI startup.
        </p>

        <div className="mt-12">
          {jobs.map((job) => (
            <article
              key={job.company}
              className="grid gap-x-16 gap-y-5 border-t border-line py-8 lg:grid-cols-[1fr_2fr]"
            >
              <div>
                <h3 className="text-2xl">{job.company}</h3>
                <p className="mt-1.5 font-semibold">{job.role}</p>
                <p className="text-soft">{job.dates}</p>
                <p className="text-soft">{job.place}</p>
              </div>
              <div className="max-w-2xl">
                {job.points.length > 0 && (
                  <ul className="list-disc space-y-2 pl-5 marker:text-soft">
                    {job.points.map((point) => (
                      <li key={point}>
                        <Marked text={point} />
                      </li>
                    ))}
                  </ul>
                )}
                {job.products && (
                  <ul className="space-y-4">
                    {job.products.map((product) => (
                      <li key={product.name}>
                        {product.url ? (
                          <a href={product.url} target="_blank" rel="noopener" className="link inline-block py-1">
                            {product.name}
                          </a>
                        ) : (
                          <span className="font-semibold">{product.name}</span>
                        )}
                        <span className="block">
                          <Marked text={product.text} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <h3 className="text-2xl">Education</h3>
            <p className="mt-1.5 font-semibold">B.Tech, Computer Science</p>
            <p className="text-soft">Parul Institute of Technology</p>
            <p className="text-soft">2019 – 2023, CGPA 8.2 of 10</p>
          </div>
          <dl className="max-w-2xl">
            {skills.map(([name, list]) => (
              <div
                key={name}
                className="grid gap-x-6 border-t border-line py-3 sm:grid-cols-[11rem_1fr]"
              >
                <dt className="font-semibold">{name}</dt>
                <dd className="text-soft">{list}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
