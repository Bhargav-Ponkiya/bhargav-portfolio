import { profile } from "@/content/profile";

export default function Footer() {
  return (
    <footer>
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8 text-soft">
        <p>{profile.name}, Ahmedabad, India</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li><a className="link inline-block py-2" href={profile.github} target="_blank" rel="noopener">GitHub</a></li>
          <li><a className="link inline-block py-2" href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>
          <li><a className="link inline-block py-2" href={`mailto:${profile.email}`}>Email</a></li>
          <li><a className="link inline-block py-2" href={profile.cv}>CV</a></li>
        </ul>
      </div>
    </footer>
  );
}
