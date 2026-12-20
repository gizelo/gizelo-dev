import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

type LegalPageProps = {
  title: string;
  subtitle?: string;
  back?: { href: string; label: string };
  children: React.ReactNode;
};

const LegalPage = ({ title, subtitle, back, children }: LegalPageProps) => (
  <div className="flex min-h-screen flex-col bg-white text-ink">
    <SiteHeader />
    <main id="main-content" className="site-container flex-1 pb-20 pt-6 sm:pt-8">
      <div className="max-w-3xl">
        {back && (
          <Link
            href={back.href}
            className="focus-ring inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink/65 hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {back.label}
          </Link>
        )}
        <h1 className="mt-6 text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-none tracking-[-0.045em]">
          {title}
        </h1>
        {subtitle && <p className="mt-4 font-medium text-ink/60">{subtitle}</p>}
        <div className="legal-prose mt-10">{children}</div>
      </div>
    </main>
    <SiteFooter />
  </div>
);

export default LegalPage;
