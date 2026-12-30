export const ReadonlyURLSearchParams = URLSearchParams;
export function Link({ href, children, ...props }) {
  return href.startsWith("http") ? (
    <a {...props} href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  ) : (
    <button
      {...props}
      onClick={() =>
        window.dispatchEvent(new CustomEvent("more", { detail: href }))
      }
    >
      {children}
    </button>
  );
}
export const fetchSubjectsData = async () => [];
export function useManagementJournalControllerGetJournalSummary(code) {
  const journal = window.summary;
  return {
    data: {
      data: {
        ...journal,
        stats: {
          nextIssuePeriodStart: journal.start,
          nextIssuePeriodEnd: journal.end,
          totalViews: 12580,
          totalDownloads: 3291,
          averagePublicationDelayDays: journal.delay,
          totalSubmissions: 130,
          acceptanceRate: 42,
          totalRejected: 41,
          totalPublishedArticles: 53,
          totalUsers: 177,
        },
      },
    },
  };
}
import { Eye, MoreVertical, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
export function ActionButtons({ journal, onQuickView }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={"Actions for " + journal.title}
          onClick={(e) => e.stopPropagation()}
        >
          <MoreVertical size={18} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-[220px] p-1"
        onClick={(e) => e.stopPropagation()}
      >
        <DropdownMenuItem
          onSelect={() => (onQuickView || window.openJournal)(journal)}
        >
          <Eye size={16} />
          Quick View
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <a href={journal.baseUrl + "new/en"} target="_blank" rel="noreferrer">
            <ExternalLink size={16} />
            Visit journal
          </a>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
import { useSyncExternalStore } from "react";
let params = new URLSearchParams("search=ai+in+product+design");
const subscribe = (fn) => {
  window.addEventListener("query", fn);
  return () => window.removeEventListener("query", fn);
};
export const useSearchParams = () =>
  useSyncExternalStore(subscribe, () => params);
export const usePathname = () => "/articles";
const router = {
  push: (url) =>
    url.startsWith("/articles")
      ? router.replace(url)
      : window.dispatchEvent(new Event("preview-details")),
  replace: (url) => {
    const next = new URL(url, "https://example.org").searchParams;
    if (next.toString() !== params.toString()) {
      params = next;
      window.dispatchEvent(new Event("query"));
    }
  },
};
export const useRouter = () => router;
