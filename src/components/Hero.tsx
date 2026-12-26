import Image from "next/image";
import portrait from "@/assets/profile.jpg";
import { profile } from "@/content/profile";
import Timeline from "./Timeline";

export default function Hero() {
  return (
    <section aria-labelledby="intro" className="wrap pt-10 pb-16 lg:pt-14 lg:pb-20">
      <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_19rem] lg:items-center">
        <div>
          <h1 id="intro" className="text-[clamp(2.6rem,6.3vw,5.4rem)] leading-[0.98]">
            I build the backend, the AI and the app.
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-snug">
            I’m Bhargav Ponkiya, a tech lead and full-stack engineer in India with more than
            four years of experience. I design APIs, real-time voice AI and cloud systems,
            and take them from the first idea to production.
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
        <Image
          src={portrait}
          alt="Bhargav Ponkiya"
          sizes="(min-width: 64rem) 304px, 160px"
          preload
          className="order-first aspect-square w-32 rounded-xl object-cover sm:w-40 lg:order-none lg:w-full"
        />
      </div>
      <Timeline />
    </section>
  );
}
