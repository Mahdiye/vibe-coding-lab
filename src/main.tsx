import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  ListFilter,
  CalendarDays,
  Search,
  MessageSquareText,
  Files,
  MousePointerClick,
} from "lucide-react";
import "./base.css";
import "./lab.css";
import "./ekb.css";
import "./studies.css";
import { Archive, archive } from "./archive";
import preview from "virtual:ekb-preview";
const portfolio = "https://mahdiye.github.io/Mahdiye/";
const repo = "https://github.com/Mahdiye/vibe-coding-lab";
const studies = [
  {
    id: "sorting",
    label: "Mobile sorting",
    title: "Sort manuscripts on mobile",
    role: "Technical Editor",
    Icon: ListFilter,
    reason:
      "Editors look up submissions by the ID on the card. I made sorting follow that ID and kept the selected field and direction visible after the menu closes.",
    task: "Open Modification (Descending) and choose Manuscript ID (Ascending). Open the first card to check the ID.",
    source: portfolio + "work/ekb-editorial/",
    link: "Editorial design",
    component: "Mobile sort sheet · #4783",
  },
  {
    id: "publication-tracker",
    label: "Issue tracker",
    title: "Track delayed issues",
    role: "Super Admin",
    Icon: CalendarDays,
    reason:
      "Quick View lets administrators check the publishing schedule without leaving the list. Covers and ISSNs come from EKB Nightly. Delays and metrics are simulated.",
    task: "Select Delayed only. Open a journal to check its next issue period in Quick View.",
    source: portfolio + "work/ekb-super-admin/#journal-list",
    link: "Super Admin design",
    component: "Journal List · Quick View",
  },
  {
    id: "article-search",
    label: "Article search",
    title: "Explore matched articles",
    role: "Researcher",
    Icon: Search,
    reason:
      "The article card brings the authors, journal, issue and abstract together. This sample uses five results from the EKB Nightly search for “ai in product design”. Abstracts are shortened summaries.",
    task: "Open Keywords, select Product Design and compare the two matching articles.",
    source:
      "https://nightly.js.notionwave.com/new/en/articles?search=ai+in+product+design",
    link: "Open the full EKB search",
    component: "Article results · Article card",
  },
  {
    id: "last-comment",
    label: "Last comment",
    title: "Keep the last comment in view",
    role: "Editor-in-Chief",
    Icon: MessageSquareText,
    reason:
      "The legacy system stored internal notes and messages to authors in the same field. I changed “Last Comment Sent to Author” to “Last Comment” because we couldn’t verify the recipient. I also documented a follow-up to flag confirmed internal notes.",
    task: "Draft a message to the author. The saved note stays visible and the message starts empty.",
    source: portfolio + "work/ekb-editorial/",
    link: "Editorial design",
    component: "Decision forms · #4769",
  },
  {
    id: "similarity-check",
    label: "Similarity check",
    title: "Verify the file before resending",
    role: "Journal administrator",
    Icon: Files,
    reason:
      "Each repeat submission uses another similarity check. I surfaced the filename in the confirmation and gave both close controls the same accessible name in English and Arabic.",
    task: "Select Revision 1 and run the check. Close the dialog and switch to Arabic. Your selection stays in place.",
    source: portfolio + "work/ekb-editorial/",
    link: "Editorial design",
    component: "Resend confirmation · #4778",
  },
];
function Lab() {
  const [hash, setHash] = useState(location.hash.slice(1));
  const archived = archive.find((a) => a.id === hash);
  const current =
    hash === "peer-review"
      ? "last-comment"
      : hash === "journal-fit"
        ? "similarity-check"
        : hash;
  const study = studies.find((s) => s.id === current) ?? studies[0];
  const index = studies.indexOf(study);
  const returnToPortfolio = portfolio + "?study=" + study.id + "#vibe-coding";
  const previous = studies[(index + studies.length - 1) % studies.length];
  const next = studies[(index + 1) % studies.length];
  useEffect(() => {
    function change() {
      setHash(location.hash.slice(1));
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    document.title =
      (archived?.label ?? study.label) + " · Mahdieh Hosseini Zadeh";
  }, [archived, study]);

  return (
    <div className="edition">
      <header className="mast">
        <div className="mast-inner">
          <a className="byline" href={portfolio}>Mahdieh Hosseini Zadeh</a>
          <a href={returnToPortfolio}>Portfolio <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a className="github" href={repo}>GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </header>
      {archived ? (
        <Archive id={archived.id} />
      ) : (
        <>
          <div className="lab-title">Vibe Coding Lab <span aria-hidden="true">/</span> Journal studies</div>
          <nav className="contents" aria-label="EKB journal studies">
            {studies.map((s) => (
              <a
                key={s.id}
                href={"#" + s.id}
                aria-current={study === s ? "page" : undefined}
              >
                <s.Icon size={18} aria-hidden="true" />
                {s.label}
              </a>
            ))}
          </nav>
          <nav className="study-pager" aria-label="Browse studies">
            <a href={"#" + previous.id} rel="prev" aria-label={"Previous study: " + previous.label}>
              <ArrowLeft size={17} aria-hidden="true" />Previous
            </a>
            <span aria-live="polite">Study 0{index + 1} / 0{studies.length}</span>
            <a href={"#" + next.id} rel="next" aria-label={"Next study: " + next.label}>
              Next<ArrowRight size={17} aria-hidden="true" />
            </a>
          </nav>
          <section
            className="spread"
            data-layout={study.id}
            key={study.id}
            aria-labelledby="study-title"
          >
            <div className="caption">
              <div className="heading">
                <span className="folio">
                  {study.role}
                </span>
                <h1 id="study-title" aria-live="polite">
                  {study.title}
                </h1>
              </div>
              <p className="reasoning">{study.reason}</p>
              {preview && (
                <div className="prompt">
                  <MousePointerClick size={21} aria-hidden="true" />
                  <p>{study.task}</p>
                </div>
              )}
              <div className="references">
                <a href={study.source} target="_blank" rel="noreferrer">
                  {study.link}
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
            <div className="specimen" data-study={study.id}>
              {preview ? (
                <iframe
                  name={study.id}
                  title={study.title}
                  srcDoc={preview.replace(
                    "<script>",
                    '<script>window.name="' + study.id + '";',
                  )}
                />
              ) : (
                <a href={"./ekb/" + study.id + ".png"} className="study-image" aria-label={"View full-size image of " + study.title}>
                  <img
                    src={"./ekb/" + study.id + ".png"}
                    alt={study.title + " · EKB interface"}
                  />
                </a>
              )}
              <p className="demo-note">
                {study.component} ·{" "}
                {preview ? "Interactive preview" : "Design preview · Select image to enlarge"}
              </p>
            </div>
          </section>
          <footer className="colophon">
            <p>
              EKB interface studies · Sample editorial data.{" "}
              <a href="#ai-review">Earlier experiments</a>
            </p>
            <a className="onward" href={returnToPortfolio}>
              Back to portfolio <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </footer>
        </>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<Lab />);
