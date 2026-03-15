import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-[52px] ${className}`}>
      {children}
    </div>
  );
}
