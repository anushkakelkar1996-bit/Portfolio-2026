import { Nav } from "@/components/Nav";
import { SiteFooter } from "@/components/SiteFooter";

// Inner pages (Play, About, case studies) keep the top nav and footer.
// The homepage has its own sidebar instead.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <div className="flex-1">{children}</div>
      <SiteFooter />
    </>
  );
}
