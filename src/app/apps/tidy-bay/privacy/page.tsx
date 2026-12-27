import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

const path = "/apps/tidy-bay/privacy";

export const metadata: Metadata = {
  title: "Tidy Bay privacy policy",
  description: "What data the Tidy Bay mobile game processes, why, and what rights you have.",
  alternates: { canonical: path },
};

export default function Page() {
  return (
    <LegalPage
      title="Privacy Policy"
      subtitle="Tidy Bay mobile game · Effective date: 27 December 2026"
      back={{ href: "/apps/tidy-bay", label: "Tidy Bay" }}
    >
      <p>
        This policy explains what personal data is processed when you play Tidy Bay (the “App”),
        why, and what rights you have. I keep it short and plain. I do not ask you to create an
        account, and I do not sell your personal data for money.
      </p>

      <h2 id="controller">1. Who is responsible</h2>
      <p>
        The controller within the meaning of the EU General Data Protection Regulation (GDPR) is:
      </p>
      <div className="legal-card">
        <address>
          Robert Gizelo
          <br />
          Kolpingstraße 5<br />
          69493 Hirschberg an der Bergstraße
          <br />
          Germany
          <br />
          Email: <a href="mailto:robertgizelo25@gmail.com">robertgizelo25@gmail.com</a>
        </address>
      </div>
      <p>I have not appointed a data protection officer because I am not legally required to.</p>

      <h2 id="summary">2. Summary</h2>
      <div className="legal-table">
        <table>
          <caption>What is processed, by whom and why</caption>
          <thead>
            <tr>
              <th scope="col">What</th>
              <th scope="col">Who</th>
              <th scope="col">Why</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Game progress and settings</td>
              <td>Stored only on your device</td>
              <td>To let you continue where you left off</td>
            </tr>
            <tr>
              <td>
                Gameplay and progression events, device information, a random analytics ID, the
                vendor identifier of your device (IDFV)
              </td>
              <td>GameAnalytics (my processor)</td>
              <td>To understand how the game is played and improve it</td>
            </tr>
            <tr>
              <td>
                Advertising identifiers (where permitted), IP address, device information, ad
                interactions
              </td>
              <td>Google (AdMob)</td>
              <td>To show ads that keep the game free, measure them and prevent fraud</td>
            </tr>
            <tr>
              <td>In-app purchases</td>
              <td>Apple (payment); purchase records on your device</td>
              <td>To sell, deliver and restore what you buy</td>
            </tr>
            <tr>
              <td>Your email and its content, if you contact me</td>
              <td>Me</td>
              <td>To answer your request</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="local">3. Data stored on your device</h2>
      <p>
        Your game progress, settings, consent choices, analytics ID and purchase records (product
        and transaction IDs) are saved locally on your device. I do not receive this file. It is
        deleted when you delete the App; a copy may remain in your own device backup (for example
        iCloud) if you use one. Because there are no accounts, I cannot restore progress after the
        App has been deleted.
      </p>

      <h2 id="analytics">4. Game analytics (GameAnalytics)</h2>
      <p>
        To understand which levels are too hard, where players stop playing and whether the game
        runs well, the App sends gameplay and progression events (for example: level started, level
        completed or failed, time spent, coins earned and spent, boosters used, ads watched, shop
        opened, product bought) to GameAnalytics. Together with these events, the following is sent:
      </p>
      <ul>
        <li>
          a random identifier generated for the App on your device (your analytics ID, not your name
          or email);
        </li>
        <li>
          on iOS, the identifier for vendor (IDFV), which Apple assigns to your device for all apps
          of the same developer. It is not the advertising identifier (IDFA) and cannot be used to
          follow you across apps of other developers;
        </li>
        <li>
          device and system information: device manufacturer and model, operating system version,
          App version, type of internet connection, your tracking permission status, whether the
          device appears to be jailbroken and whether the App was installed through TestFlight;
        </li>
        <li>session number, session length and the time of each event;</li>
        <li>
          your IP address, which is needed to transmit the data. GameAnalytics uses it to derive
          your approximate location (country or metropolitan area), stores it only in shortened form
          for a short time and does not use it to identify you.
        </li>
      </ul>
      <p>
        GameAnalytics Limited (United Kingdom) and its parent company GameAnalytics ApS (Denmark)
        process this data on my behalf under a data processing agreement (Art. 28 GDPR). They do not
        use it for advertising; they may create statistics from it that do not identify any player.
        Privacy policy: <a href="https://gameanalytics.com/privacy/">gameanalytics.com/privacy</a>.
      </p>
      <p>
        <strong>Legal basis:</strong> where the law requires consent for accessing or storing
        information on your device (for example in the EU/EEA under Art. 6(1)(a) GDPR and § 25(1) of
        the German TDDDG, and in the UK), I only use analytics after you have consented. The App
        asks for this in its own dialog (“Help the bay”), separately from the consent for ads; until
        you tap “Allow”, the analytics software is not started and sends nothing. Elsewhere, I rely
        on my legitimate interest in improving and operating the game (Art. 6(1)(f) GDPR). You can
        withdraw consent or object at any time by switching off “Gameplay stats” in the App under{" "}
        <em>Settings → Privacy</em>.
      </p>

      <h2 id="ads">5. Advertising (Google AdMob)</h2>
      <p>
        The App is free and is financed by in-app purchases and by ads served through Google AdMob,
        a service of Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Ireland) for
        users in the EEA and Switzerland, and of Google LLC (1600 Amphitheatre Parkway, Mountain
        View, CA 94043, USA) elsewhere.
      </p>
      <p>
        To serve and measure ads and to prevent fraud, the Google Mobile Ads SDK may process: your
        IP address, device and system information, App information, ad interactions (views, clicks),
        approximate location derived from the IP address, and advertising identifiers where
        permitted. On iOS, the App does <strong>not</strong> request App Tracking Transparency
        permission, so Google does not receive your device’s advertising identifier (IDFA); it may
        use other identifiers that Apple allows.
      </p>
      <h3>Your consent choices</h3>
      <p>
        When the App starts, it asks Google’s User Messaging Platform (UMP), a Google-certified
        consent management platform, whether consent is required where you are. Google receives your
        IP address and device information for this. Where consent is required (such as the EU/EEA,
        the UK and Switzerland), no ads are loaded until Google’s consent dialog has asked for your
        choices:
      </p>
      <ul>
        <li>If you consent, Google may use your data to show personalised ads.</li>
        <li>
          If you do not consent to personalisation, you see non-personalised ads, which are based on
          context (for example the App itself and your approximate location) rather than on a
          profile of you.
        </li>
        <li>
          If you refuse access to your device for ad purposes altogether, Google may show limited
          ads that do not use cookies or identifiers.
        </li>
      </ul>
      <p>
        Where such a choice is required, you can change or withdraw it at any time in the App under{" "}
        <em>Settings → Privacy → Ad choices</em>. Withdrawal does not affect processing carried out
        before it.
      </p>
      <p>
        If you buy a product that removes ads, the App no longer loads ads between levels. Videos
        that you choose to watch for a reward remain available and still use Google AdMob.
      </p>
      <p>
        <strong>Legal basis:</strong> consent (Art. 6(1)(a) GDPR, § 25(1) TDDDG) for personalised
        ads and for accessing or storing information on your device where required; otherwise my
        legitimate interest in financing the free game through ads and in preventing ad fraud (Art.
        6(1)(f) GDPR).
      </p>
      <p>
        For personalised advertising, Google acts as an independent controller. Learn more in{" "}
        <a href="https://policies.google.com/privacy">Google’s Privacy Policy</a> and in{" "}
        <a href="https://policies.google.com/technologies/partner-sites">
          How Google uses information from sites or apps that use its services
        </a>
        .
      </p>

      <h2 id="purchases">6. In-app purchases</h2>
      <p>
        The App offers optional in-app purchases. They are sold through Apple’s App Store, and Apple
        processes the payment as an independent controller under{" "}
        <a href="https://www.apple.com/legal/privacy/">its own privacy policy</a>. I do not receive
        your name, Apple Account or payment details.
      </p>
      <p>
        Apple tells the App on your device which product was bought, together with a transaction ID,
        and whether a purchase was refunded. The App stores the product and transaction IDs on your
        device to deliver the purchase once and to restore it. If gameplay stats are on, the App
        also tells GameAnalytics which product was bought, without the price and without the
        transaction ID. Apple provides me with sales and financial reports that do not name you.
      </p>
      <p>
        <strong>Legal basis:</strong> performance of the contract with you (Art. 6(1)(b) GDPR) for
        delivering and restoring purchases, and legal obligations (Art. 6(1)(c) GDPR) for accounting
        records. For the statistics, section 4 applies.
      </p>

      <h2 id="contact-data">7. When you contact me</h2>
      <p>
        If you email me, I process your email address and the content of your message to answer you
        (Art. 6(1)(b) or (f) GDPR). I delete this correspondence once your request is resolved,
        unless statutory retention obligations apply.
      </p>

      <h2 id="retention">8. How long data is kept</h2>
      <ul>
        <li>Data on your device: until you delete the App.</li>
        <li>
          Analytics data at GameAnalytics: up to 12 months, then deleted or turned into statistics
          that do not identify you. Shortened IP addresses: no longer than 30 days.
        </li>
        <li>
          Purchase data at Apple: according to Apple’s privacy policy. Sales reports: as long as tax
          and commercial law requires.
        </li>
        <li>
          Advertising data at Google: according to Google’s retention practices, see{" "}
          <a href="https://policies.google.com/technologies/retention">
            policies.google.com/technologies/retention
          </a>
          .
        </li>
        <li>Support emails: until your request is resolved, plus any period required by law.</li>
      </ul>

      <h2 id="transfers">9. International transfers</h2>
      <p>
        GameAnalytics stores analytics data in the United States. This transfer is based on the EU
        Standard Contractual Clauses (Art. 46 GDPR). Google may process data in the United States
        and other countries outside the EU/EEA. Its transfers are based on the European Commission’s
        adequacy decision for the EU-U.S. Data Privacy Framework, under which Google LLC is
        certified, and/or on the EU Standard Contractual Clauses (Art. 45 and 46 GDPR).
      </p>

      <h2 id="rights">10. Your rights</h2>
      <p>Under the GDPR you have the right to:</p>
      <ul>
        <li>
          <strong>access</strong> the personal data I hold about you (Art. 15);
        </li>
        <li>
          have inaccurate data <strong>corrected</strong> (Art. 16);
        </li>
        <li>
          have your data <strong>deleted</strong> (Art. 17);
        </li>
        <li>
          <strong>restrict</strong> processing (Art. 18);
        </li>
        <li>
          <strong>data portability</strong> (Art. 20);
        </li>
        <li>
          <strong>object</strong> at any time to processing based on legitimate interest, for
          reasons arising from your particular situation (Art. 21);
        </li>
        <li>
          <strong>withdraw consent</strong> at any time with effect for the future (Art. 7(3)), in
          the App under <em>Settings → Privacy</em>;
        </li>
        <li>
          <strong>lodge a complaint</strong> with a data protection supervisory authority (Art. 77),
          in particular in the EU member state of your habitual residence or place of work, or with
          the data protection authority of the German federal state in which I am established.
        </li>
      </ul>
      <h3 id="deletion">Requesting access or deletion of analytics data</h3>
      <p>
        Because I do not know who you are, I need your App’s analytics ID to find your data. It is
        shown in the App under <em>Settings → Privacy</em> once gameplay stats have been on; tap it
        to copy. Email it to <a href="mailto:robertgizelo25@gmail.com">robertgizelo25@gmail.com</a>{" "}
        with your request, and I will handle it within one month. To stop future collection, switch
        off “Gameplay stats” under <em>Settings → Privacy</em> or delete the App. For data Google
        holds as an independent controller, you can also contact Google directly.
      </p>

      <h2 id="us">11. Notice for U.S. residents (California and other U.S. states)</h2>
      <p>
        The App collects, and in the past 12 months has collected, the following categories of
        personal information: identifiers (random analytics ID, IDFV, IP address, and advertising
        identifiers where permitted), commercial information (products bought in the App), internet
        or other electronic network activity (gameplay events, device information and ad
        interactions), and approximate geolocation derived from the IP address. All of these
        categories are disclosed to GameAnalytics as my service provider, except advertising
        identifiers; Google receives identifiers, ad interactions, device information and
        approximate geolocation. The sources and purposes are described above.
      </p>
      <p>
        I do not sell personal information for money. Allowing Google to use data for personalised
        (cross-context behavioural) advertising may be considered “selling” or “sharing” under some
        U.S. state privacy laws. Where your state gives you this right, you can opt out at any time
        in the App under <em>Settings → Privacy → Ad choices</em>. I do not use sensitive personal
        information and I do not knowingly sell or share personal information of consumers under 16.
      </p>
      <p>
        Depending on your state, you have the right to know, access, correct and delete your
        personal information, to opt out of its sale or sharing and of targeted advertising, and not
        to be discriminated against for exercising these rights. To make a request, email{" "}
        <a href="mailto:robertgizelo25@gmail.com">robertgizelo25@gmail.com</a> as described in
        section 10. You may use an authorised agent. If I deny your request, you may appeal by
        replying to my answer.
      </p>

      <h2 id="children">12. Children</h2>
      <p>
        Tidy Bay is a general-audience game and is not directed at children under 13. I do not
        knowingly collect personal data from children under 13 (or under the age of digital consent
        in your country, such as 16 in Germany). If you believe a child has provided personal data
        through the App, please contact me and I will delete it.
      </p>

      <h2 id="security">13. Security</h2>
      <p>
        Data sent by the App to GameAnalytics, Google and Apple is transmitted over encrypted
        connections (HTTPS). I do not operate my own servers that store your data.
      </p>

      <h2 id="changes">14. Changes to this policy</h2>
      <p>
        I may update this policy when the App or the law changes. The current version is always
        available on this page, with its effective date at the top. If a change requires your
        consent, I will ask for it in the App.
      </p>

      <h2 id="contact">15. Contact</h2>
      <p>
        For any privacy question or request, email{" "}
        <a href="mailto:robertgizelo25@gmail.com">robertgizelo25@gmail.com</a> or write to the
        address in section 1.
      </p>
    </LegalPage>
  );
}
