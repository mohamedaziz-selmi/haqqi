"use client";

import { useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import { withViewTransition } from "@/lib/view-transition";

export function MorphLink({
  href,
  children,
  className,
  ariaCurrent,
  markerName,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  ariaCurrent?: "page" | undefined;
  /** Sets a view-transition-name so this element morphs across the navigation. */
  markerName?: string;
}) {
  const router = useRouter();

  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    withViewTransition(() => router.push(href));
  }

  return (
    <a
      href={href}
      onClick={onClick}
      onMouseEnter={() => router.prefetch(href)}
      onFocus={() => router.prefetch(href)}
      className={className}
      aria-current={ariaCurrent}
      style={markerName ? { viewTransitionName: markerName } : undefined}
    >
      {children}
    </a>
  );
}
