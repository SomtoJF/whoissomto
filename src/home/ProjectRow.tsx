import { GithubFilled } from "@ant-design/icons";
import Image from "next/image";
import type { Project } from "@/Types/Projects";

function ActionIcon({ website, icon }: { website: boolean; icon?: string }) {
  return (
    <span className="project-action" aria-hidden="true">
      <span className="disc grid size-8 place-items-center overflow-hidden rounded-full border border-border bg-surface text-[19px] text-primary ring-2 ring-background motion-safe:transition motion-safe:duration-180">
        {website && icon ? (
          <Image src={icon} alt="" unoptimized width={22} height={22} />
        ) : website ? "↗" : <GithubFilled />}
      </span>
      <span className="tip">{website ? "Visit website" : "View source"}</span>
    </span>
  );
}

export default function ProjectRow({ project }: { project: Project }) {
  const { name, githubLink, liveLink, iconPath } = project;
  const website = liveLink && liveLink !== githubLink ? liveLink : undefined;
  return (
    <li className="project">
      <div className="project-copy">
        <a className="project-title" href={website || githubLink} target="_blank" rel="noopener noreferrer">
          <ActionIcon website={Boolean(website)} icon={iconPath} />
          {name}
          <span className="sr-only">{website ? " — Visit website" : " — View source"}</span>
        </a>
        {website && (
          <a className="source" href={githubLink} aria-label={`${name} — View source`} target="_blank" rel="noopener noreferrer">
            <ActionIcon website={false} />
          </a>
        )}
        <p>{project.shortDescription || project.description}</p>
      </div>
    </li>
  );
}
