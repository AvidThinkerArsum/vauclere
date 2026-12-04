import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope, Michroma } from "next/font/google";
import "./globals.css";

// Wide grotesk for wordmarks, nav and labels.
const michroma = Michroma({ variable: "--font-michroma", weight: "400", subsets: ["latin"] });
// Refined serif for display lines.
const instrument = Instrument_Serif({ variable: "--font-instrument", weight: "400", style: ["normal", "italic"], subsets: ["latin"] });
// Quiet sans for running text.
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vauclère — Two open cars, built by hand",
  description:
    "Verdin and Sumac: two open two-seaters hand-built by eleven people, twenty-four a year. Request a private viewing. A fictional atelier and design demo.",
  openGraph: {
    title: "Vauclère — Two open cars, built by hand",
    description: "Verdin and Sumac, twenty-four a year. Request a private viewing. (A fictional atelier and design demo.)",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ECEBDF",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${michroma.variable} ${instrument.variable} ${manrope.variable}`}>
      <body>
        <a
          href="#inquiry"
          className="wide fixed left-4 top-4 z-[100] -translate-y-24 bg-moss px-5 py-4 text-[0.62rem] text-paper focus:translate-y-0"
        >
          Skip to the viewing form
        </a>
        {children}
      </body>
    </html>
  );
}
