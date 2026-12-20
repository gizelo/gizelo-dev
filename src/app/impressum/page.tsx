import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import PostalAddress from "@/components/PostalAddress";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Legal notice for gizelo.dev and the apps and games published by Robert Gizelo.",
  alternates: { canonical: "/impressum" },
};

export default function Page() {
  return (
    <LegalPage
      title="Impressum"
      subtitle="Legal notice for this website and for my apps and games, including Tidy Bay."
    >
      <h2 lang="de">Angaben gemäß § 5 DDG</h2>
      <p>Information pursuant to Section 5 of the German Digital Services Act (DDG)</p>
      <div className="legal-card">
        <PostalAddress />
      </div>

      <h2 lang="de">Kontakt</h2>
      <p>
        E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>

      <h2 lang="de">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>Responsible for content under Section 18(2) of the German Interstate Media Treaty</p>
      <div className="legal-card">
        <PostalAddress />
      </div>

      <h2 lang="de">Verbraucherstreitbeilegung</h2>
      <p lang="de">
        Ich bin nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen.
      </p>
      <p>
        I am neither willing nor obliged to participate in dispute resolution proceedings before a
        consumer arbitration board.
      </p>
    </LegalPage>
  );
}
