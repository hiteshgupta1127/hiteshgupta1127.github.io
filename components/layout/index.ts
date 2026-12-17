import { Intro, IntroGrid } from "@/components/home/intro";
import { ColumnAboutHeader } from "@/components/layout/column/about-header";
import { ColumnMenuContact } from "@/components/layout/column/menu-contact";
import { ColumnPageIntro } from "@/components/layout/column/page-intro";
import { ColumnRecentToggle } from "@/components/layout/column/recent-toggle";
import { ColumnSearchIcon } from "@/components/layout/column/search-icon";
import { ColumnSection } from "@/components/layout/column/section";
import { GridAboutHeader } from "@/components/layout/grid/about-header";
import { GridMenuContact } from "@/components/layout/grid/menu-contact";
import { GridPageIntro } from "@/components/layout/grid/page-intro";
import { GridRecentToggle } from "@/components/layout/grid/recent-toggle";
import { GridSearchIcon } from "@/components/layout/grid/search-icon";
import { GridSection } from "@/components/layout/grid/section";
import { byLayout } from "@/lib/theme";

/**
 * The pieces whose markup differs between the column and grid layouts, one file per layout.
 * This is the only place that picks between them; pages and components import from here.
 */
export const Section = byLayout({ column: ColumnSection, grid: GridSection });
export const PageIntro = byLayout({ column: ColumnPageIntro, grid: GridPageIntro });
export const AboutHeader = byLayout({ column: ColumnAboutHeader, grid: GridAboutHeader });
export const RecentToggle = byLayout({ column: ColumnRecentToggle, grid: GridRecentToggle });
export const SearchIcon = byLayout<() => React.ReactElement | null>({ column: ColumnSearchIcon, grid: GridSearchIcon });
export const MenuContact = byLayout({ column: ColumnMenuContact, grid: GridMenuContact });
export const Hero = byLayout({ column: Intro, grid: IntroGrid });
