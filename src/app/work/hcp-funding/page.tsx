import type { Metadata } from "next";
import { Manrope, Open_Sans } from "next/font/google";
import Link from "next/link";
import { SectionTabs } from "@/components/home/SectionTabs";
import { Sidebar } from "@/components/home/Sidebar";
import { CaseDecisions, CaseGuard, CaseLogic, CaseShipped, CaseStart } from "./Boards";
import "../../home.css";
import "../gofundme/case.css";
import "./boards.css";
import "./funding.css";
import "../case-type.css";

// Manrope is Housecall Pro's own UI font, used only inside the product screens.
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-manrope", display: "swap" });
const openSans = Open_Sans({ subsets: ["latin"], weight: ["700"], variable: "--font-open-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Housecall Pro: AI you can trust with business financing",
  description:
    "One Business Financing page that shows the Stripe, Pipe and Fundbox offers side by side in dollars, with HCP AI to explain them.",
  openGraph: { title: "Housecall Pro: AI you can trust with business financing", description: "One Business Financing page that shows the Stripe, Pipe and Fundbox offers side by side in dollars, with HCP AI to explain them.", images: ["/opengraph-image"] },
};

// Housecall Pro Business Financing case study, inside the homepage shell.
// The sections come from the finished design canvas ("Designing AI you can
// trust with business financing"), converted by dc2tsx into ./Boards.tsx.

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "why-ai", label: "Why AI" },
  { id: "decisions", label: "Decisions" },
  { id: "hcp-ai", label: "HCP AI" },
  { id: "final", label: "Final design" },
  { id: "impact", label: "Impact" },
];

export default function HcpFundingCase() {
  return (
    <div className={`home ${manrope.variable} ${openSans.variable}`}>
      <div className="shell">
        <Sidebar />

        <main id="content" tabIndex={-1} className="main cs hf">
          <SectionTabs
            tabs={TABS}
            lead={
              <Link href="/#hcp-funding" className="cs-back">
                <span aria-hidden="true">←</span> Work
              </Link>
            }
          />

          <CaseStart />
          <div className="hf-board">
            <CaseGuard />
          </div>
          <div className="hf-board">
            <CaseDecisions />
          </div>
          <div className="hf-board">
            <CaseLogic />
          </div>
          <div className="hf-board">
            <CaseShipped />
          </div>

          <Link href="/work/gofundme" className="cs-next">
            <span className="cs-cap">Next case study</span>
            <span className="cs-next-t">
              GoFundMe <span className="arr" aria-hidden="true">→</span>
            </span>
          </Link>
        </main>
      </div>
    </div>
  );
}
