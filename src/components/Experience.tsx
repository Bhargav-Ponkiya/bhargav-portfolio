import { jobs } from "@/content/experience";
import Timeline from "./Timeline";

// Highlights the **marked** part.
function Marked({ text }: { text: string }) {
  return text
    .split("**")
    .map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

export default function Experience() {
  return (
    <section id="experience" className="section bg-tint" aria-labelledby="experience-title">
      <div className="wrap">
        <h2 id="experience-title" className="section-title">
          Experience
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-soft">
          I started before I finished my degree. Since then: healthcare tools, an online
          shop, compliance and payments software, and now leading engineering at an AI startup.
        </p>
        <Timeline />

        <div className="mt-10">
          {jobs.map((job) => (
            <article
              key={job.id}
              id={job.id}
              className="rise grid gap-x-16 gap-y-5 border-t border-line py-9 lg:grid-cols-[1fr_2.2fr]"
            >
              <div>
                <h3 className="text-2xl">{job.company}</h3>
                <p className="mt-1.5 text-lg font-semibold">{job.role}</p>
                <p className="text-soft">{job.dates}</p>
                <p className="text-soft">{job.place}</p>
              </div>
              <div className="max-w-3xl">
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
                <p className="mt-5 text-[0.9375rem] text-soft">
                  <strong className="font-semibold text-ink">Tools:</strong> {job.tools}
                </p>
              </div>
            </article>
          ))}
          <div className="grid gap-x-16 gap-y-2 border-t border-line pt-9 lg:grid-cols-[1fr_2.2fr]">
            <h3 className="text-2xl">Education</h3>
            <div>
              <p className="text-lg font-semibold">B.Tech, Computer Science and Engineering</p>
              <p className="text-soft">
                Parul Institute of Technology, 2019 – 2023, CGPA 8.2 of 10
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
