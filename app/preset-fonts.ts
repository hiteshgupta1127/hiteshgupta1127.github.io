import localFont from "next/font/local";
import { Albert_Sans, Bricolage_Grotesque, Crimson_Pro, DM_Mono, DM_Sans, Figtree, Fraunces, Funnel_Display, Funnel_Sans, Geist, Geist_Mono, Hanken_Grotesk, IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Serif, Instrument_Sans, Instrument_Serif, Inter, JetBrains_Mono, Lora, Manrope, Mona_Sans, Newsreader, Onest, Plus_Jakarta_Sans, Public_Sans, Red_Hat_Display, Red_Hat_Mono, Red_Hat_Text, Schibsted_Grotesk, Source_Sans_3, Source_Serif_4, Space_Grotesk, Work_Sans } from "next/font/google";

const albertSans = Albert_Sans({ subsets: ["latin"], variable: "--pf-albert-sans", display: "swap", preload: false });
const bricolageGrotesque = Bricolage_Grotesque({ subsets: ["latin"], variable: "--pf-bricolage-grotesque", display: "swap", preload: false });
const crimsonPro = Crimson_Pro({ subsets: ["latin"], style: ["normal", "italic"], variable: "--pf-crimson-pro", display: "swap", preload: false });
const dMMono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--pf-dm-mono", display: "swap", preload: false });
const dMSans = DM_Sans({ subsets: ["latin"], variable: "--pf-dm-sans", display: "swap", preload: false });
const figtree = Figtree({ subsets: ["latin"], variable: "--pf-figtree", display: "swap", preload: false });
const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--pf-fraunces", display: "swap", preload: false });
const funnelDisplay = Funnel_Display({ subsets: ["latin"], variable: "--pf-funnel-display", display: "swap", preload: false });
const funnelSans = Funnel_Sans({ subsets: ["latin"], variable: "--pf-funnel-sans", display: "swap", preload: false });
const geist = Geist({ subsets: ["latin"], variable: "--pf-geist", display: "swap", preload: false });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--pf-geist-mono", display: "swap", preload: false });
const hankenGrotesk = Hanken_Grotesk({ subsets: ["latin"], variable: "--pf-hanken-grotesk", display: "swap", preload: false });
const iBMPlexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--pf-ibm-plex-mono", display: "swap", preload: false });
const iBMPlexSans = IBM_Plex_Sans({ subsets: ["latin"], variable: "--pf-ibm-plex-sans", display: "swap", preload: false });
const iBMPlexSerif = IBM_Plex_Serif({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--pf-ibm-plex-serif", display: "swap", preload: false });
const instrumentSans = Instrument_Sans({ subsets: ["latin"], variable: "--pf-instrument-sans", display: "swap", preload: false });
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--pf-instrument-serif", display: "swap", preload: false });
const inter = Inter({ subsets: ["latin"], variable: "--pf-inter", display: "swap", preload: false });
const jetBrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--pf-jetbrains-mono", display: "swap", preload: false });
const lora = Lora({ subsets: ["latin"], style: ["normal", "italic"], variable: "--pf-lora", display: "swap", preload: false });
const manrope = Manrope({ subsets: ["latin"], variable: "--pf-manrope", display: "swap", preload: false });
const monaSans = Mona_Sans({ subsets: ["latin"], variable: "--pf-mona-sans", display: "swap", preload: false });
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--pf-newsreader", display: "swap", preload: false });
const onest = Onest({ subsets: ["latin"], variable: "--pf-onest", display: "swap", preload: false });
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--pf-plus-jakarta-sans", display: "swap", preload: false });
const publicSans = Public_Sans({ subsets: ["latin"], variable: "--pf-public-sans", display: "swap", preload: false });
const redHatDisplay = Red_Hat_Display({ subsets: ["latin"], variable: "--pf-red-hat-display", display: "swap", preload: false });
const redHatMono = Red_Hat_Mono({ subsets: ["latin"], variable: "--pf-red-hat-mono", display: "swap", preload: false });
const redHatText = Red_Hat_Text({ subsets: ["latin"], variable: "--pf-red-hat-text", display: "swap", preload: false });
const schibstedGrotesk = Schibsted_Grotesk({ subsets: ["latin"], variable: "--pf-schibsted-grotesk", display: "swap", preload: false });
const sourceSans3 = Source_Sans_3({ subsets: ["latin"], variable: "--pf-source-sans-3", display: "swap", preload: false });
const sourceSerif4 = Source_Serif_4({ subsets: ["latin"], style: ["normal", "italic"], variable: "--pf-source-serif-4", display: "swap", preload: false });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--pf-space-grotesk", display: "swap", preload: false });
const workSans = Work_Sans({ subsets: ["latin"], variable: "--pf-work-sans", display: "swap", preload: false });

const generalSans = localFont({
  src: "./fonts/GeneralSans-Variable.ttf",
  weight: "200 700",
  variable: "--pf-general-sans",
  display: "swap",
  preload: false,
});

/** Loaded only when a font preset is chosen in site.config.ts. */
export const presetFontVariables = [
  generalSans,
  albertSans,
  bricolageGrotesque,
  crimsonPro,
  dMMono,
  dMSans,
  figtree,
  fraunces,
  funnelDisplay,
  funnelSans,
  geist,
  geistMono,
  hankenGrotesk,
  iBMPlexMono,
  iBMPlexSans,
  iBMPlexSerif,
  instrumentSans,
  instrumentSerif,
  inter,
  jetBrainsMono,
  lora,
  manrope,
  monaSans,
  newsreader,
  onest,
  plusJakartaSans,
  publicSans,
  redHatDisplay,
  redHatMono,
  redHatText,
  schibstedGrotesk,
  sourceSans3,
  sourceSerif4,
  spaceGrotesk,
  workSans,
].map((font) => font.variable).join(" ");
