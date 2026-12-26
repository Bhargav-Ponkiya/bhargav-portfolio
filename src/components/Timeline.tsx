import type { CSSProperties } from "react";
import { jobs, TIMELINE_MONTHS } from "@/content/experience";

// Every job drawn to scale: a bar's place and width are its real dates.
export default function Timeline() {
  return (
    <ol className="timeline" aria-label="Jobs, drawn to scale">
      {jobs.map((job, i) => (
        <li
          key={job.id}
          style={
            {
              "--start": job.start / TIMELINE_MONTHS,
              "--length": job.months / TIMELINE_MONTHS,
            } as CSSProperties
          }
        >
          <a href={`#${job.id}`} data-now={i === 0 || undefined}>
            <span className="track" aria-hidden="true">
              <span className="bar" />
            </span>
            <strong>{job.short[0]}</strong>
            <span>{job.role}</span>
            <span className="text-soft">{job.short[1]}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}
