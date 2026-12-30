import { useState } from "react";
import { useStepFocus } from "./use-step-focus";
import { blocker, changeSelection, reviewers } from "./publishing";

export function PeerReview() {
  const [names, setNames] = useState<string[]>([]);
  const [preview, setPreview] = useState(false);
  const panel = useStepFocus(preview);
  return <section className="proof review" aria-label="Reviewer selection" tabIndex={-1} ref={panel}>
    <div className="desk-line"><h2>{preview ? "Invitation Preview" : "Select Reviewers"}</h2><span>MS–064</span></div>
    <div className="manuscript"><small>Research article · Round 1</small><strong>How street trees cool city blocks</strong></div>
    {preview ? <>
      <p>Two separate drafts for <b>{names.join(" and ")}</b></p>
      <blockquote>Would you review “How street trees cool city blocks” for our next issue? Please let us know if you have a conflict of interest.</blockquote>
      <p className="quiet">Preview only. No messages will be sent.</p>
      <button className="press" onClick={() => setPreview(false)}>Edit selection</button>
    </> : <>
      <div className="candidate legend-row"><span>Reviewer / expertise</span><span>Active reviews</span></div>
      {reviewers.map(person => {
        const reason = blocker(person);
        const checked = names.includes(person.name);
        const full = !checked && names.length === 2;
        return <label className="candidate entry" key={person.name}>
          <input type="checkbox" disabled={!!reason || full} checked={checked} onChange={() => setNames(changeSelection(names, person.name))}/>
          <span><strong>{person.name}</strong><small>{person.topic}</small></span>
          <span className={reason ? "warning" : ""}>{reason || person.active + " of " + person.capacity}</span>
        </label>;
      })}
      <div className="desk-line actions">
        <span role="status">{names.length} of 2 selected</span>
        <button className="press" disabled={names.length !== 2} onClick={() => setPreview(true)}>Preview invitations</button>
      </div>
    </>}
  </section>;
}
