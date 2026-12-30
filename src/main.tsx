import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { Armchair, ArrowDownWideNarrow, Palette, Sparkles, Users } from "lucide-react";
import "./base.css";
import { MobileSortDemo } from "./mobile-sort-demo";
import { AIReview } from "./ai-review";
import { TeamAccess } from "./team-access";
import { Contrast } from "./contrast";
import { Cinema } from "./cinema";
import "./lab.css";

const concepts = [
  {
    id: "ai-review", label: "AI review", Icon: Sparkles, Demo: AIReview, area: "AI interaction",
    title: "Can I trust", emphasis: "this draft?",
    problem: "A gallery guide sounds convincing, but one wrong closing time could cost a visitor the whole trip.",
    decision: "I paired each claim with the original brief. Approval stays locked until the hours match, and a person makes the final decision.",
    task: "Check the hours, correct the draft and approve the guide.",
    note: "This uses a fictional draft and a fixed brief. The comparison runs locally without a live AI model.",
  },
  {
    id: "team-access", label: "Team access", Icon: Users, Demo: TeamAccess, area: "Enterprise workflows",
    title: "Who gets", emphasis: "editing access?",
    problem: "Selecting three people doesn’t always mean changing three roles. One person might already have access.",
    decision: "I separated the selection count from the change count. The preview names everyone affected, protects the owner and lets you undo the last update.",
    task: "Select all eligible members. Review the two changes, apply them and undo.",
    note: "The team is fictional. Changes last only while this example is open.",
  },
  {
    id: "contrast", label: "Color contrast", Icon: Palette, Demo: Contrast, area: "Design systems",
    title: "Can you read", emphasis: "the label?",
    problem: "A brand color can work well on a poster and still make a small button label hard to read.",
    decision: "I kept the fill and text as separate design tokens. You can test either one, then choose the stronger of black or white for the label without changing the fill.",
    task: "Optimize the text color, try a different fill and copy the CSS.",
    note: "The check covers opaque sRGB text against its fill. Normal text needs at least 4.5:1 for WCAG AA.",
  },
  {
    id: "cinema", label: "Cinema seats", Icon: Armchair, Demo: Cinema, area: "Booking flows",
    title: "Can we sit", emphasis: "together?",
    problem: "Two seats can have consecutive numbers and still be on opposite sides of the aisle.",
    decision: "I made suggestions respect the aisle and start near the middle. When a group won’t fit, people can still choose separate seats and see the full price.",
    task: "Find three seats together. Then try four and choose seats manually.",
    note: "The cinema and prices are fictional. You can review a selection without making a reservation.",
  },
];

const menu = [{id:"sorting", label:"Mobile sorting", Icon: ArrowDownWideNarrow}, ...concepts];

function Lab() {
  const [hash, setHash] = useState(location.hash.slice(1));
  const concept = concepts.find(item => item.id === hash);
  const current = concept?.id ?? "sorting";
  useEffect(() => {
    const navigate = () => {
      setHash(location.hash.slice(1));
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  useEffect(() => {
    const title = concept ? concept.title + " " + concept.emphasis : "Sorting on a small screen";
    document.title = title + " | Mahdieh Hosseini Zadeh";
  }, [concept]);
  return <>
    <nav className="shell lab-nav" aria-label="Interactive examples">
      {menu.map(({id, label, Icon}) => <a key={id} href={"#" + id} aria-current={current === id ? "page" : undefined}>
        <Icon size={17} aria-hidden="true" />{label}
      </a>)}
    </nav>
    <div aria-live="polite" className="sr-only">{menu.find(m => m.id === current)?.label} example</div>
    {!concept ? <MobileSortDemo /> :
      <section className="shell sort-demo concept" data-demo={current} aria-labelledby="demo-title">
        <div className="sort-demo__copy">
          <div className="intro">
            <p className="home-kicker">{concept.area} · Concept</p>
            <h1 id="demo-title">{concept.title} <em>{concept.emphasis}</em></h1>
          </div>
          <div className="reason">
            <p>{concept.problem}</p>
            <p>{concept.decision}</p>
          </div>
          <p className="sort-demo__tip">{concept.task}</p>
          <p className="sort-demo__note">{concept.note}</p>
          <div className="demo-links">
            <a href={"https://github.com/Mahdiye/vibe-coding-lab/blob/main/src/" + current + ".tsx"}>View source</a>
            <a href="https://github.com/Mahdiye/vibe-coding-lab/blob/main/tests/concepts.test.mjs">See tests</a>
            {current === "contrast" && <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html">WCAG guidance</a>}
          </div>
        </div>
        <div className="sort-demo__stage"><concept.Demo /></div>
      </section>}
  </>;
}

createRoot(document.getElementById("root")!).render(<Lab />);
