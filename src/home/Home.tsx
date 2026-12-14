import Image from "next/image";
import Link from "next/link";
import Navigation from "@/components/latest/header";
import experience from "@/data/Experience";
import projects from "@/data/Projects";
import { githubAvatar } from "@/lib/site";
import type { Experience } from "@/Types/Experience";
import Contributions from "./Contributions";
import ProjectRow from "./ProjectRow";
import "./home.css";

const jobs = [...experience].reverse();
const flight = projects.find(project => project.name === "FlightGIS")!;

function Logo({ name, src, size = 16 }: { name: string; src?: string; size?: number }) {
  return src ? (
    <Image src={src} alt="" width={size} height={size} className="brand" unoptimized />
  ) : (
    <span className="brand initial" style={{ width: size, height: size }} aria-hidden="true">{name[0]}</span>
  );
}

function Company({ job, showLogo = true }: { job: Experience; showLogo?: boolean }) {
  const label = (
    <>
      {showLogo && <Logo src={job.iconPath} name={job.company} />}
      {job.company}
    </>
  );
  return job.site ? (
    <a
      className="inline-brand underline decoration-transparent underline-offset-4"
      href={job.site}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label}
    </a>
  ) : (
    <span className="inline-brand">{label}</span>
  );
}

function Introduction() {
  const [sales, sefara, volvo] = jobs;
  return (
    <header>
      <Image
        src={githubAvatar(256)}
        alt=""
        width={32}
        height={32}
        className="mb-4 size-8 rounded-full"
        loading="eager"
        unoptimized
      />
      <h1>Somtochukwu Francis</h1>
      <div className="intro space-y-4">
        <p>Software engineer interested in distributed systems, infrastructure and building useful software.</p>
        <p>
          I’ve worked across fintech, automotive and sales technology at{" "}
          <Company job={sales} />, <Company job={sefara} /> and <Company job={volvo} />,
          building software used by over 40,000 people.
        </p>
        <p>
          Lately, I’ve been building{" "}
          <a className="inline-brand" href={flight.liveLink} target="_blank" rel="noopener noreferrer">
            <Logo name={flight.name} src={flight.iconPath} />
            {flight.name}
          </a>, a conversational drone flight planner, and exploring{" "}
          <Link href="/blog/crowdsourcing-infra-for-model-inference">distributed model inference</Link>.
        </p>
        <p>
          Outside of software, I play the{" "}
          <span className="whitespace-nowrap">
            <Image className="brand" src="/icons/guitar.svg" width={16} height={16} alt="" unoptimized />
            guitar
          </span>{" "}and I’m learning French.
        </p>
      </div>
      <Navigation page="home" />
    </header>
  );
}

function Job({ job }: { job: Experience }) {
  const { start, end } = job.period;
  const startYear = start.slice(-4);
  const endYear = end.slice(-4);
  return (
    <li>
      <details className="job">
        <summary>
          <Logo name={job.company} src={job.iconPath} size={24} />
          <span className="job-label">
            <strong>
              <Company job={job} showLogo={false} />
            </strong>
            <span>{job.position}</span>
          </span>
          <span className="meta">{startYear === endYear ? startYear : `${startYear} – ${endYear}`}</span>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="m4 5.5 3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </summary>
        <div className="job-info">
          <p className="meta">{start} – {end}</p>
          <p>{job.description}</p>
        </div>
      </details>
    </li>
  );
}

export default function Home() {
  return (
    <main className="page home">
      <Introduction />
      <section>
        <h2>Experience</h2>
        <ul>{jobs.map(job => <Job key={job.company} job={job} />)}</ul>
      </section>
      <section>
        <h2>Projects</h2>
        <ul className="space-y-6">
          {projects.slice(0, 5).map(project => <ProjectRow key={project.name} project={project} />)}
        </ul>
      </section>
      <Contributions />
    </main>
  );
}
