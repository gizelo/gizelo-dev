import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import PostalAddress from "@/components/PostalAddress";
import { ownApps } from "@/constants";
import { appPath, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What data gizelo.dev processes when you visit it or send a message.",
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return (
    <LegalPage title="Privacy" subtitle="This website · Effective date: 20 December 2026">
      <p>
        This page covers the website gizelo.dev. My apps and games have their own privacy policies:{" "}
        {ownApps.map(({ slug, name }) => (
          <Link key={slug} href={`${appPath(slug)}/privacy`}>
            {name}
          </Link>
        ))}
        .
      </p>

      <h2>Who is responsible</h2>
      <p>
        The controller within the meaning of the EU General Data Protection Regulation (GDPR) is:
      </p>
      <div className="legal-card">
        <PostalAddress />
        <p>
          Email: <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>

      <h2>Hosting</h2>
      <p>
        The site is hosted by Vercel Inc. (USA). When you open a page, Vercel processes your IP
        address, the requested URL, the time, and browser and device information in server logs to
        deliver the page and keep the service secure. Legal basis: my legitimate interest in running
        a reliable website (Art. 6(1)(f) GDPR). Vercel may process this data in the United States
        under the EU-U.S. Data Privacy Framework and the EU Standard Contractual Clauses.
      </p>

      <h2>Visitor statistics</h2>
      <p>
        I use Vercel Web Analytics to see which pages are visited. It sets no cookies and does not
        follow you across websites. Visits are counted with a hash of the incoming request that is
        discarded after a day, so I only see aggregated numbers such as page views, referrers,
        countries and device types. Legal basis: my legitimate interest in understanding how the
        site is used (Art. 6(1)(f) GDPR).
      </p>

      <h2>Contact form and email</h2>
      <p>
        When you send the contact form, your name, email address and message are passed to Web3Forms
        (web3forms.com), which forwards them to my inbox. If you email me directly, I receive your
        address and message. I use this only to reply and delete the correspondence when it is no
        longer needed, unless the law requires me to keep it. Legal basis: steps prior to a contract
        or my legitimate interest in answering you (Art. 6(1)(b) or (f) GDPR).
      </p>

      <h2>Cookies, fonts and external links</h2>
      <p>
        This site sets no cookies. Fonts are served from this site, not from a third-party font
        service. Links to GitHub, LinkedIn, Telegram and product websites lead to other providers,
        whose own privacy policies apply once you follow them.
      </p>

      <h2>Your rights</h2>
      <p>
        Under the GDPR you can ask for access to your data, its correction or deletion, restriction
        of processing and data portability, and you can object to processing based on legitimate
        interest. You can also lodge a complaint with a data protection supervisory authority. To
        use these rights, email <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
