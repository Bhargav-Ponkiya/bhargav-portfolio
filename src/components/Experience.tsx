import { jobs } from "@/content/experience";
import Timeline from "./Timeline";

export default function Experience() {
  return (
    <section id="experience" className="section bg-tint" aria-labelledby="experience-title">
      <div className="wrap">
        <h2 id="experience-title" className="section-title">
          Experience
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-soft">
          Healthcare tools, an online shop, compliance and payments software, and now leading
          engineering at an AI startup.
        </p>
        <Timeline />

        <div className="mt-12">
          {jobs.map((job, i) => (
            <article key={job.id} id={job.id} className={`job ${i === 0 ? "block-night" : ""}`}>
              <div>
                <p className="font-semibold text-soft">{job.dates}</p>
                <h3 className="mt-2 text-3xl">{job.company}</h3>
                <p className="mt-2 text-lg font-semibold leading-snug">{job.role}</p>
                <p className="text-soft">{job.place}</p>
              </div>
              <div>
                <p className="max-w-3xl text-xl font-semibold leading-snug">{job.summary}</p>
                <ul className="results mt-6">
                  {job.results.map((r) => (
                    <li key={r.title}>
                      {r.url ? (
                        <a href={r.url} target="_blank" rel="noopener" className="link text-lg">
                          {r.title}
                        </a>
                      ) : (
                        <strong className="text-lg font-semibold">{r.title}</strong>
                      )}
                      <span className="mt-1 block text-soft">{r.text}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-[0.9375rem] text-soft">
                  <strong className="font-semibold text-ink">Tools:</strong> {job.tools}
                </p>
              </div>
            </article>
          ))}
          <p className="mt-8">
            <strong className="font-semibold">Education:</strong> B.Tech in Computer Science and
            Engineering, Parul Institute of Technology, 2019 – 2023, CGPA 8.2 of 10
          </p>
        </div>
      </div>
    </section>
  );
}
