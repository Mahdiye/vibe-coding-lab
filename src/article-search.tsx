import { useState } from "react";
import { Bookmark, Search, X, ChevronDown } from "lucide-react";
import { journals } from "./sort";
import { findArticles } from "./publishing";

export function ArticleSearch() {
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState<number[]>([]);
  const [only, setOnly] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const results = findArticles(query, saved, only);
  return <section className="proof search" aria-label="Article finder">
    <div className="desk-line"><h2>Search Articles</h2>
      <button className="saved" aria-pressed={only} onClick={() => setOnly(!only)}>
        <Bookmark size={16} fill={only ? "currentColor" : "none"}/>{only ? "Show all" : "Saved (" + saved.length + ")"}
      </button>
    </div>
    <div className="query">
      <Search size={18}/>
      <input type="search" aria-label="Search titles, authors and abstracts" placeholder="Title, author or abstract" value={query} onChange={e => setQuery(e.target.value)}/>
      {query && <button aria-label="Clear search" onClick={() => setQuery("")}><X size={16}/></button>}
    </div>
    <p className="result-count" role="status">{results.length} {only ? "saved " : ""}{results.length === 1 ? "article" : "articles"}</p>
    {results.length === 0 && <div className="blank">
      <p>{only && !saved.length ? "Bookmark an article to see it here." : "No matches. Try a broader word such as “shade”."}</p>
      <button className="under" onClick={() => {setOnly(false); setQuery("")}}>Show all articles</button>
    </div>}
    {results.map(article => {
      const journal = journals.find(j => j.id === article.journal)!;
      const id = article.id;
      const marked = saved.includes(id);
      return <div className="entry paper" key={id}>
        <button aria-expanded={open === id} onClick={() => setOpen(open === id ? null : id)}>
          <strong>{article.title} <ChevronDown size={14}/></strong>
          <small>{article.author} · {journal.title} · Jun 2026</small>
        </button>
        <button className="bookmark" aria-pressed={marked} aria-label={"Save " + article.title}
          onClick={() => setSaved(marked ? saved.filter(i => i !== id) : [...saved, id])}>
          <Bookmark size={19} fill={marked ? "currentColor" : "none"}/>
        </button>
        {open === id && <p><b>Abstract. </b>{article.note}</p>}
      </div>;
    })}
  </section>;
}
