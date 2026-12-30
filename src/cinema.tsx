import { useStepFocus } from "./use-step-focus";
import { useState } from "react";
import { Armchair, Check, Clapperboard, RotateCcw, X } from "lucide-react";
import { blocks, rows, seatPrice, taken, together } from "./experiments";

export function Cinema() {
  const [count, setCount] = useState(2);
  const [selected, setSelected] = useState<string[]>([]);
  const [review, setReview] = useState(false);
  const [hint, setHint] = useState("");
  const total = selected.reduce((sum, seat) => sum + seatPrice(seat), 0);
  const complete = selected.length === count;

  function suggest() {
    const seats = together(count);
    if (seats.length) setSelected(seats);
    setHint(seats.length ? "Together in row " + seats[0][0] + "." : "Only three seats per block. Choose separate seats or fewer tickets.");
  }
  function toggle(id: string) {
    setHint("");
    if (selected.includes(id)) setSelected(selected.filter(seat => seat !== id));
    else if (!complete) setSelected([...selected, id]);
    else setHint("Deselect a seat before choosing another.");
  }
  function reset() {
    setCount(2); setSelected([]); setHint(""); setReview(false);
  }

  const panel = useStepFocus(review);
  return <div className="panel cinema" ref={panel} tabIndex={-1} role="group" aria-label="Cinema seats">
    <div className="panel-head"><h2><Clapperboard /> Night at the cinema</h2>
      <button className="subtle" onClick={reset}><RotateCcw /> Reset</button>
    </div>
    {review ? <>
      <div className="ticket">
        <p>Screen 2 · 19:30</p>
        <h3>City of Stars</h3>
        {selected.map(id => <div key={id} className="line"><span>Seat {id} · {seatPrice(id) === 16 ? "Premium" : "Standard"}</span><strong>€{seatPrice(id)}</strong></div>)}
        <div className="line"><b>Total</b><b>€{total}</b></div>
      </div>
      <p className="muted">Preview only. No seats have been booked.</p>
      <button className="action" onClick={() => setReview(false)}>Change seats</button>
    </> : <>
      <div className="line">
        <label>Tickets<select value={count} onChange={e => {setCount(Number(e.target.value)); setSelected([]); setHint("")}}>
          {[1,2,3,4].map(n => <option key={n}>{n}</option>)}
        </select></label>
        <button className="subtle" onClick={suggest}>Find seats together</button>
      </div>
      <div className="screen">Screen 2 · 19:30</div>
      <div className="seats" role="group" aria-label="Cinema seats">
        {rows.map(row => <div className="row" key={row}>
          <b>{row}</b>
          {blocks.map(block => <div key={block[0]}>
            {block.map(n => {
              const id = row + n;
              return <button key={id} disabled={taken.has(id)} aria-pressed={selected.includes(id)}
                aria-label={id + (taken.has(id) ? ", taken" : ", €" + seatPrice(id))} onClick={() => toggle(id)}>
                {taken.has(id) ? <X /> : selected.includes(id) ? <Check /> : n}
              </button>;
            })}
          </div>)}
        </div>)}
      </div>
      <div className="legend"><span>Rows A–D €12</span><span>Row E €16</span><span><X /> Taken</span></div>
      <div role="status">
        <p>{hint}</p>
        <div className="line"><strong><Armchair /> {selected.join(", ") || "Choose seats"} · €{total}</strong>
          <button className="action" disabled={!complete} onClick={() => setReview(true)}>{complete ? "Review tickets" : selected.length + " of " + count + " seats"}</button>
        </div>
      </div>
    </>}
  </div>;
}
