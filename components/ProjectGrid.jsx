"use client";

import { useState } from "react";
import { projectFilters } from "@/lib/data";
import { Arrow } from "./Arrow";

/* Project cards, with optional category tabs. */
export default function ProjectGrid({ items, filters = false }) {
  const [filter, setFilter] = useState("All");
  const all = filter === "All";
  const list = items.filter((p) => all || p.cat === filter);

  return (
    <>
      {filters && (
        <div className="mb-9 flex w-fit max-w-full flex-wrap gap-1.5 rounded-[20px] bg-bg p-[5px] sm:rounded-full" role="tablist">
          {projectFilters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-[18px] py-[9px] text-sm transition-colors duration-300 ${filter === f ? "bg-ink text-white" : "text-muted hover:text-ink"}`}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => {
          const wide = p.wide && all && filters;
          return (
            <article key={p.title} className={`group flex flex-col ${wide ? "sm:col-span-2 lg:row-span-2" : ""}`}>
              <div className={`media rounded-3xl ${wide ? "aspect-[16/9] lg:aspect-auto lg:flex-1" : "aspect-[4/3.4]"}`}>
                <img src={p.img} alt={p.title} loading="lazy" className="transition-transform duration-1000 group-hover:scale-105" />
                <span className="absolute top-3.5 right-3.5 grid size-10 place-items-center rounded-full bg-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Arrow />
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-3 px-1 pt-3.5">
                <h3 className="text-lg font-semibold tracking-[-0.015em]">{p.title}</h3>
                <span className="text-[13px] text-muted">{p.cat}</span>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
