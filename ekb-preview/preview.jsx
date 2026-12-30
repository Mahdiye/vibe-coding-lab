import { createRoot } from "react-dom/client";
import { useState, useEffect, useRef } from "react";
import { NextIntlClientProvider } from "next-intl";
import { AlertTriangle, FileText } from "lucide-react";
import { TechnicalEditorMobileSort } from "@/components/molecules/TechnicalEditorMobilePicker";
import { TechnicalEditorManuscriptCard } from "@/components/molecules/TechnicalEditorManuscriptCard";
import { ManuscriptSearchInput } from "@/components/molecules/ManuscriptSearchInput";
import { QuickViewSidebar } from "@/components/organisms/QuickViewSidebar";
import { ArticleCard } from "@/components/molecules/ArticleCard";
import { LatestReviewerComment } from "last-comment";
import { ConfirmDialog } from "resend-dialog";
import { Button } from "@/components/ui/button";

import { TooltipProvider } from "@/components/ui/tooltip";
import messages from "labels";
import articles from "./articles.json";
import { JournalsTable } from "@/components/organisms/JournalsTable";
import { JournalTableRow } from "@/components/organisms/JournalTableRow";

import { Toaster, toast } from "sonner";
const entries = articles.slice(0, 3).map((a, i) => ({
  code: i + 1,
  id: ["IDJ-2025-0103", "IDJ-2025-0009", "IDJ-2025-0042"][i],
  title: a.title,
  author: { name: ["N. Hassan", "M. Adel", "S. Ibrahim"][i] },
  type: { name: ["Original Article", "Review Article", "Original Article"][i] },
  status: { code: 62, label: "Sent to Technical Editor" },
  passedDays: [2, 6, 4][i],
  submitDate: ["2025-05-06", "2025-05-10", "2025-05-02"][i],
  modifyDate: ["2025-05-15", "2025-05-11", "2025-05-13"][i],
}));
function Queue() {
  const [query, set] = useState("");
  const [params, update] = useState(
    new URLSearchParams("sortBy=modifyDate&sortOrder=desc"),
  );
  const [detail, select] = useState(null);
  const back = useRef(null),
    restore = useRef(null);
  useEffect(() => {
    if (detail) back.current?.focus();
    else if (restore.current) {
      document
        .querySelectorAll("article button")
        [restore.current.index]?.focus();
      restore.current = null;
    }
  }, [detail]);
  useEffect(() => {
    const more = (e) =>
      select(
        entries.find((x) => e.detail.split("?")[0].endsWith("/" + x.code)),
      );
    window.addEventListener("more", more);
    return () => window.removeEventListener("more", more);
  }, []);
  const key = params.get("sortBy"),
    order = params.get("sortOrder");
  const value = (x) => x[key].name || x[key].label || x[key];
  const items = entries
    .filter((x) =>
      [x.title, x.id, x.author.name]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    )
    .sort(
      (a, b) =>
        value(a).localeCompare(value(b), "en", { numeric: true }) *
        (order === "asc" ? 1 : -1),
    );
  const t = messages.TechnicalEditorLists;
  if (detail)
    return (
      <>
        <Button
          ref={back}
          variant="outline"
          onClick={() => {
            restore.current = { index: items.indexOf(detail) };
            select(null);
          }}
        >
          Back to manuscripts
        </Button>
        <h2 className="text-xl font-semibold">{detail.title}</h2>
        <p>
          {detail.id} · {detail.type.name}
        </p>
        <p>{detail.author.name}</p>
      </>
    );
  return (
    <>
      <div>
        <h1 className="text-xl font-semibold">{t.newTitle}</h1>
        <p className="text-sm text-gray-500">{t.newDescription}</p>
      </div>
      <div className="flex items-center gap-3">
        <ManuscriptSearchInput
          inlineCount
          wrapperClassName="min-w-0 flex-1 max-w-none"
          value={query}
          onValueChange={set}
          placeholder={t.searchPlaceholder}
          clearLabel={t.clearSearch}
        />
        <span className="text-sm text-gray-500">
          {items.length} {items.length === 1 ? "item" : "items"}
        </span>
      </div>
      {items.length > 1 && (
        <TechnicalEditorMobileSort
          busy={false}
          sortBy={key}
          sortOrder={order}
          updateSearchParams={(fn) => {
            const next = new URLSearchParams(params);
            fn(next);
            update(next);
          }}
        />
      )}
      {items.map((item) => (
        <TechnicalEditorManuscriptCard
          key={item.code}
          item={item}
          queue="new"
          search={query}
          listQuery={params.toString()}
        />
      ))}
      {!items.length && <p>No manuscripts found</p>}
    </>
  );
}
import records from "journal-data";
// Editorial timing and quotas are isolated demonstration fixtures.
const journals = records.map((record, i) => {
  const delay = [21, 0, 0, 3, 0][i];
  const start = delay ? "2025-09-01" : "2025-10-01";
  return {
    ...record,
    status: "ENABLED",
    publishStatus:
      delay > 7
        ? "SIGNIFICANTLY_DELAYED"
        : delay
          ? "SLIGHTLY_DELAYED"
          : "ON_TIME",
    subjects: [{ name: record.subject }],
    modifiedAt: "2021-01-01",
    joinDate: "2021-01-01",
    similarityCheckUsed: [18, 31, 23, 14, 27][i],
    similarityCheckMax: 100,
    lastIssueMonth: [9, 9, 10, 8, 8][i],
    lastIssueYear: i === 0 ? "2024" : "2025",
    latestVolume: [52, 6, 26, 7, 56][i],
    latestIssue: [1, 3, 1, 8, 2][i],
    start,
    end: delay ? (i === 0 ? "2025-09-30" : "2025-10-18") : "2025-12-31",
    delay,
  };
});
function Tracker() {
  const [active, open] = useState(null),
    [late, filter] = useState(false);
  const list = journals.filter((j) => !late || j.delay);
  window.summary = active;
  window.openJournal = open;
  useEffect(() => {
    const esc = (e) => {
      if (e.key === "Escape") open(null);
    };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, []);
  return (
    <>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <h1 className="text-2xl font-semibold">Journal List</h1>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={late}
            onChange={() => {
              filter(!late);
              open(null);
            }}
          />
          Delayed only
        </label>
      </div>
      <p className="text-sm text-gray-500">
        {list.length} journals · Simulated delays, dates and metrics
      </p>
      <div className="@container">
        <JournalsTable journals={list} onQuickView={open} />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:hidden">
        {list.map((j) => (
          <div className="min-w-0" key={j.code} onClick={() => open(j)}>
            <JournalTableRow journal={j} />
          </div>
        ))}
      </div>
      {active && (
        <QuickViewSidebar
          key={active.code}
          journal={active}
          onClose={() => open(null)}
        />
      )}
    </>
  );
}
import { useSearchParams, useRouter } from "./bridge";
import { ArticlesInteractiveFeatures } from "@/components/molecules/ArticlesInteractiveFeatures";
import { ArticlesFiltersSidebarClient } from "@/components/organisms/ArticlesFiltersSidebarClient";
import { FilterTags } from "@/components/molecules/FilterTags";
import { PendingNavigationProvider } from "@/lib/contexts/PendingNavigationContext";
import { parseArticleFilters } from "@/lib/helpers/articles-helpers";
import {
  matchingArticles,
  options as facets,
  selectedNames,
} from "./facets.mjs";
import { SortResultsToolbar } from "@/components/molecules/SortResultsToolbar";
function Papers() {
  const params = useSearchParams(),
    router = useRouter();
  const raw = Object.fromEntries(
    [...new Set(params.keys())].map((k) => [
      k,
      k.endsWith("Codes") ? params.getAll(k) : params.get(k),
    ]),
  );
  const filters = parseArticleFilters(raw);
  const {
    activeFilterCount: total,
    sortBy,
    sortOrder,
    selectedCategories,
    filterParams,
  } = filters;
  const sort =
    sortBy === "publishedAt" ? "publishedAt-" + sortOrder : "relevancy";
  const rows = matchingArticles(filterParams);
  if (sortBy === "publishedAt")
    rows.sort(
      (a, b) =>
        (a.publishYear - b.publishYear) * (sortOrder === "desc" ? -1 : 1),
    );
  const filterNames = selectedNames(filters);
  const sidebar = (
    <ArticlesFiltersSidebarClient
      {...filters}
      filterNames={filterNames}
      categories={facets(rows, "subject")}
      authors={facets(rows, "author")}
      keywords={facets(rows, "keyword")}
    />
  );
  const t = messages.ResultsSummary;
  const options = [
    { value: "relevancy", label: t.sortRelevance },
    { value: "publishedAt-desc", label: t.sortDateDescending },
    { value: "publishedAt-asc", label: t.sortDateAscending },
  ];
  const count = (
    <p className="text-sm text-gray-500">
      {rows.length} sample {rows.length === 1 ? "result" : "results"}
    </p>
  );
  return (
    <>
      <h1 className="text-2xl font-semibold">Matched Articles</h1>
      <ArticlesInteractiveFeatures
        currentSortBy={params.get("sortBy") || "relevancy"}
        currentSortOrder={params.get("sortOrder") || "desc"}
        activeFilterCount={total}
      >
        {sidebar}
      </ArticlesInteractiveFeatures>
      <div className="hidden lg:block">
        <SortResultsToolbar
          sortLabel="Sort by"
          selectedLabel={options.find((o) => o.value === sort).label}
          options={options}
          results={count}
          value={sort}
          onValueChange={(value) => {
            const next = new URLSearchParams(params);
            if (value === "relevancy") {
              next.delete("sortBy");
              next.delete("sortOrder");
            } else {
              next.set("sortBy", "publishedAt");
              next.set("sortOrder", value.split("-")[1]);
            }
            router.replace("/articles?" + next);
          }}
        />
      </div>
      <div className="lg:hidden">{count}</div>
      <div className="flex gap-5">
        <aside className="hidden lg:block lg:w-80 shrink-0">{sidebar}</aside>
        <div className="flex-1 min-w-0 space-y-4">
          <FilterTags
            {...filters}
            {...filterNames}
            showCount
            selectedCategory={selectedCategories}
            sortBy={sortBy === "publishedAt" ? sortBy : undefined}
            basePath="/articles"
          />
          {rows.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
          {!rows.length && (
            <Button
              onClick={() => {
                router.replace("/articles?search=ai+in+product+design");
              }}
            >
              Restore sample results
            </Button>
          )}
        </div>
      </div>
    </>
  );
}
function Comment() {
  return (
    <section className="flex flex-col gap-5 rounded-2xl border border-gray-100 bg-white p-5 sm:p-6">
      <header>
        <p className="text-sm text-gray-500">{entries[0].id}</p>
        <h1 className="mt-2 text-xl font-semibold">Request Major Revision</h1>
      </header>
      <LatestReviewerComment comment="The sampling criteria are unclear. Please check whether the authors have addressed this in the revised methods section." />
      <label className="flex flex-col gap-2 text-sm font-medium">
        Comments to Author
        <textarea
          className="w-full rounded-lg border border-gray-200 p-3 font-normal"
          rows="5"
          placeholder="Write your message to the author…"
        />
      </label>
    </section>
  );
}
function Similarity() {
  const [open, set] = useState(false),
    [file, choose] = useState("IDJ-2025-0103_Revision_2.pdf"),
    [ar, language] = useState(false);
  const trigger = useRef(null);
  const lang = ar ? "ar" : "en";
  const { title, submit, confirm: t } = messages.similarity[lang];
  useEffect(() => {
    document.documentElement.dir = ar ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [ar, lang]);
  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-semibold">{title}</h1>
        <Button
          variant="outline"
          onClick={() => language(!ar)}
          lang={ar ? "en" : "ar"}
        >
          {ar ? "English" : "العربية"}
        </Button>
      </header>
      <div className="rounded-2xl bg-white p-5 space-y-4">
        <fieldset className="space-y-3">
          <legend className="text-sm font-medium">
            {ar ? "اختر نسخة المخطوطة" : "Choose a manuscript version"}
          </legend>
          {["IDJ-2025-0103_Revision_2.pdf", "IDJ-2025-0103_Revision_1.pdf"].map(
            (name) => (
              <label
                key={name}
                className="flex items-center gap-3 rounded-xl bg-gray-50 p-3 text-sm has-checked:ring-1 has-checked:ring-primary-200"
              >
                <input
                  type="radio"
                  name="file"
                  checked={file === name}
                  onChange={() => choose(name)}
                />
                <FileText
                  className="size-5 shrink-0 text-primary-500"
                  aria-hidden
                />
                <bdi dir="ltr" className="min-w-0 wrap-anywhere">
                  {name}
                </bdi>
              </label>
            ),
          )}
        </fieldset>
        <Button ref={trigger} onClick={() => set(true)}>
          {submit}
        </Button>
      </div>
      <p className="text-sm text-gray-500">
        {ar
          ? "معاينة فقط. لن يتم إرسال أي ملف."
          : "Preview only. No file will be sent."}
      </p>
      <ConfirmDialog
        open={open}
        onOpenChange={set}
        icon={AlertTriangle}
        iconVariant="warning"
        contentClassName="max-h-[calc(100dvh-2rem)] overflow-y-auto"
        title={t.title}
        description={
          <>
            <p>{t.description}</p>
            <bdi dir="auto" className="block font-medium wrap-anywhere">
              {file}
            </bdi>
          </>
        }
        closeLabel={t.cancel}
        cancelLabel={t.cancel}
        confirmLabel={t.confirm}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          trigger.current?.focus();
        }}
        onConfirm={() => {
          set(false);
          toast(
            ar
              ? "انتهت المعاينة. لم يتم إرسال أي ملف."
              : "Preview complete. No file was sent.",
          );
        }}
      />
    </>
  );
}
const Demo =
  {
    sorting: Queue,
    "publication-tracker": Tracker,
    "article-search": Papers,
    "last-comment": Comment,
    "similarity-check": Similarity,
  }[window.name] || Queue;
window.addEventListener(
  "preview-details",
  () =>
    window.summary &&
    window.open(
      window.summary.baseUrl + "new/en",
      "_blank",
      "noopener,noreferrer",
    ),
);
createRoot(document.getElementById("root")).render(
  <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
    <TooltipProvider>
      <main
        data-screen={window.name}
        className="flex flex-col gap-4 p-4 sm:p-6 text-gray-900"
      >
        <PendingNavigationProvider>
          <Demo />
        </PendingNavigationProvider>
      </main>
      <Toaster />
    </TooltipProvider>
  </NextIntlClientProvider>,
);
