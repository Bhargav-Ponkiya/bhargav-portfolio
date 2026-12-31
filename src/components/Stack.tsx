import { stack } from "@/content/experience";
import Tile from "./Tile";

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
        <dl className="stack mt-10">
          {stack.map((s, i) => (
            <div key={s.layer}>
              <Tile set="stack" index={i} className="stack-tile" />
              <dt className="text-2xl font-bold tracking-tight [font-stretch:114%]">{s.layer}</dt>
              <dd className="stack-tools font-semibold leading-snug">{s.tools}</dd>
              <dd className="mt-2 text-[0.9375rem] text-soft">{s.used}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
