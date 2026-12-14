import { GithubFilled } from "@ant-design/icons";
import Image from "next/image";
import type { ReactNode } from "react";
import type { Project } from "@/Types/Projects";

type ProjectLinkProps = {
  href: string;
  name: string;
  label: "Live" | "GitHub";
  children: ReactNode;
};

function ProjectLink({ href, name, label, children }: ProjectLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} — ${label}`}
      className="inline-flex min-h-6 items-center gap-1.5 text-[13px] font-medium text-secondary hover:text-link focus-visible:text-link pointer-coarse:min-h-8"
    >
      {children}
      {label}
    </a>
  );
}

export default function ProjectRow({ project }: { project: Project }) {
  const { name, githubLink, liveLink, iconPath } = project;

  return (
    <li className="project text-[15px]/[23px] wrap-anywhere">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <h3>{name}</h3>
        {liveLink && liveLink !== githubLink && (
          <ProjectLink href={liveLink} name={name} label="Live">
            {iconPath ? (
              <Image src={iconPath} alt="" width={16} height={16} unoptimized className="rounded-[22%]" />
            ) : (
              <span aria-hidden="true">↗</span>
            )}
          </ProjectLink>
        )}
        <ProjectLink href={githubLink} name={name} label="GitHub">
          <GithubFilled aria-hidden="true" className="text-[15px]" />
        </ProjectLink>
      </div>
      <p className="mt-0.5">{project.shortDescription || project.description}</p>
    </li>
  );
}
