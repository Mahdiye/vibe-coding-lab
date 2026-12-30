import { useStepFocus } from "./use-step-focus";
import { useState } from "react";
import { LockKeyhole, Users, Undo2 } from "lucide-react";
import { planAccess, team, type Member } from "./experiments";

export function TeamAccess() {
  const [members, setMembers] = useState(team);
  const [selected, setSelected] = useState<string[]>([]);
  const [role, setRole] = useState<"Editor" | "Viewer">("Editor");
  const [review, setReview] = useState(false);
  const [previous, setPrevious] = useState<Member[] | null>(null);
  const [message, setMessage] = useState("");
  const { changes, next } = planAccess(members, selected, role);
  const editable = members.filter(m => m.role !== "Owner");
  const all = selected.length === editable.length;
  const count = changes.length + (changes.length === 1 ? " change" : " changes");

  function apply() {
    setPrevious(members);
    setMembers(next);
    setMessage(count + " applied");
    setReview(false);
    setSelected([]);
  }

  const panel = useStepFocus(review);
  return <div className="panel access" ref={panel} tabIndex={-1} role="group" aria-label="Studio access">
    <div className="panel-head"><h2><Users /> Studio access</h2><span>4 members</span></div>
    {review ? <>
      <h3>Review {count}</h3>
      <p className="muted">{role === "Editor" ? "These members will be able to edit shared files." : "These members will lose editing access."}</p>
      {changes.map(m => <div className="line person" key={m.name}><strong>{m.name}</strong><span>{m.role} → {role}</span></div>)}
      <div className="line"><button className="subtle" onClick={() => setReview(false)}>Go back</button>
        <button className="action" onClick={apply}>Apply {count}</button></div>
    </> : <>
      <div className="line">
        <label><input type="checkbox" checked={all} ref={el => {if (el) el.indeterminate = !all && selected.length > 0}}
          onChange={() => setSelected(all ? [] : editable.map(m => m.name))} /> Select all eligible</label>
        <span>{selected.length} selected</span>
      </div>
      {members.map(m => <label key={m.name} className="person">
        <input type="checkbox" checked={selected.includes(m.name)} disabled={m.role === "Owner"}
          onChange={e => setSelected(e.target.checked ? [...selected, m.name] : selected.filter(s => s !== m.name))} />
        <span className="avatar" aria-hidden="true">{m.name.split(" ").map(w => w[0])}</span>
        <strong>{m.name}</strong><span>{m.role === "Owner" && <LockKeyhole />}{m.role}</span>
      </label>)}
      <div className="line">
        <label>Set role<select value={role} onChange={e => setRole(e.target.value === "Viewer" ? "Viewer" : "Editor")}>
          <option>Editor</option><option>Viewer</option>
        </select></label>
        <button className="action" disabled={!changes.length} onClick={() => setReview(true)}>Review {count}</button>
      </div>
      <div className="line notice" role="status">
        {selected.length > 0 ? <span>{selected.length - changes.length} already {selected.length - changes.length === 1 ? "has" : "have"} this role.</span> :
          <span>{message || "Owner access is protected."}</span>}
        {previous && <button className="subtle" onClick={() => {
          setMembers(previous); setPrevious(null); setSelected([]); setMessage("Previous roles restored.");
        }}><Undo2 /> Undo</button>}
      </div>
    </>}
  </div>;
}
