import { checks } from "@/content/projects";

export default function Checks() {
  return (
    <section className="section bg-tint" aria-labelledby="checks-title">
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.5fr]">
        <h2 id="checks-title" className="section-title">
          Check how I work
        </h2>
        <ul>
          {checks.map((c) => (
            <li
              key={c.claim}
              className="grid gap-x-8 gap-y-2 border-t border-line py-5 sm:grid-cols-[1fr_auto] sm:items-center"
            >
              <div>
                <h3 className="text-xl">{c.claim}</h3>
                <p className="mt-1.5 max-w-lg text-soft">{c.detail}</p>
              </div>
              <a href={c.url} target="_blank" rel="noopener" className="link py-1">
                {c.link}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
