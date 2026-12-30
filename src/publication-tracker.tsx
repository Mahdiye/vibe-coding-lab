import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { journals } from "./sort";
import { JournalCover } from "./journal-cover";
import { daysLate, schedules, reportDay } from "./publishing";

const date = (s: string) => new Date(s).toLocaleDateString("en-GB", {day: "numeric", month: "short", timeZone: "UTC"});

export function PublicationTracker() {
  const [lateOnly, setLateOnly] = useState(false);
  const [expanded, setExpanded] = useState<number | null>(42);
  const visible = schedules.filter(s => !lateOnly || daysLate(s.due) > 0);
  return <section className="proof tracker" aria-label="Issue schedule">
    <div className="desk-line"><h2>Issue Schedule</h2><time dateTime={reportDay}>15 Aug 2026</time></div>
    <div className="desk-line filter"><span role="status">{visible.length} journals</span>
      <label><input type="checkbox" checked={lateOnly} onChange={e => setLateOnly(e.target.checked)} />Delayed only</label>
    </div>
    <div className="schedule-columns legend-row"><span>Journal</span><span>Access</span><span>Next issue</span></div>
    {visible.map(s => {
      const journal = journals.find(j => j.id === s.journal)!;
      const late = daysLate(s.due);
      const open = expanded === journal.id;
      return <div key={journal.id} className="entry">
        <button className="schedule-columns" aria-expanded={open} onClick={() => setExpanded(open ? null : journal.id)}>
          <span className="mini-title"><JournalCover journal={journal} />{journal.title}</span>
          <span className={s.enabled ? "available" : "paused"}>{s.enabled ? "Enabled" : "Paused"}</span>
          <strong className={late ? "warning" : "meets"}>{late ? late + " days late" : "On track"}</strong>
          <ChevronDown size={15} />
        </button>
        {open && <div className="schedule-data">
          <strong>Publish Info</strong>
          <div><small>Last issue</small>{date(journal.date)}</div>
          <div><small>Next due</small>{date(s.due)}</div>
          <div><small>Frequency</small>{s.cycle}</div>
        </div>}
      </div>;
    })}
  </section>;
}
