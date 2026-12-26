import Image from "next/image";
import portrait from "@/assets/profile.jpg";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import Scene from "./Scenes";

const FEATURED = ["storeysun", "debrief", "pulseboard", "tillpause"];

export default function Hero() {
  const featured = projects.filter((p) => FEATURED.includes(p.id));
  return (
    <section aria-labelledby="intro">
      <div className="wrap pt-8 pb-4 lg:pt-9">
        <h1
          id="intro"
          className="text-[clamp(2.5rem,7vw,5.9rem)] leading-[0.98]"
        >
          I build AI products that show their work.
        </h1>
        <div className="mt-6 flex flex-col gap-6 lg:mt-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <Image
              src={portrait}
              alt="Bhargav Ponkiya"
              sizes="72px"
              preload
              className="h-18 w-18 shrink-0 rounded-full object-cover"
            />
            <p className="max-w-lg text-lg leading-snug">
              I’m Bhargav Ponkiya, a tech lead and full-stack engineer in India.
              I take software from the first idea to a live product.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a href="#book" className="button button-solid">
              Book a 15-minute call
            </a>
            <a href={profile.cv} className="button">
              Read my CV
            </a>
          </div>
        </div>
        <p className="mt-6 text-[0.9375rem] text-soft">
          Press the buttons below. They are samples with saved pictures and answers.
        </p>
      </div>

      <div className="grid lg:grid-cols-2">
        {featured.map((project) => (
          <div key={project.id} className={`panel panel-${project.id}`}>
            <div>
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-2xl">{project.name}</h2>
                <a href={project.live} target="_blank" rel="noopener" className="link -my-2 py-2">
                  Open the real one<span className="sr-only">: {project.name}</span>
                </a>
              </div>
              <p className="mt-1.5 text-[1.0625rem] leading-snug">{project.promise}</p>
            </div>
            <Scene id={project.id} />
          </div>
        ))}
      </div>
    </section>
  );
}
