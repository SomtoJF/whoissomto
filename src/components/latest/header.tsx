import Link from "next/link";
import CopyEmail from "./CopyEmail";
import ThemeToggle from "./ThemeToggle";

const email = "somtochukwujf@gmail.com";
const links = [
  ["resume", "https://flowcv.com/resume/8vnsc1up2gaf"],
  ["github", "https://github.com/somtojf"],
  ["linkedin", "https://www.linkedin.com/in/somtochukwu-francis-b8a236239"],
];

export default function Navigation({ page }: { page: "home" | "blog" | "article" }) {
  const back = page === "article" ? "blog" : "home";
  return (
    <nav
      aria-label="Main"
      className="site-nav flex flex-wrap items-center gap-1.5 text-sm/7 font-medium text-link min-[390px]:gap-x-2 min-[410px]:gap-x-3 sm:gap-x-5"
    >
      {page === "home" ? (
        <Link href="/blog">blog</Link>
      ) : (
        <Link href={back === "blog" ? "/blog" : "/"} className="mr-auto whitespace-nowrap">
          <span aria-hidden="true">← </span>{back}
        </Link>
      )}
      {links.filter(([label]) => page === "home" || label !== "linkedin").map(([label, href]) => (
        <a href={href} target="_blank" rel="noopener noreferrer" key={label} className="group whitespace-nowrap">
          {label}
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" className="ml-0.5 inline align-[.02em] text-secondary group-hover:text-link">
            <path d="M3 9 9 3M3.5 3H9v5.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      ))}
      <span className="inline-flex items-center gap-x-[inherit]">
        <span className="inline-flex items-center">
          <a href={`mailto:${email}`}>email</a>
          <CopyEmail email={email} />
        </span>
        <ThemeToggle />
      </span>
    </nav>
  );
}
