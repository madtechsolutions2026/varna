"use client";

import React from "react";

/**
 * Clean passthrough wrapper (full-screen color wipe removed per CEO feedback
 * to prevent colored stripe flashes on page load).
 */
export function PageTransitionWipe({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
