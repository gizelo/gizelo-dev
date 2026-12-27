import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { ownApps } from "@/constants";
import { appPath, appsPath, site } from "@/lib/site";

const app = ownApps[0];
const path = appPath(app.slug);
const mail = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export const metadata: Metadata = {
  title: `${app.name}: ${app.kind}`,
  description: app.summary,
  alternates: { canonical: path },
};

export default function Page() {
  return (
    <LegalPage
      title={app.name}
      subtitle={`${app.kind} · ${app.platform} · ${app.status}`}
      back={{ href: appsPath, label: "Apps & Games" }}
    >
      <p className="text-xl text-ink/80">{app.summary}</p>
      <p>
        <Link href={`${path}/privacy`}>Privacy policy</Link> ·{" "}
        <Link href="/impressum">Impressum</Link>
      </p>

      <h2 id="support">Support</h2>
      <p>
        Need help with {app.name}? Email <a href={mail("Tidy Bay support")}>{site.email}</a>. Please
        include your device model, iOS version and the app version, and describe what happened.
        Screenshots help a lot. I usually reply within a few days.
      </p>

      <h3>I deleted the game and my progress is gone. Can you restore it?</h3>
      <p>
        Unfortunately not. {app.name} has no accounts: your progress is saved only on your device
        and is removed when you delete the app. I never receive it, so I cannot bring it back.
        Updating the app keeps your progress.
      </p>

      <h3>How do I restore my purchases?</h3>
      <p>
        Open the shop in the game and tap <em>Restore purchases</em>. This brings back the removal
        of ads. Coins, boards and boosters cannot be restored. Refunds are handled by Apple at{" "}
        <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>.
      </p>

      <h3>How do I change my ad and privacy choices?</h3>
      <p>
        Open the game, tap <em>Settings → Privacy</em>, and change your consent choices there.
      </p>

      <h3>How do I request deletion of my data?</h3>
      <p>
        Your game progress lives only on your device; delete the app to remove it. For analytics
        data, copy your analytics ID under <em>Settings → Privacy</em> and email it to{" "}
        <a href={mail("Tidy Bay data deletion")}>{site.email}</a>. I will delete it within one
        month. Details are in the <Link href={`${path}/privacy#deletion`}>privacy policy</Link>.
      </p>

      <h3>The game is slow or crashes on my device.</h3>
      <p>
        Close other apps and restart the game. If it keeps happening, email me your device model and
        iOS version so I can look into it.
      </p>
    </LegalPage>
  );
}
