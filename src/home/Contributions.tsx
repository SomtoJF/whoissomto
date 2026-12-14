"use client";

import dynamic from "next/dynamic";
import { cloneElement, useRef, type KeyboardEvent } from "react";
import { useTheme } from "@/lib/theme";

// The calendar's loading markup depends on the browser's motion preference.
const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then(module => module.GitHubCalendar),
  { ssr: false },
);

const theme = {
  light: ["#ECE9E1", "#E7D2AE", "#D0A568", "#AB773A", "#794918"],
  dark: ["#2B2B28", "#554B38", "#80643E", "#B68B50", "#E4BB80"],
};
const dateFormat = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" });

function showLatest(element: HTMLElement | null) {
  const scroll = element?.querySelector(".react-activity-calendar__scroll-container");
  if (!scroll) return;
  scroll.scrollLeft = scroll.scrollWidth;
  const latest = scroll.querySelector<SVGRectElement>("g:last-child rect:last-child");
  if (latest) latest.tabIndex = 0;
}

function navigate(event: KeyboardEvent<SVGRectElement>) {
  const moves: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
  const step = moves[event.key];
  if (!step) return;
  event.preventDefault();
  const day = event.currentTarget;
  const days = Array.from(day.ownerSVGElement!.querySelectorAll<SVGRectElement>("rect[data-date]"));
  const next = days[days.indexOf(day) + step];
  if (next) {
    day.tabIndex = -1;
    next.tabIndex = 0;
    next.focus();
  }
}

export default function Contributions() {
  const colorScheme = useTheme();
  const detail = useRef<HTMLParagraphElement>(null);
  function setDetail(label: string) {
    if (detail.current) detail.current.textContent = label;
  }
  return (
    <section className="contributions min-h-[196px] text-secondary" aria-label="GitHub contributions">
      <h2>GitHub contributions</h2>
      <p className="sr-only" id="calendar-help">Use arrow keys to explore days and weeks.</p>
      <GitHubCalendar
        username="SomtoJF"
        colorScheme={colorScheme}
        theme={theme}
        fontSize={13}
        blockSize={8.3}
        blockMargin={3}
        blockRadius={2}
        ref={showLatest}
        renderBlock={(block, { date, count }) => {
          const label = `${count} contribution${count === 1 ? "" : "s"} on ${dateFormat.format(new Date(date))}`;
          return cloneElement(block, {
            role: "img",
            "aria-label": label,
            "aria-describedby": "calendar-help",
            onKeyDown: navigate,
            onFocus: () => setDetail(label),
            onBlur: () => setDetail(""),
            onPointerEnter: () => setDetail(label),
            onPointerLeave: () => setDetail(""),
            onClick: () => setDetail(label),
          });
        }}
      />
      <p ref={detail} className="meta h-6 mt-1" />
    </section>
  );
}
