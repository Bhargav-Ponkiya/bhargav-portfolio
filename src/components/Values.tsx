import { values } from "@/content/values";
import Tile from "./Tile";

export default function Values() {
  return (
    <section id="how-i-work" className="section" aria-labelledby="values-title">
      <div className="wrap">
        <h2 id="values-title" className="section-title">
          How I work
        </h2>
        <p className="mt-5 max-w-2xl text-balance text-xl leading-snug">
          AI can write code for anyone now. It can’t care whether your product works. I do.
        </p>
        <ul className="values mt-10">
          {values.map((v, i) => (
            <li key={v.title}>
              <Tile set="values" index={i} className="values-tile" />
              <h3 className="text-2xl leading-tight">{v.title}</h3>
              <div className="space-y-2.5">
                <p>{v.text}</p>
                {v.proof && <p className="text-soft">{v.proof}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
