const fs = require("node:fs"),
  path = require("node:path");
const root =
  process.env.EKB_PROJECTS || path.join(process.env.HOME, "Documents/Projects");
const web = (n) => path.join(root, "journal-" + n, "apps/web");
const w = web("4783"),
  deps = w + "/node_modules",
  pnpm = w + "/../../node_modules/.pnpm";
const esbuild = require(pnpm + "/esbuild@0.25.12/node_modules/esbuild");
const postcss = require(pnpm + "/postcss@8.5.23/node_modules/postcss");
const tw = require("node:module").createRequire(w + "/package.json")(
  "@tailwindcss/postcss",
);
const read = (p) => fs.readFileSync(p, "utf8");
const labels = (n) => JSON.parse(read(web(n) + "/translations/en.json"));
const en = labels("4783"),
  other = labels("system"),
  sim = labels("4778");
const messages = Object.fromEntries(
  [
    "FilterTags",
    "ResultsSummary",
    "JournalsSidebarClient",
    "JournalsTable",
    "ListTable",
    "JournalStatusToggle",
    "TechnicalEditorLists",
    "ManuscriptListTable",
    "AuthorManuscripts",
    "EditorQueueSort",
    "QuickViewSidebar",
    "frequency",
    "ArticleCard",
    "ArticlesPage",
  ].map((k) => [k, en[k]]),
);
messages.AdminNewManuscriptDetailPage = {
  latestReviewerComment:
    other.AdminNewManuscriptDetailPage.latestReviewerComment,
};
messages.similarity = Object.fromEntries(
  ["en", "ar"].map((locale) => {
    const form = JSON.parse(
      read(web("4778") + "/translations/" + locale + ".json"),
    ).AdminNewManuscriptDetailPage.similarityCheckForm;
    return [
      locale,
      { title: form.title, submit: form.submit, confirm: form.resendConfirm },
    ];
  }),
);
messages.QuickViewSidebar.viewEditDetails = "Visit journal";
messages.QuickViewSidebar.generalInfo = "Journal details · Simulated schedule";
const output = path.resolve(__dirname, "../node_modules/.cache/ekb");
fs.mkdirSync(output, { recursive: true });
fs.writeFileSync(output + "/labels.json", JSON.stringify(messages));
const alias = {
  "@/components/molecules/action-buttons": "./bridge.jsx",
  "@/lib/data/articles-facets-data": "./facets.mjs",
  "next/navigation": "./bridge.jsx",
  "@/i18n/navigation": "./bridge.jsx",
  "@/lib/data/subjects-data": "./bridge.jsx",
  "@/lib/react-query/management-journals/management-journals": "./bridge.jsx",
  "@/lib/helpers/revision-reviewer-reports":
    web("system") + "/lib/helpers/revision-reviewer-reports.ts",
  "last-comment":
    web("system") + "/components/molecules/LatestReviewerComment.tsx",
  "resend-dialog": web("4778") + "/components/molecules/ConfirmDialog.tsx",
  "@/components/ui/dialog": web("4778") + "/components/ui/dialog.tsx",
  labels: output + "/labels.json",
  "@": w,
  ...Object.fromEntries(
    ["react", "react-dom", "next-intl", "lucide-react", "sonner"].map((k) => [
      k,
      deps + "/" + k,
    ]),
  ),
};
async function build() {
  const journals = await Promise.all(
    require("./journals.json").map(async (journal) => {
      const file = path.join(output, "covers", journal.code + ".jpg");
      fs.mkdirSync(path.dirname(file), { recursive: true });
      if (!fs.existsSync(file)) {
        const response = await fetch(journal.coversheet, {
          signal: AbortSignal.timeout(12000),
        });
        if (
          !response.ok ||
          !response.headers.get("content-type")?.startsWith("image/")
        )
          throw Error("Cover unavailable for " + journal.title);
        fs.writeFileSync(file, Buffer.from(await response.arrayBuffer()));
      }
      return {
        ...journal,
        coversheet:
          "data:image/jpeg;base64," + fs.readFileSync(file).toString("base64"),
      };
    }),
  );
  fs.writeFileSync(output + "/journals.json", JSON.stringify(journals));
  alias["journal-data"] = output + "/journals.json";
  const result = await esbuild.build({
    absWorkingDir: __dirname,
    entryPoints: ["preview.jsx"],
    write: false,
    bundle: true,
    minify: true,
    jsx: "automatic",
    metafile: true,
    alias,
    nodePaths: [deps],
    define: { "process.env.NODE_ENV": '"production"' },
    logLimit: 4,
  });
  const sources = Object.keys(result.metafile.inputs)
    .filter((x) => /\.[jt]sx?$/.test(x) && !x.includes("node_modules"))
    .map((x) => path.resolve(__dirname, x));
  const css =
    read(w + "/app/globals.css").replace(
      "@import 'tailwindcss';",
      "@import 'tailwindcss' source(none);",
    ) + sources.map((s) => '\n@source "' + s + '";').join("");
  const compiled = await postcss([tw({ base: w, optimize: true })]).process(
    css,
    { from: w + "/app/globals.css" },
  );
  const arabicDir = w + "/public/fonts/Noto_Sans_Arabic/";
  const arabicFont = fs
    .readFileSync(arabicDir + "NotoSansArabic-VariableFont_wdth,wght.ttf")
    .toString("base64");
  const font = fs
    .readFileSync(__dirname + "/../public/fonts/inter.woff2")
    .toString("base64");
  fs.writeFileSync(
    output + "/preview.html",
    '<!doctype html><html lang="en" dir="ltr"><meta name="viewport" content="width=device-width, initial-scale=1"><style>' +
      compiled.css +
      "/* " +
      read(arabicDir + "OFL.txt") +
      " */" +
      "@font-face{font-family:NotoArabic;src:url(data:font/ttf;base64," +
      arabicFont +
      ");font-weight:100 900;unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFF}" +
      read(__dirname + "/preview.css") +
      "@font-face{font-family:Inter;src:url(data:font/woff2;base64," +
      font +
      ')}body{font-family:Inter,NotoArabic,sans-serif;background:#f9fafb}</style><div id="root"></div><script>' +
      result.outputFiles[0].text.replaceAll("</script", "<\\/script") +
      "</script></html>",
  );
}
build().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
