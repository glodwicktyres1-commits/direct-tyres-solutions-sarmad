"use client";

import { useState } from "react";
import Link from "next/link";
import { locationAreas } from "@/lib/locations-data";
import { phoneDisplay4, regionGroups4, telHref4, whatsappHref4 } from "@/lib/site-data4";

const groups = regionGroups4.map((group) => ({
  ...group,
  towns: locationAreas.filter((area) => (group.regions as readonly string[]).includes(area.region)),
}));

export default function AreasTabs4() {
  const [active, setActive] = useState(0);
  const current = groups[active];

  return (
    <div>
      <div role="tablist" aria-label="Regions" className="mb-5 flex flex-wrap gap-2">
        {groups.map((group, i) => {
          const selected = i === active;
          return (
            <button
              key={group.name}
              id={`area-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="area-panel"
              onClick={() => setActive(i)}
              className={`min-h-11 rounded-full border px-5 py-2.5 text-sm font-bold transition-colors ${
                selected
                  ? "border-secondary bg-secondary text-primary"
                  : "border-primary-light text-white hover:border-secondary/60"
              }`}
            >
              {group.name}
            </button>
          );
        })}
      </div>

      <div
        id="area-panel"
        role="tabpanel"
        aria-labelledby={`area-tab-${active}`}
        className="flex flex-col gap-4 rounded-2xl border border-primary-light bg-primary-light/50 p-6 md:p-8"
      >
        <span className="text-xs font-bold uppercase tracking-widest text-whatsapp">Fitters on call now</span>
        <h3 className="font-heading text-3xl font-extrabold uppercase text-white">{current.name}</h3>
        <p className="text-sm font-semibold text-secondary">{current.roads}</p>
        <ul className="flex flex-wrap gap-2">
          {current.towns.map((town) => (
            <li key={town.slug}>
              <Link
                href={town.href}
                className="inline-block rounded-full border border-primary-light bg-primary-dark px-3.5 py-2 text-sm text-white transition-colors hover:border-secondary hover:text-secondary"
              >
                {town.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3 pt-2">
          <a href={telHref4} className="rounded-full bg-secondary px-5 py-2.5 text-sm font-bold text-primary hover:bg-secondary-hover">
            Call {phoneDisplay4}
          </a>
          <a
            href={whatsappHref4}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-whatsapp px-5 py-2.5 text-sm font-bold text-whatsapp-ink hover:opacity-90"
          >
            WhatsApp us
          </a>
          <Link href="/areas-we-cover" className="self-center text-sm font-semibold text-white underline hover:text-secondary">
            All areas we cover →
          </Link>
        </div>
        <p className="text-sm text-gray-300">Not sure we reach you? Call and ask.</p>
      </div>
    </div>
  );
}
