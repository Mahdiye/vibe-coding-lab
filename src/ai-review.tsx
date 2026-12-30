import { useStepFocus } from "./use-step-focus";
import { useState } from "react";
import { Check, FileText, RotateCcw, Sparkles, TriangleAlert } from "lucide-react";
import { reviewDraft } from "./experiments";

export function AIReview() {
  const [revised, setRevised] = useState<string[]>([]);
  const [active, setActive] = useState("Hours");
  const [approved, setApproved] = useState(false);
  const fields = reviewDraft(revised);
  const item = fields.find(row => row.field === active)!;
  const pending = fields.some(row => row.mismatch);

  const panel = useStepFocus(approved);
  return <div className="panel draft" ref={panel} tabIndex={-1} role="group" aria-label="Gallery guide">
    <div className="panel-head"><h2><Sparkles /> Gallery guide</h2><span>Sample AI draft</span></div>
    <div className="show-poster">
      <div>West Pier Gallery<strong>Tidal Forms</strong></div>
      <svg viewBox="0 0 144 100" aria-hidden="true">
        <circle cx="92" cy="44" r="38" fill="#fd9d54"/>
        <path fill="#766bb2" d="M0 100Q53 8 105 55T160 30V100Z"/>
        <path fill="#413675" d="M0 100Q38 50 82 72T161 40V100Z"/>
        <path fill="none" stroke="#f7eac9" strokeWidth="2" d="M15 91Q47 58 89 82T159 49M54 95Q63 83 97 95"/>
      </svg>
    </div>
    {approved ? <div className="approved">
      <h3><Check /> Guide approved</h3>
      <p>Visit Tidal Forms, {fields[0].text}. Open {fields[1].text}. {fields[2].text}.</p>
      <p className="muted">Saved in this demo only.</p>
      <button className="subtle" onClick={() => {setRevised([]); setActive("Hours"); setApproved(false)}}><RotateCcw /> Start over</button>
    </div> : <>
      <div className="claims" role="group" aria-label="Check a field against the gallery brief">
        {fields.map(row => <button key={row.field} aria-pressed={row.field === active} onClick={() => setActive(row.field)}>
          <span>{row.field}</span><b>{row.text}</b>
          {row.mismatch ? <TriangleAlert aria-label="Mismatch" className="warn"/> : <Check aria-label="Matches"/>}
        </button>)}
      </div>
      <div className="source">
        <strong><FileText /> Gallery brief · {item.field}</strong>
        <p>{item.source}</p>
        {item.mismatch ? <button className="action" onClick={() => setRevised([...revised, active])}>Use source hours</button>
          : <div className="line"><span>Matches the brief</span>
            {revised.includes(active) && <button className="subtle" onClick={() => setRevised(revised.filter(key => key !== active))}>Undo</button>}</div>}
      </div>
      <div className="line"><span role="status">{pending ? "1 mismatch" : "All fields match"}</span>
        <button className="action" disabled={pending} onClick={() => setApproved(true)}>Approve guide</button>
      </div>
    </>}
  </div>;
}
