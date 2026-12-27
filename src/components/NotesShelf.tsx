"use client";

import { useState } from "react";

export type Sheet = { slug: string; project: string; kind: string; title: string; file: string; pages: number };

/** Page one of every notes PDF, filed like sheets in a drawer. */
export default function NotesShelf({ sheets }: { sheets: Sheet[] }) {
  const [i, setI] = useState(12);
  const s = sheets[i];
  return (
    <div className="shelf-box">
      <div className="shelf" onPointerLeave={() => setI((v) => v)}>
        {sheets.map((n, k) => (
          <a
            key={n.file}
            href={n.file}
            target="_blank"
            rel="noreferrer"
            className={`sheet-doc${k === i ? " on" : ""}`}
            onPointerEnter={() => setI(k)}
            onFocus={() => setI(k)}
            aria-label={`${n.project} ${n.kind.toLowerCase()}, ${n.pages} pages, PDF`}
          >
            <span className="doc-in">
              <img src={n.file.replace("/notes/", "/covers/").replace(".pdf", ".webp")} alt="" loading="lazy" width={420} height={595} />
            </span>
            <span className="doc-cap" aria-hidden="true"><b>{n.project}</b>{n.kind}</span>
          </a>
        ))}
      </div>
      <p className="shelf-cap" aria-hidden="true">
        <b>{s.project}</b> {s.title}. {s.pages} pages.
      </p>
    </div>
  );
}
