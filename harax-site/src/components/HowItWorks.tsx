import { ideas, otherParts, useCases } from "../../content";
import { prose } from "./Terms";
import { overview } from "../../content/diagrams/overview";
import type { PartId } from "../../content/types";
import { glossary } from "../../content/en/ui";
import { useI18n } from "../i18n";
import { href } from "../router";
import { Diagram } from "./Diagram";
import { StageScroll } from "./StageScroll";
import { Legend } from "./Legend";
import { ViewSwitch } from "./ViewSwitch";
import { More } from "./More";

function SeeIn({ slugs }: { slugs: readonly string[] }) {
  const i18n = useI18n();
  const known = slugs.filter((s) => useCases.some((m) => m.slug === s));
  if (!known.length) return null;
  return (
    <p className="see-in">
      <span>{i18n.ui.how.seeIn}</span>
      {known.map((s) => (
        <a key={s} href={href.step(s, 1)}>
          {i18n.text(s)?.t.title}
        </a>
      ))}
    </p>
  );
}

/** The use cases that name a part in "What harax does here". */
const usedBy = (p: PartId) => useCases.filter((m) => m.parts.includes(p)).map((m) => m.slug);

export function HowItWorks() {
  const i18n = useI18n();
  const { ui, parts } = i18n;
  /** every glossary word counts as explained, so a part's text gets its `code` spans and no tooltips */
  const plain = new Set(glossary.map((g) => g.id));
  return (
    <div className="wrap how">
      <header className="how-head">
        <h1 className="page-title">{ui.how.title}</h1>
        <p className="how-lede">{ui.how.lede}</p>
      </header>
      <figure className="overview">
        <StageScroll>
          <Diagram def={overview} step={0} label={ui.overview.caption} />
        </StageScroll>
        <div className="overview-foot">
          <Legend />
          <ViewSwitch />
        </div>
        <figcaption>{ui.overview.caption}</figcaption>
      </figure>
      <h2 className="section-title">{ui.how.five}</h2>
      <ol className="ideas">
        {ideas.map((idea, n) => (
          <li key={idea.part} id={`part-${idea.part}`} tabIndex={-1}>
            <span className="idea-n">0{n + 1}</span>
            <h3>{parts[idea.part].name}</h3>
            <p className="idea-line">{prose(parts[idea.part].line, plain)}</p>
            <p>{prose(parts[idea.part].body, plain)}</p>
            <SeeIn slugs={idea.best} />
          </li>
        ))}
      </ol>
      <h2 className="section-title">{ui.how.more}</h2>
      <ul className="parts">
        {otherParts.map((p) => (
          <li key={p} id={`part-${p}`} tabIndex={-1}>
            <h3>{parts[p].name}</h3>
            <p className="idea-line">{prose(parts[p].line, plain)}</p>
            <p>{prose(parts[p].body, plain)}</p>
            <SeeIn slugs={usedBy(p)} />
          </li>
        ))}
      </ul>
      <More.GlanceRest title={ui.how.rest} />
      <More.LimitsAll title={ui.how.limitsAll} />
      <h2 className="section-title" id="part-faq" tabIndex={-1}>
        {ui.how.faq}
      </h2>
      <dl className="faq">
        {ui.faq.map((f) => (
          <div key={f.q} id={"id" in f ? `part-${f.id}` : undefined} tabIndex={-1}>
            <dt>{f.q}</dt>
            <dd>{prose(f.a, new Set(glossary.map((g) => g.id)))}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
