// components/HorizontalSections.tsx
"use client";

import React from "react";

export default function HorizontalSections({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen w-screen overflow-x-auto overflow-y-hidden snap-x snap-mandatory flex bg-slate-950">
      {React.Children.map(children, (child, idx) => (
        <section
          key={idx}
          className="min-w-full snap-start flex-shrink-0 h-screen"
        >
          {child}
        </section>
      ))}
    </div>
  );
}
