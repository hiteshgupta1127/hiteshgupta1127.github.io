import { Suspense } from "react";

import { NotesExplorer, NotesExplorerView } from "@/components/notes/notes-explorer";
import { pageMetadata } from "@/content/seo";
import { requireFullSite } from "@/lib/theme";

const intro = "Small things I figured out at work, written down so I don't figure them out twice.";

export const metadata = pageMetadata({ path: "/notes", title: "Notes", description: intro });

export default function NotesPage() {
  requireFullSite();
  return (
    <Suspense fallback={<NotesExplorerView intro={intro} />}>
      <NotesExplorer intro={intro} />
    </Suspense>
  );
}
