import { stack } from "@/content/experience";

export default function Stack() {
  return (
    <section id="stack" className="section block-night" aria-labelledby="stack-title">
      <div className="wrap">
        <h2 id="stack-title" className="section-title">
          Tech stack
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-soft">
          The layers of a product, from the screen to the server, and where I worked on each.
        </p>
        <dl className="mt-10 space-y-1.5">
          {stack.map((s) => (
            <div
              key={s.layer}
              className="grid gap-x-10 gap-y-2 rounded-lg bg-tint px-5 py-5 sm:px-7 lg:grid-cols-[13rem_1.15fr_1fr] lg:items-baseline"
            >
              <dt className="text-2xl font-bold tracking-tight [font-stretch:114%]">{s.layer}</dt>
              <dd className="text-lg font-semibold leading-snug">{s.tools}</dd>
              <dd className="text-soft">{s.used}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
