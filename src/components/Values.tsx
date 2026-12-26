import { values } from "@/content/values";

export default function Values() {
  return (
    <section id="how-i-work" className="section" aria-labelledby="values-title">
      <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.5fr]">
        <div className="self-start lg:sticky lg:top-28">
          <h2 id="values-title" className="section-title">
            How I work
          </h2>
          <p className="mt-5 max-w-md text-xl leading-snug">
            AI can write code for anyone now. It can’t care whether your product works.
            When I commit to something, I do.
          </p>
        </div>
        <ul className="space-y-11">
          {values.map((v) => (
            <li key={v.title}>
              <h3 className="text-[1.75rem] leading-tight sm:text-4xl">{v.title}</h3>
              <p className="mt-3 max-w-2xl text-lg">{v.text}</p>
              <p className="mt-2 max-w-2xl text-soft">{v.proof}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
