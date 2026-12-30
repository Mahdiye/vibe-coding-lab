import { createRoot } from "react-dom/client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowRight, BookOpen, CalendarDays, CirclePlay, CodeXml, ListFilter, Maximize2, MousePointerClick, Search, TestTubeDiagonal, Users, BookOpenCheck, X } from "lucide-react";
import "./base.css";
import "./lab.css";
import { Archive, archive } from "./archive";
import { MobileSortDemo } from "./mobile-sort-demo";
import { PublicationTracker } from "./publication-tracker";
import { ArticleSearch } from "./article-search";
import { PeerReview } from "./peer-review";
import { JournalFit } from "./journal-fit";
import "./studies.css";

const portfolio = "https://mahdiye.github.io/Mahdiye/";
const discovery = portfolio + "work/ekb-discovery/";
const admin = portfolio + "work/ekb-super-admin/";

const studies = [
  {
    id: "sorting", label: "Mobile sorting", title: "Sort journals on mobile", role: "Reader",
    Icon: ListFilter, image: "ekb-discovery-featured-1200.webp", reference: "Featured Journals",
    alt: "EKB journal cards with Top Downloads, Recent and Most Viewed tabs.", source: discovery,
    Demo: MobileSortDemo, file: "mobile-sort-demo",
    reason: "On the EKB discovery page, readers can switch between recent and most viewed journals. For this mobile list, I kept the sort order visible even after the menu closes.",
    task: "Sort by ID, low to high. Which journal comes first?",
  },
  {
    id: "publication-tracker", label: "Issue tracker", title: "Track delayed issues", role: "Administrator",
    Icon: CalendarDays, image: "quick-view.png", reference: "Quick View",
    alt: "Publish Info in EKB Quick View showing a delayed issue and publication frequency.", source: admin + "#journal-list",
    Demo: PublicationTracker, file: "publication-tracker",
    reason: "A journal can be enabled and still miss an issue. I borrowed the idea behind EKB’s Quick View so administrators can check the dates without leaving the list.",
    task: "Select “Delayed only” and open Woodland Review to see when the issue was due.",
  },
  {
    id: "article-search", label: "Article search", title: "Find and save articles", role: "Researcher",
    Icon: Search, image: "ekb-discovery-hero-1200.webp", reference: "Article search",
    alt: "The EKB discovery homepage with the article search field above collection totals.", source: discovery,
    Demo: ArticleSearch, file: "article-search",
    reason: "On the EKB homepage, readers can search article titles and abstracts. Here, I put the abstract inside each result so readers can see why a paper matched.",
    task: "Search for “shade”. Open the first article, save it and check your saved list.",
  },
  {
    id: "peer-review", label: "Peer review", title: "Select peer reviewers", role: "Editor",
    Icon: Users, image: "performance-review.png", reference: "Editorial Metrics",
    alt: "EKB table headers grouping reviewer and editor counts under Editorial Metrics.", source: admin + "#reporting",
    Demo: PeerReview, file: "peer-review",
    reason: "EKB reports show how many reviewers a journal has. When assigning a manuscript, editors need to know who has time and who has a conflict of interest.",
    task: "Choose two reviewers. Preview their invitations, then swap one reviewer.",
  },
  {
    id: "journal-fit", label: "Journal fit", title: "Compare journal requirements", role: "Author",
    Icon: BookOpenCheck, image: "ekb-discovery-subjects-1200.webp", reference: "Journal Subjects",
    alt: "EKB subject directory with journal counts and chart options.", source: discovery,
    Demo: JournalFit, file: "journal-fit",
    reason: "I started with the subject directory I designed for EKB. In this study, authors can narrow the list further by checking word limits and open access requirements.",
    task: "Select “Open access only” and set 6,000 words. Open Atlas of Cities to check its limit.",
  },
];

const repo = "https://github.com/Mahdiye/vibe-coding-lab";

function DesignReference({ study }: { study: typeof studies[number] }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const src = "./ekb/" + study.image;
  return <div className="reference">
    <button className="thumbnail" onClick={() => viewer.current?.showModal()}
      aria-label={"Enlarge EKB design, " + study.reference} aria-haspopup="dialog">
      <img src={src} alt={study.alt} />
      <Maximize2 size={28} aria-hidden="true" />
    </button>
    <div className="credit">
      <span>My EKB design</span>
      <strong>{study.reference}</strong>
      <a href={study.source}>View case study <ArrowUpRight size={15} aria-hidden="true" /></a>
    </div>
    <dialog ref={viewer} aria-labelledby="reference-heading" onClick={e => {
      if (e.target === e.currentTarget) viewer.current?.close();
    }}>
      <div className="lightbox">
        <div className="desk-line">
          <h2 id="reference-heading">EKB · {study.reference}</h2>
          <button aria-label="Close image" onClick={() => viewer.current?.close()}><X size={20}/></button>
        </div>
        <img src={src} alt={study.alt}/>
        <a href={study.source}>View case study <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </dialog>
  </div>;
}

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
      <svg className="waves" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
        {Array.from({length: 34}, (_, i) => <path key={i}
          d={`M-30 ${74 + i*3} C250 ${210-i*4} 435 ${-190+i*11} 720 ${82+i*3} S1120 ${-155+i*11} 1470 ${54-i*3}`}/>)}
      </svg>
      <div className="mast-inner">
        <a className="publication" href="#sorting"><BookOpen size={30} aria-hidden="true"/>Journal studies</a>
        <a className="byline" href={portfolio}>Mahdieh Hosseini Zadeh <ArrowUpRight size={16}/></a>
        <a className="github" href={repo}>GitHub <ArrowUpRight size={16}/></a>
      </div>
    </header>
    {archived ? <Archive id={archived.id}/> : <>
      <nav className="contents" aria-label="Journal prototypes">
        {studies.map(s => <a key={s.id} href={"#" + s.id} aria-current={study === s ? "page" : undefined}>
          <s.Icon size={18} aria-hidden="true"/>{s.label}
        </a>)}
      </nav>
      <section className="spread" key={study.id} aria-labelledby="study-title">
        <div className="caption">
          <div className="heading">
            <span className="folio">{study.role} · Prototype 0{studies.indexOf(study)+1}</span>
            <h1 id="study-title" aria-live="polite">{study.title}</h1>
          </div>
          <p className="reasoning">{study.reason}</p>
          <div className="prompt"><MousePointerClick size={21} aria-hidden="true"/><p>{study.task}</p></div>
          <DesignReference study={study} />
          <div className="references">
            <a href={repo + "/blob/main/src/" + study.file + ".tsx"}><CodeXml size={17}/>Source code</a>
            <a href={repo + "/blob/main/tests/" + (study.id === "sorting" ? "sort" : "publishing") + ".test.mjs"}><TestTubeDiagonal size={16}/>Tests</a>
            {study.id === "sorting" && <a href="./mobile-sorting.mp4"><CirclePlay size={16}/>Watch demo</a>}
          </div>
        </div>
        <div className="specimen" data-study={study.id}><study.Demo /></div>
      </section>
      <footer className="colophon">
        <p>All interactive examples use fictional data. <a href="#ai-review">Earlier experiments</a></p>
        <a className="onward" href={"#" + next.id}>Next · {next.label} <ArrowRight size={17}/></a>
      </footer>
    </>}
  </div>;
}

createRoot(document.getElementById("root")!).render(<Lab />);
