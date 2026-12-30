import { useState } from "react";
import { ChevronDown, RotateCcw } from "lucide-react";
import { JournalCover } from "./journal-cover";
import { journals } from "./sort";
import { assessFit, scopes } from "./publishing";

export function JournalFit() {
  const [subject, setSubject] = useState("Cities");
  const [words, setWords] = useState(4500);
  const [openOnly, setOpenOnly] = useState(false);
  const [expanded, setExpanded] = useState<number | null>(null);
  const results = scopes.map(scope => ({...scope, gaps: assessFit(scope, subject, words, openOnly)}))
    .sort((a, b) => a.gaps.length - b.gaps.length);
  const count = results.filter(s => s.gaps.length === 0).length;
  return <section className="proof fit" aria-label="Compare journals">
    <div className="desk-line"><h2>Compare Journals</h2>
      <button className="under" onClick={() => {setSubject("Cities");setWords(4500);setOpenOnly(false);setExpanded(null)}}><RotateCcw size={14}/>Reset</button>
    </div>
    <div className="requirements">
      <label>Subject<select value={subject} onChange={e => setSubject(e.target.value)}>
        <option>Cities</option><option>Forests</option><option>Coasts</option>
      </select></label>
      <label>{words.toLocaleString("en-US")} words<input type="range" min="2000" max="9000" step="500" aria-label="Word count" value={words} onChange={e => setWords(Number(e.target.value))}/></label>
      <label><input type="checkbox" checked={openOnly} onChange={e => setOpenOnly(e.target.checked)}/>Open access only</label>
    </div>
    <p role="status" className="result-count">{count ? count + " of 4 meet all criteria" : "No exact match. Check the limits below."}</p>
    {results.map(result => {
      const journal = journals.find(j => j.id === result.journal)!;
      const open = expanded === result.journal;
      return <div className="entry" key={journal.id}>
        <button aria-expanded={open} className="fit-row" onClick={() => setExpanded(open ? null : journal.id)}>
          <span className="mini-title"><JournalCover journal={journal}/>{journal.title}</span>
          <span className={result.gaps.length ? "quiet" : "meets"}>{result.gaps.length ? result.gaps[0] + (result.gaps.length > 1 ? " +" + (result.gaps.length - 1) : "") : "Meets criteria"}</span>
          <ChevronDown size={15}/>
        </button>
        {open && <div className="scope-note">
          <p>{result.subjects.join(", ")} · Up to {result.limit.toLocaleString("en-US")} words · {result.open ? "Open access" : "Subscription only"}</p>
          {!!result.gaps.length && <p className="warning">{result.gaps.join(" · ")}</p>}
        </div>}
      </div>;
    })}
  </section>;
}
