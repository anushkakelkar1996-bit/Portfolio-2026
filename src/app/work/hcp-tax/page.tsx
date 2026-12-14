import type { Metadata } from "next";
import { Manrope, Open_Sans } from "next/font/google";
import Link from "next/link";
import { SectionTabs } from "@/components/home/SectionTabs";
import { Sidebar } from "@/components/home/Sidebar";
import { CaseAI, CaseDecisions, CaseShipped, CaseStart } from "./Boards";
import "../../home.css";
import "../gofundme/case.css";
import "./boards.css";
import "./tax.css";
import "../case-type.css";

// Manrope is Housecall Pro's own UI font, used only inside the product screens.
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-manrope", display: "swap" });
const openSans = Open_Sans({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-open-sans", display: "swap" });

const TITLE = "Housecall Pro: Verification for AI-generated answers";
const DESC = "HCP AI explains the sales tax on every job, and verifies every number before a user repeats it to a customer.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  openGraph: { title: TITLE, description: DESC, images: ["/opengraph-image"] },
};

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "hcp-ai", label: "HCP AI" },
  { id: "decisions", label: "Decisions" },
  { id: "final", label: "Final design" },
];

export default function HcpTaxCase() {
  return (
    <div className={`home ${manrope.variable} ${openSans.variable}`}>
      <div className="shell">
        <Sidebar />

        <main id="content" tabIndex={-1} className="main cs ht">
          <SectionTabs
            tabs={TABS}
            lead={
              <Link href="/#hcp-tax" className="cs-back">
                <span aria-hidden="true">←</span> Work
              </Link>
            }
          />

          <div id="overview">
            <CaseStart />
          </div>
          <div className="ht-board" id="hcp-ai">
            <CaseAI />
          </div>
          <div className="ht-board" id="decisions">
            <CaseDecisions />
          </div>
          <div className="ht-board" id="final">
            <CaseShipped />
          </div>

          <Link href="/work/hcp-funding" className="cs-next">
            <span className="cs-cap">Next case study</span>
            <span className="cs-next-t">
              Business Financing <span className="arr" aria-hidden="true">→</span>
            </span>
          </Link>
        </main>
      </div>
    </div>
  );
}
