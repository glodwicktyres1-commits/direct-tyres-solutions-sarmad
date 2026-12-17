"use client";

import { useState } from "react";
import { Headphones, MessageCircle, PhoneCall } from "lucide-react";
import { assistProblems4, phoneDisplay4, telHref4, whatsappHref4 } from "@/lib/site-data4";

export default function AssistPanel4() {
  const [problem, setProblem] = useState<string>(assistProblems4[0]);
  const message = `Hi, I need help with: ${problem}. My location is: `;
  const waHref = `${whatsappHref4}?text=${encodeURIComponent(message)}`;

  return (
    <div className="rounded-2xl border border-primary-light border-t-4 border-t-secondary bg-primary-dark p-6 md:p-7 flex flex-col gap-4">
      <h2 className="flex items-center gap-3 font-heading font-extrabold text-2xl text-secondary leading-tight">
        <Headphones className="h-6 w-6 shrink-0" aria-hidden="true" />
        Need immediate tyre assistance?
      </h2>
      <p className="text-sm text-gray-300">
        Pick what&apos;s happened and send it straight to our 24/7 team on WhatsApp.
      </p>

      <div role="group" aria-label="What do you need help with?" className="grid grid-cols-2 gap-2">
        {assistProblems4.map((label) => {
          const selected = label === problem;
          return (
            <button
              key={label}
              type="button"
              aria-pressed={selected}
              onClick={() => setProblem(label)}
              className={`min-h-11 rounded-lg border px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                selected
                  ? "border-secondary bg-secondary text-primary"
                  : "border-primary-light bg-primary-light/60 text-white hover:border-secondary/60"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <p className="text-sm text-gray-300">
        For a faster response, send your exact location, your tyre size and a photo of the tyre if it&apos;s safe.
      </p>

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center rounded-xl bg-whatsapp px-4 py-3.5 text-whatsapp-ink transition-opacity hover:opacity-90"
      >
        <span className="flex items-center gap-2 font-extrabold text-lg">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          Request help via WhatsApp
        </span>
        <span className="text-xs font-semibold">Sends: {problem}</span>
      </a>

      <p className="text-center text-sm text-gray-300">
        Prefer to talk?{" "}
        <a href={telHref4} className="inline-flex items-center gap-1 font-bold text-secondary underline">
          <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
          Call {phoneDisplay4}
        </a>
      </p>
    </div>
  );
}
