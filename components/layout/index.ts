import { Intro, IntroGrid } from "@/components/home/intro";
import { ColumnMenuContact } from "@/components/layout/column/menu-contact";
import { ColumnPageIntro } from "@/components/layout/column/page-intro";
import { ColumnSection } from "@/components/layout/column/section";
import { GridMenuContact } from "@/components/layout/grid/menu-contact";
import { GridPageIntro } from "@/components/layout/grid/page-intro";
import { GridSection } from "@/components/layout/grid/section";
import { byLayout } from "@/lib/theme";

/**
 * The pieces whose markup differs between the column and grid layouts, one file per layout.
 * This is the only place that picks between them; pages and components import from here.
 */
export const Section = byLayout({ column: ColumnSection, grid: GridSection });
export const PageIntro = byLayout({ column: ColumnPageIntro, grid: GridPageIntro });
export const MenuContact = byLayout({ column: ColumnMenuContact, grid: GridMenuContact });
export const Hero = byLayout({ column: Intro, grid: IntroGrid });
