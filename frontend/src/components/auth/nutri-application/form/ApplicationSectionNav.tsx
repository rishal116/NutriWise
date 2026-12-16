
import Link from "next/link";

import { APPLICATION_SECTIONS } from "./application-form.constants";

export default function ApplicationSectionNav() {
  return (
    <nav
      aria-label="Application form sections"
      className="sticky top-16 z-30 mb-8 -mx-4 bg-emerald-50/95 px-4 py-2 backdrop-blur-sm sm:static sm:mx-0 sm:bg-transparent sm:px-0 sm:py-0 sm:backdrop-blur-none"
    >
      <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap [&::-webkit-scrollbar]:hidden">
        {APPLICATION_SECTIONS.map((section) => (
          <Link
            key={section.id}
            href={`#${section.id}`}
            className="shrink-0 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-emerald-300 hover:text-emerald-700"
          >
            {section.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
