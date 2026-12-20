import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ownApps } from "@/constants";
import { appPath, appsPath } from "@/lib/site";

export const metadata: Metadata = {
  title: "Apps & Games",
  description: "Apps and games I build and publish under my own name.",
  alternates: { canonical: appsPath },
};

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <SiteHeader />
      <main id="main-content" className="site-container flex-1 pb-20 pt-10 sm:pt-14">
        <p className="eyebrow">My own products</p>
        <h1 className="mt-4 text-[clamp(2.75rem,6vw,5.25rem)] font-bold leading-[0.95] tracking-[-0.055em]">
          Apps &amp; Games
        </h1>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink/75">
          Besides client and team work, I build and publish products of my own. Each one has its own
          page with support and privacy information.
        </p>

        <ul className="mt-12 divide-y divide-ink/10">
          {ownApps.map((app) => (
            <li key={app.slug}>
              <Link
                href={appPath(app.slug)}
                className="focus-ring group grid gap-3 py-8 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-10"
              >
                <div>
                  <p className="text-sm font-medium text-ink/60">
                    {app.kind} · {app.platform} · {app.status}
                  </p>
                  <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] group-hover:text-electric">
                    {app.name}
                  </h2>
                  <p className="mt-3 max-w-2xl leading-relaxed text-ink/75">{app.summary}</p>
                </div>
                <ArrowUpRight
                  className="h-6 w-6 text-ink/40 group-hover:text-electric"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </div>
  );
}
