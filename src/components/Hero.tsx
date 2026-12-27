import Image from "next/image";
import portrait from "@/assets/portrait-cutout.webp";
import { profile } from "@/content/profile";
import { values } from "@/content/values";
import Scene from "./Scene";
import Tilt from "./Tilt";

export default function Hero() {
  return (
      <section aria-labelledby="intro" className="hero block-night">
        <div className="hero-text wrap grid gap-x-12 gap-y-6 pt-6 lg:grid-cols-[1fr_20rem] lg:items-center lg:pt-10">
          <div>
            <h1 id="intro" className="text-[clamp(2.6rem,5.6vw,5.1rem)] leading-[0.98]">
              I build the whole product, from idea to launch.
            </h1>
            <p className="mt-5 max-w-2xl text-xl leading-snug">
              I’m Bhargav Ponkiya, a tech lead and full-stack engineer in India with more than
              four years of experience. I design, build, test, document and launch it all:
              frontend, backend, database, AI and voice.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a href="#book" className="button button-solid">
                Book a 15-minute call
              </a>
              <a href={profile.cv} className="button bg-page">
                Read my CV
              </a>
            </div>
          </div>
          <Tilt className="order-first w-36 sm:w-48 lg:order-none lg:w-full">
            <div className="portrait">
              <Image
                src={portrait}
                alt="Bhargav Ponkiya"
                sizes="(min-width: 64rem) 420px, 240px"
                preload
                className="portrait-image"
              />
            </div>
          </Tilt>
        </div>
        <Scene name="wave" className="hero-wave" />
        <ul className="hero-values wrap">
          {values.map(
            (v) =>
              v.short && (
                <li key={v.short}>
                  <a href="#how-i-work">{v.short}</a>
                </li>
              ),
          )}
        </ul>
      </section>
  );
}
