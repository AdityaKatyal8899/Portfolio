"use client";

import React from "react";
import { usePathname } from "next/navigation";
import ParticleReveal from "./ParticleReveal";

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Homepage owns its own hero + per-section particle choreography
  if (pathname === "/") {
    return <>{children}</>;
  }

  return (
    <ParticleReveal key={pathname} trigger="mount" duration={0.68}>
      {children}
    </ParticleReveal>
  );
}
