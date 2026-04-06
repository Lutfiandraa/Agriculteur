import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
};

export default function Button({ children, href = "#" }: ButtonProps) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-full bg-slate-700 px-6 py-3 text-sm font-semibold text-slate-100 shadow-sm transition hover:bg-slate-600"
    >
      {children}
    </a>
  );
}
