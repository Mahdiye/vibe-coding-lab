import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowRight, ArrowDownRight } from "lucide-react";
import "./base.css";
import "./lab.css";
import { Archive, archive } from "./archive";
import { MobileSortDemo } from "./mobile-sort-demo";
import { PublicationTracker } from "./publication-tracker";
import { ArticleSearch } from "./article-search";
import { PeerReview } from "./peer-review";
import { JournalFit } from "./journal-fit";
import "./studies.css";

const studies = [
  {
    id: "sorting", label: "Mobile sorting", title: "Sorting journals on a phone", role: "Reader",
    Demo: MobileSortDemo, file: "mobile-sort-demo",
    reason: "On a phone, the table headers disappear. I kept the field and direction on the sort button so readers can still tell why a journal comes first.",
    task: "Sort by ID, low to high. Look for #9 above #103.",
  },
  {
    id: "publication-tracker", label: "Issue tracker", title: "Which issues are late?", role: "Administrator",
    Demo: PublicationTracker, file: "publication-tracker",
    reason: "A journal can be open to readers and behind schedule. I separated access from timing and kept the issue dates one click away.",
    task: "Show overdue journals. Open Woodland Review to check its next due date.",
  },
  {
    id: "article-search", label: "Article search", title: "A shortlist of papers", role: "Researcher",
    Demo: ArticleSearch, file: "article-search",
    reason: "A title rarely tells the whole story. I put the abstract inside each result so researchers can check relevance without losing their place.",
    task: "Search for “shade”. Read an abstract, bookmark a paper and open Saved.",
  },
  {
    id: "peer-review", label: "Peer review", title: "Choosing two reviewers", role: "Editor",
    Demo: PeerReview, file: "peer-review",
    reason: "Expertise is only one part of the decision. I kept workload and conflicts visible so editors can see why someone is unavailable.",
    task: "Choose two reviewers. Preview their invitations, then swap one reviewer.",
  },
  {
    id: "journal-fit", label: "Journal fit", title: "Where could I submit?", role: "Author",
    Demo: JournalFit, file: "journal-fit",
    reason: "I wanted authors to see which requirement rules a journal out. The comparison uses scope, word limits and access, without predicting acceptance.",
    task: "Require open access and raise the length to 6,000 words. Open a journal to see what changed.",
  },
];

const repo = "https://github.com/Mahdiye/vibe-coding-lab";

function Lab() {
  const [hash, setHash] = useState(location.hash.slice(1));
  const archived = archive.find(a => a.id === hash);
  const study = studies.find(s => s.id === hash) ?? studies[0];
  const next = studies[(studies.indexOf(study) + 1) % studies.length];
  useEffect(() => {
    function change() {
      setHash(location.hash.slice(1));
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    document.title = (archived?.label ?? study.label) + " · Mahdieh Hosseini Zadeh";
  }, [archived, study]);

  return <div className="edition">
    <header className="mast">
      <a className="publication" href="#sorting">
        <svg width="32" height="34" viewBox="0 0 32 34" aria-hidden="true">
          <path d="M1 5 18 1v27L1 32z" fill="#202220"/>
          <path d="M8 5 25 1v27L8 32z" fill="#faf9f5"/>
          <path d="M11 6 28 2v26l-17 4z" fill="#dc472a"/>
          <path d="M15 11 24 9M15 15l9-2M15 19l6-1.4" stroke="#fff" strokeWidth="1.4"/>
        </svg>
        Journal studies
      </a>
      <a className="byline" href="https://mahdiye.github.io/Mahdiye/">Mahdieh Hosseini Zadeh <ArrowUpRight size={15}/></a>
      <a className="github" href={repo}>GitHub <ArrowUpRight size={15}/></a>
    </header>
    {archived ? <Archive id={archived.id}/> : <>
      <nav className="contents" aria-label="Journal prototypes">
        {studies.map((s, i) => <a key={s.id} href={"#" + s.id} aria-current={study === s ? "page" : undefined}>
          <span>0{i+1}</span>{s.label}
        </a>)}
      </nav>
      <section className="spread" key={study.id} aria-labelledby="study-title">
        <div className="caption">
          <div className="heading">
            <span className="folio">Study 0{studies.indexOf(study)+1} / {study.role}</span>
            <h1 id="study-title" aria-live="polite">{study.title}</h1>
          </div>
          <p className="reasoning">{study.reason}</p>
          <div className="prompt"><ArrowDownRight size={22} aria-hidden="true"/><p>{study.task}</p></div>
          <div className="references">
            <a href={repo + "/blob/main/src/" + study.file + ".tsx"}>Source code</a>
            <a href={repo + "/blob/main/tests/" + (study.id === "sorting" ? "sort" : "publishing") + ".test.mjs"}>Tests</a>
            {study.id === "sorting" && <a href="./mobile-sorting.mp4">Watch demo</a>}
          </div>
        </div>
        <div className="specimen" data-study={study.id}><study.Demo /></div>
      </section>
      <footer className="colophon">
        <p>Five studies with fictional data. <a href="#ai-review">Earlier experiments</a></p>
        <a className="onward" href={"#" + next.id}>Next · {next.label} <ArrowRight size={17}/></a>
      </footer>
    </>}
  </div>;
}

createRoot(document.getElementById("root")!).render(<Lab />);
