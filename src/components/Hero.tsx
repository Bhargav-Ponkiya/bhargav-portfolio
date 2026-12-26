import Image from "next/image";
import poster from "@/assets/hero-poster.webp";
import { profile } from "@/content/profile";
import Scene from "./Scene";
import Timeline from "./Timeline";

export default function Hero() {
  return (
    <section aria-labelledby="intro" className="wrap pt-6 pb-16 lg:pt-4 lg:pb-20">
      <div className="grid gap-x-8 gap-y-4 lg:grid-cols-[1.35fr_1fr] lg:items-center">
        <div>
          <h1 id="intro" className="text-[clamp(2.6rem,5.4vw,4.9rem)] leading-[0.98]">
            I build the whole product, from idea to launch.
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-snug">
            I’m Bhargav Ponkiya, a tech lead and full-stack engineer in India with more than
            four years of experience. I design, build, test,
            document and launch it all: frontend, backend, database, AI and voice.
          </p>
          <p className="mt-4 max-w-2xl text-lg text-soft">
            TypeScript, Node.js, NestJS, Next.js, React, PostgreSQL and AWS.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <a href="#book" className="button button-solid">
              Book a 15-minute call
            </a>
            <a href={profile.cv} className="button">
              Read my CV
            </a>
          </div>
        </div>
        <Scene name="hero" className="hero-scene">
          <Image
            src={poster}
            alt="Bhargav Ponkiya, on top of the layers of a product: frontend, backend, AI and voice, database, cloud"
            sizes="(min-width: 64rem) 520px, 90vw"
            preload
            className="h-full w-full object-contain"
          />
        </Scene>
      </div>
      <Timeline />
    </section>
  );
}
