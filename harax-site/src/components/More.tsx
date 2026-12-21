import { useState, type ReactNode } from "react";
import { glossary } from "../../content/en/ui";
import { docs, docsHeld, glance, glanceRest, limits, limitsMain, sections, start, summary } from "../../content/en/more";
import { href } from "../router";
import { OutLink, PUBLIC } from "./OutLink";
import { prose } from "./Terms";

// The rest of the harax page, on the landing page: In 30 seconds under the name, At a glance before the use cases, and after them
// What it does not protect against, Get started and the documentation. The FAQ is on How it works. The words are in
// content/en/more.ts.

/** Prose with `code` and links, without the glossary's explanations: these sections are reference, not a walkthrough. */
const plain = (text: string): ReactNode[] => prose(text, new Set(glossary.map((g) => g.id)));

function Head({ id, num, title }: { id: string; num: string; title: string }) {
  return (
    <div className="section-head more-head">
      <p className="eyebrow">{num}</p>
      <h2 id={`${id}-title`}>{title}</h2>
    </div>
  );
}

export function Summary() {
  return (
    <section className="summary" id="summary" tabIndex={-1} aria-labelledby="summary-title">
      <h2 id="summary-title">{sections.summary}</h2>
      <dl>
        {summary.map((r) => (
          <div key={r.k}>
            <dt>{r.k}</dt>
            <dd>{plain(r.v)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Glance() {
  return (
    <section id="glance" tabIndex={-1} aria-labelledby="glance-title">
      <Head id="glance" {...sections.glance} />
      <dl className="glance">
        {glance.map((r) => (
          <div key={r.k}>
            <dt>{r.k}</dt>
            <dd>{plain(r.v)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Limits() {
  return (
    <section id="limits" tabIndex={-1} aria-labelledby="limits-title">
      <Head id="limits" {...sections.limits} />
      <dl className="glance pair">
        {limitsMain.map((r) => (
          <div key={r.k}>
            <dt>{r.k}</dt>
            <dd>{plain(r.v)}</dd>
          </div>
        ))}
      </dl>
      <p className="more-faq">
        <a href={href.how("limits")}>
          All {limits.length} limits: How it works →
        </a>
      </p>
    </section>
  );
}

function Start() {
  const [copied, setCopied] = useState(false);
  return (
    <section id="start" tabIndex={-1} aria-labelledby="start-title">
      <Head id="start" {...sections.start} />
      <p className="more-lead">{plain(start.lead)}</p>
      <div className="record-wrap">
        <pre className="record">
          <code>{start.commands}</code>
        </pre>
        <button
          type="button"
          className="btn small copy"
          onClick={() => {
            navigator.clipboard?.writeText(start.commands).then(
              () => {
                setCopied(true);
                setTimeout(() => setCopied(false), 1600);
              },
              () => undefined,
            );
          }}
        >
          {copied ? start.copied : start.copy}
        </button>
      </div>
      <ol className="more-next">
        {start.next.map((n) => (
          <li key={n}>{plain(n)}</li>
        ))}
      </ol>
    </section>
  );
}

function Docs() {
  return (
    <section id="docs" tabIndex={-1} aria-labelledby="docs-title">
      <Head id="docs" {...sections.docs} />
      {PUBLIC ? (
        <dl className="glance docs">
          {docs.map((d) => (
            <div key={d.href}>
              <dt>
                <OutLink href={d.href}>{d.name}</OutLink>
              </dt>
              <dd>{plain(d.what)}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="more-lead">{docsHeld}</p>
      )}
      <p className="more-faq">
        <a href={href.how("faq")}>{sections.faq} →</a>
      </p>
    </section>
  );
}

function Rest() {
  return (
    <>
      <Limits />
      <Start />
      <Docs />
    </>
  );
}

/** The rows of At a glance that are not on the landing page, for How it works. */
function GlanceRest({ title }: { title: string }) {
  return (
    <>
      <h2 className="section-title" id="part-rest" tabIndex={-1}>
        {title}
      </h2>
      <dl className="glance">
        {glanceRest.map((r) => (
          <div key={r.k}>
            <dt>{r.k}</dt>
            <dd>{plain(r.v)}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

/** Every limit, for How it works. */
function LimitsAll({ title }: { title: string }) {
  return (
    <>
      <h2 className="section-title" id="part-limits" tabIndex={-1}>
        {title}
      </h2>
      <dl className="glance">
        {limits.map((r) => (
          <div key={r.k}>
            <dt>{r.k}</dt>
            <dd>{plain(r.v)}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export const More = { Glance, Rest, GlanceRest, LimitsAll };
