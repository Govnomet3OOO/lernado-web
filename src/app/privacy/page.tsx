import type { Metadata } from "next";
import Link from "next/link";

import { LegalDocument, type LegalSection } from "../../components/LegalDocument";
import { products } from "../../lib/products";
import { site } from "../../lib/site";

const product = products.lernado;

export const metadata: Metadata = {
  title: {
    absolute: `Privacy Policy — ${product.name}`,
  },
  description: `Privacy Policy for the ${product.name} mobile app (${product.packageName}).`,
};

const lastUpdatedLabel = "Last updated December 11, 2026";

export default function LernadoPrivacyPage() {
  const sections: LegalSection[] = [
    {
      id: "who-we-are",
      title: "Who we are",
      content: (
        <p>
          The {product.name} app is made and operated by {site.operator}. Website:{" "}
          <a href={site.url}>{site.host}</a>. Contact:{" "}
          <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
          Android package name: <strong>{product.packageName}</strong>.
        </p>
      ),
    },
    {
      id: "scope",
      title: "Scope",
      content: (
        <>
          <p>This policy covers the {product.name} app ({product.tagline}),
          our website account-deletion form, and related support communications.
          Our website uses Cloudflare Web Analytics to measure visits and page performance without analytics cookies.</p>
        </>
      ),
    },
    {
      id: "information-we-collect",
      title: "Information we collect",
      content: (
        <>
          <p>Depending on how you use the app, we may collect:</p>
          <ul>
            <li>
              <strong>Account data:</strong> your email address, account
              identifiers, and authentication tokens. You can sign in with an
              email code or magic link, or with Google.
            </li>
            <li>
              <strong>Profile data:</strong> the display name you choose, or the
              name your sign-in provider gives us, and your profile picture if
              your Google account has one.
            </li>
            <li>
              <strong>Subscription data:</strong> when you use purchase or restore
              features, your account identifier, purchase and transaction identifiers,
              subscription status, and expiry dates are processed by Google Play
              and RevenueCat to verify access. We do not receive your card number
              or billing address.
            </li>
            <li>
              <strong>Learning data:</strong> progress, XP, streaks, daily
              goals, dictionaries, and words you add. For signed-in accounts,
              this data is stored in our cloud backend and cached on your device
              so it can sync across devices.
            </li>
            <li>
              <strong>User content for AI:</strong> words, translations,
              sentences, dialog replies and conversation history, and relevant card
              definitions and examples. Depending on the selected model, our server
              sends the text needed for your request to OpenAI or Xiaomi MiMo.
            </li>
            <li>
              <strong>Voice input:</strong> if you use the microphone, the app
              records up to 30 seconds of audio and sends it through our server
              to AssemblyAI for English transcription. You can edit the resulting
              text before submitting it as your answer.
            </li>
            <li>
              <strong>Free AI allowance:</strong> we use your account ID, time zone,
              exercise identifiers and timestamps to count exercises across your
              devices and determine when the daily allowance resets.
            </li>
            <li>
              <strong>Dictionary lookups:</strong> the word you look up is sent
              to third-party dictionary services. Your account is not attached
              to those requests. Because these requests come from your device,
              the dictionary service also receives network information such as your IP address.
            </li>
            <li>
              <strong>Technical data:</strong> app version, build number,
              operating system version, Android API level, limited manufacturer
              information for Huawei/Honor devices, and filtered error stack traces used to
              investigate crashes and app freezes. Our Sentry configuration
              removes account identifiers, learner text, authentication tokens,
              and request bodies from error reports. We do not enable session
              replay, screenshots, or advertising tracking.
            </li>
            <li><strong>Reports and support:</strong> your email, account identifier,
              comments, selected reasons, and relevant card, translation, language,
              app-version and screen details when you report a card or contact us.</li>
            <li><strong>Security and deletion requests:</strong> we process IP addresses,
              hashes of IP addresses and email addresses, request counters and timestamps
              to limit abuse. The deletion form also processes your email, confirmation
              code and selected reasons. Hashing does not make these records anonymous.</li>
          </ul>
        </>
      ),
    },
    {
      id: "analytics",
      title: "App activity and AI analytics",
      content: (
        <>
          <p>In app builds with product analytics enabled, we use PostHog to see
          which features learners use. For example, it records the time you
          start or finish a training session, select or download a dictionary,
          start or complete a purchase, or submit feedback. The event can include
          the training mode, type of dictionary, selected plan or feedback category.
          For the features listed above, signed-in activity is linked to an account ID. We omit email addresses,
          display names, feedback messages and personal dictionary contents from
          these events.</p>
          <p>You can choose whether to share app openings and progress through the
          demo workout with PostHog. This is off until you agree on this device.
          You can use the demo if you decline and change your choice in the app.</p>
          <p>Each visit gets a fresh random ID. We record when the app opens and
          whether this is the first opening counted on this installation since
          you agreed. For an unfinished demo, a separate random ID groups the
          steps you reach, such as viewing the word, submitting a sentence or
          dialogue reply, and completing the workout. We can also tell if the app
          opens again while that attempt is active. These records contain no
          exercise text, account ID, email address or permanent device ID.</p>
          <p>The app stops using the attempt ID for new activity when you complete
          the demo, withdraw consent, or go seven days without reaching a new
          step. Withdrawing consent stops future collection for this report and
          clears unsent events on this device. Events already received by PostHog
          remain subject to the <a href="#retention">retention rules below</a>.</p>
          <p>When a text AI feature calls the model, our server also sends PostHog
          the feature and model used, response time, token counts when available,
          and technical status or error category. Signed-in requests use the
          account ID. Demo requests use a random request ID. For learners,
          these records contain no exercise text, dialogue or model reply.
          Only successful calls from the developer’s designated test account
          may include the instructions, messages and reply, so the developer
          can review the model’s answers.</p>
          <p>Our PostHog project discards client IP addresses from new events.
          Some early pilot events contained an IP address before we enabled this
          setting on November 6, 2026. Session replay and screenshots are disabled in PostHog.</p>
          <p>To monitor releases and subscriptions, our PostHog warehouse also
          imports build and submission records from Expo and customer identifiers,
          subscription events and access entitlements from RevenueCat. Imported
          customer records may include a country inferred by RevenueCat from the
          connection IP. These imports are separate from the app’s analytics events.</p>
        </>
      ),
    },
    {
      id: "future-data",
      title: "Features we may add",
      content: (
        <>
          <p>
            The app is still growing. We may add the features below. When we do,
            we will update this policy and the &quot;Last updated&quot; date
            before new collection or sharing begins, with additional notice or consent where required.
          </p>
          <ul>
            <li>
              <strong>Your own profile picture:</strong> an image you upload,
              stored on our backend instead of coming from a sign-in provider.
            </li>
            <li>
              <strong>Social features:</strong> leaderboards, friends, and
              profiles that other learners can see.
            </li>
            <li>
              <strong>More sign-in options</strong> besides email and Google.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "how-we-use-it",
      title: "How we use information",
      content: (
        <ul>
          <li>create and authenticate your account;</li>
          <li>
            provide training, dictionaries, translations, sentence checking, and
            mini-dialogs;
          </li>
          <li>verify subscriptions and provide the access available to your account;</li>
          <li>operate, maintain, and improve the app, enforce usage limits, and prevent abuse;</li>
          <li>
            send you service messages needed to run your account, such as
            sign-in codes;
          </li>
          <li>respond to support and account-deletion requests.</li>
        </ul>
      ),
    },
    {
      id: "legal-bases",
      title: "Legal bases",
      content: (
        <p>Where data-protection law requires a legal basis, we process account,
        learning and subscription data as necessary to provide the service you request.
        We rely on legitimate interests for proportionate security, abuse prevention,
        troubleshooting and support, subject to your rights. We also process data
        where necessary to meet legal obligations. Where consent is required for an
        optional activity, we must obtain it before that activity begins.</p>
      ),
    },
    {
      id: "security",
      title: "Data security",
      content: (
        <p>App and website requests to our services use HTTPS. Authentication and
        access controls restrict access to account records, and server credentials
        are kept out of the app. Diagnostic reports are filtered to remove learner
        content and authentication information. Local learning data remains on your
        device, so protect access to it. No transmission or storage method is
        guaranteed completely secure.</p>
      ),
    },
    {
      id: "emails",
      title: "Emails we send",
      content: (
        <p>
          We email you only to run your account: sign-in codes and magic links,
          purchase and account notices, security messages, and replies to
          support you start. We do not send newsletters or promotional mail
          about this app or any other app. Email providers send service
          messages on our behalf and are not authorized to market to you.
        </p>
      ),
    },
    {
      id: "what-we-dont-do",
      title: "What we do not do",
      content: (
        <ul>
          <li>We do not sell your personal information.</li>
          <li>
            We do not send promotional or marketing email, and we do not show
            advertising in the app. The app does not contain advertising SDKs or
            advertising identifiers.
          </li>
          <li>
            We do not use your learner content to train our own AI models.
          </li>
          <li>
            We do not collect precise location, your contacts, or your device
            photo library.
          </li>
        </ul>
      ),
    },
    {
      id: "payments",
      title: "Payments",
      content: (
        <>
          <p>Google Play handles Android subscription payments.
          RevenueCat helps verify your access and restore purchases using your
          account identifier and purchase information. These checks can also occur
          when you open the app or request an AI exercise. Subscription records held by
          Google Play and RevenueCat are not automatically erased when you delete
          your Lernado account. Deletion does not cancel store renewals.</p>
        </>
      ),
    },
    {
      id: "processors",
      title: "Service providers",
      content: (
        <>
          <p>We use service providers to operate the {product.name} app:</p>
          <ul>
            <li>
              <strong>Supabase</strong> — account, authentication, and backend
              records, including profiles, personal dictionaries, learning
              progress, settings, and synchronization records tied to your account.
            </li>
            <li>
              <strong>Google</strong> — Google Sign-In and Google Play purchases,
              subscription management and payment processing.
            </li>
            <li><strong>OpenAI</strong> or <strong>Xiaomi MiMo</strong> receives
              prompts, learner text and relevant learning context for translations,
              sentence checking and mini-dialogs, depending on the selected model.
            </li>
            <li><strong>AssemblyAI</strong> receives recorded audio to transcribe
              spoken answers when you use voice input.
            </li>
            <li><strong>RevenueCat</strong> — account and purchase identifiers,
              subscription verification and purchase restoration when those features are used.
            </li>
            <li>
              <strong>PostHog</strong> operates our US-hosted analytics project.
              The <a href="#analytics">analytics section</a> explains which app,
              AI and billing records it receives.
            </li>
            <li>
              <strong>Dictionary services</strong> — Wiktionary (Wikimedia),
              Datamuse, and dictionaryapi.dev receive the word you look up.
            </li>
            <li>
              <strong>Sentry</strong> — filtered crash and app-freeze reports
              to help us find and fix errors. Our Sentry organization stores
              these reports in the United States.
            </li>
            <li>
              <strong>Resend</strong> — sign-in and account-deletion emails,
              deletion notifications and card-report emails to the developer,
              including the contact details and report content described above.
            </li>
          </ul>
          <p>
            Those providers process data on our behalf, or under their own terms
            and privacy policies for the part of the service they run. Independent
            dictionary services handle direct requests under their own policies.
            We do not provide personal data to these services for advertising.
          </p>
        </>
      ),
    },
    {
      id: "social",
      title: "Other learners",
      content: (
        <p>
          Today nothing you do in the app is visible to other users. If we add
          social features such as leaderboards or friends, we will say what
          becomes visible — typically your display name, profile picture, and
          progress — and update this policy before that ships.
        </p>
      ),
    },
    {
      id: "local-storage",
      title: "Data on your device",
      content: (
        <p>
          The app keeps a local database of learning content, progress, and
          settings. Signed-in learning data also syncs to our cloud backend.
          Uninstalling the app does not delete your cloud account or its synced
          progress. Demo data and changes that have not synced may be lost if
          you clear the app data or uninstall.
        </p>
      ),
    },
    {
      id: "sharing",
      title: "Sharing",
      content: (
        <p>
          We do not sell your personal information. We share data with the
          service providers above to operate the app, and with authorities if the law requires it. Social sharing is not
          currently enabled.
        </p>
      ),
    },
    {
      id: "retention",
      title: "Retention",
      content: (
        <>
          <p>We keep your account and synced learning data until account deletion.
          Local copies remain until cleared on the device. Our retention policy
          requires operator-managed database backups to be removed within 30 days
          of the original snapshot and deletion-request correspondence within
          90 days of each message. Backup cleanup is manual. A review on November 4,
          2026 identified older backup copies whose cleanup has not yet been completed;
          the 30-day limit is therefore not currently met for all copies.</p>
          <p>We request that OpenAI not store responses as retrievable application
          history. This does not disable its separate abuse-monitoring logs, which
          may retain content for up to 30 days by default, or longer where legally
          required. See <a href="https://developers.openai.com/api/docs/guides/your-data">OpenAI data controls</a>.
          Provider logs and filtered diagnostics are subject to the relevant service
          settings and policies; we do not promise a verified maximum for every provider.</p>
          <p>Analytics records are used to investigate feature usage, model
          performance and billing. Their retention depends on the project settings
          and deletion requests. Imported billing data is also subject to the
          source provider’s retention rules. We have not set a single maximum
          period for all analytics and warehouse data.</p>
          <p>Security counters and deletion-verification records may outlast a request
          or account. Code expiry does not itself erase those records. Card reports
          and support emails may remain while investigating issues and handling follow-up;
          we have not established a fixed maximum retention period for these records.
          Purchase records can remain with Google Play and RevenueCat for subscription
          administration, restoration and applicable legal obligations.</p>
        </>
      ),
    },
    {
      id: "deletion",
      title: "Account deletion",
      content: (
        <>
          <p>You can delete your account in the app or on our
          {" "}<Link href={product.deleteAccountHref}>account deletion page</Link>.
          This removes your authentication account and associated live account,
          learning and personal-dictionary records. In-app deletion also attempts
          to clear local learning data on that device. If local cleanup fails, or
          you delete through the website, clear app data or uninstall to remove
          remaining local copies, including those on offline devices.</p>
          <p>The website verifies your email with a one-time code and currently
          requires a deletion reason. Survey answers are stored without your email
          or account identifier in the survey database, but the developer receives
          a notification containing both identifiers and your selected reasons.
          Card reports can remain with their database account link removed; emailed
          copies can still contain your email and report content. Backup, correspondence,
          security and billing retention exceptions are described above.</p>
          <p>For removal of account-linked analytics, use the account deletion
          page or contact <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
          {" "}from your account email. The developer uses the account identifier
          to locate the PostHog profile, related events and AI records, and reviews
          imported billing records with their source. This requires a separate
          operator step. Removing analytics records takes time after a request.
          Store or billing records may still be needed for subscription management
          or legal obligations.</p>
          <p>Deleting your account does not cancel a Google Play subscription.
          Manage cancellation in Google Play. You may register again with the same
          email and use purchase restoration where available. For deletion assistance,
          email <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.</p>
        </>
      ),
    },
    {
      id: "children",
      title: "Children",
      content: (
        <p>
          The app is not directed at children under 13. We do not knowingly
          collect personal information from children under 13. If you believe a
          child has created an account, contact us and we will delete it.
        </p>
      ),
    },
    {
      id: "international",
      title: "International processing",
      content: (
        <>
          <p>The developer is based in Illinois, United States. Our backend project
          is hosted in the European Union; other providers may process data in the
          United States and other countries. Protections may differ by country.
          Contact us for information about the safeguards applicable to a particular
          transfer. Using the app does not waive your statutory privacy rights.</p>
        </>
      ),
    },
    {
      id: "your-rights",
      title: "Your rights",
      content: (
        <p>
          Depending on where you live, you may have rights to access, correct,
          or delete personal data, receive a portable copy, restrict processing,
          or object to processing based on legitimate interests. Where processing
          relies on consent, you may withdraw it without affecting earlier lawful
          processing. You may also complain to your local data-protection authority. Contact
          us at{" "}
          <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>. You
          can also delete your account in the app or on the{" "}
          <Link href={product.deleteAccountHref}>account deletion page</Link>{" "}
          as described above.
        </p>
      ),
    },
    {
      id: "changes",
      title: "Changes",
      content: (
        <p>
          We may update this policy. We will post the new version on this page
          and update the &quot;Last updated&quot; date.
        </p>
      ),
    },
    {
      id: "contact",
      title: "Contact",
      content: (
        <p>
          Privacy questions:{" "}
          <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>. See
          also the <Link href={product.termsHref}>Terms of Use</Link>.
        </p>
      ),
    },
  ];

  return (
    <LegalDocument
      title="Privacy Policy"
      lastUpdated={lastUpdatedLabel}
      intro={
        <p>
          This policy explains how {product.name} handles your information.
          Related terms are in the{" "}
          <Link href={product.termsHref}>Terms of Use</Link>.
        </p>
      }
      sections={sections}
    />
  );
}
