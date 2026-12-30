import { useState } from "react";
import { Check, Copy, Palette, RotateCcw, TriangleAlert } from "lucide-react";
import { bestInk, contrast } from "./experiments";

const colors = ["#ea815c", "#fec96b", "#97d2b6", "#236456", "#6241a0", "#17354b"];
const initial = { fill: colors[0], ink: "#ffffff" };

export function Contrast() {
  const [pair, setPair] = useState(initial);
  const [copied, setCopied] = useState("");
  const { fill, ink } = pair;
  const ratio = contrast(fill, ink);
  const passes = ratio >= 4.5;
  const css = `--button-fill: ${fill};\n--button-text: ${ink};`;
  function update(next: typeof pair) {
    setPair(next);
    setCopied("");
  }
  async function copy() {
    try { await navigator.clipboard.writeText(css); setCopied("Copied both tokens."); }
    catch { setCopied("Select and copy the CSS below."); }
  }
  return <div className="panel colors">
    <div className="panel-head"><h2><Palette /> Button colors</h2>
      <button className="subtle" onClick={() => update(initial)}><RotateCcw /> Reset</button>
    </div>
    <div className="color-preview">
      <span style={{color: ink, backgroundColor: fill}}>Save changes</span>
    </div>
    <div className="swatches" role="group" aria-label="Preset fills">
      {colors.map(color => <button aria-label={"Fill " + color} aria-pressed={fill === color} key={color}
        onClick={() => update({...pair, fill: color})}>
        <span style={{backgroundColor: color, color: bestInk(color)}}>{fill === color && <Check />}</span>
      </button>)}
    </div>
    <div className="pickers">
      {(["fill", "ink"] as const).map(key => <label key={key}>
        <input type="color" aria-label={key === "fill" ? "Button fill" : "Text color"} value={pair[key]}
          onChange={e => update({...pair, [key]: e.target.value})} />
        <span>{key === "fill" ? "Fill" : "Text"}<b>{pair[key]}</b></span>
      </label>)}
    </div>
    <div className="score" role="status">
      <strong>{(Math.floor(ratio * 100) / 100).toFixed(2)}:1</strong>
      <span>{passes ? <Check /> : <TriangleAlert className="warn" />}{passes ? "Pass" : "Fail"} · AA normal text</span>
    </div>
    <div className="line">
      <button className="action" disabled={ink === bestInk(fill)} onClick={() => update({fill, ink: bestInk(fill)})}>
        {ink === bestInk(fill) ? "Text optimized" : "Optimize text color"}</button>
      <button className="subtle" onClick={copy}><Copy /> Copy CSS</button>
    </div>
    <div aria-live="polite">{copied && <p>{copied}</p>}</div>
    {copied.startsWith("Select") && <pre>{css}</pre>}
  </div>;
}
