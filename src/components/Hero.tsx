import Image from "next/image";
import portrait from "@/assets/portrait-cutout.webp";
import { profile } from "@/content/profile";
import { values } from "@/content/values";
import Scene from "./Scene";
import Tilt from "./Tilt";

export default function Hero() {
  return (
    <section aria-labelledby="intro" className="hero block-night">
      <Scene name="wave" className="hero-wave" />
      <div className="hero-text wrap">
        <div>
          <h1 id="intro" className="hero-title">
            I build the whole product, from idea to launch.
          </h1>
          <p className="hero-lead">
            I’m Bhargav Ponkiya, a tech lead and full-stack engineer in India with more than four
            years of experience. I design, build, test, document and launch it all: frontend,
            backend, database, AI and voice.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a href="#book" className="button button-solid">
              Book a 15-minute call
            </a>
            <a href={profile.cv} className="button bg-page">
              Read my CV
            </a>
          </div>
        </div>
        <Tilt className="hero-photo">
          <div className="portrait">
            <Image
              src={portrait}
              alt="Bhargav Ponkiya"
              sizes="(min-width: 48rem) 420px, 260px"
              preload
              className="portrait-image"
            />
          </div>
        </Tilt>
      </div>
      <div className="wrap">
        <ul className="hero-values">
          {values.map(
            (v) =>
              v.short && (
                <li key={v.short}>
                  <a href="#how-i-work">{v.short}</a>
                </li>
              ),
          )}
        </ul>
      </div>
    </section>
  );
}
