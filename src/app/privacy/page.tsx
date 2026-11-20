import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { CONTACT_EMAIL, Wrap } from "@/components/site/chrome";
import { BREAK, PageHero, SectionHead } from "@/components/site/ui";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "How Edbard collects, processes, stores and protects your account details, study materials, voice sessions and learning progress across the platform and AI agents.",
  path: "/privacy",
});

const UPDATED = "November 21, 2026";

const HIGHLIGHTS = [
  {
    t: "No ads, no data brokers",
    p: "We never sell your personal information or your uploaded study material, and we do not run third-party advertising trackers.",
  },
  {
    t: "Your material stays yours",
    p: "Files, links, photos and courses you create belong to your account. Uploaded files are used only for your learning, never to train AI models. Temporary uploads and unadopted searches expire within 24 hours.",
  },
  {
    t: "Live voice is not stored as audio",
    p: "Live doubt sessions stream your microphone to the AI tutor in real time. We keep only session timing and a diagnostic text timeline, not raw audio.",
  },
  {
    t: "Delete anytime",
    p: "Delete individual in-progress courses or permanently delete your entire Edbard account and courses directly from your profile.",
  },
];

const AGENT_FLOW = [
  {
    name: "Platform Server",
    role: "Accounts, courses, progress & security",
    detail:
      "Manages your account, learner profile, course state, learning streaks, credits, billing records, push notification tokens and HMAC-signed links for lesson audio and images.",
  },
  {
    name: "Crawler Agent",
    role: "Reads your materials & links",
    detail:
      "Checks that a request is educational, fetches web pages or public (“Anyone with the link”) Google Drive, Docs, Slides or Sheets links you provide, renders document pages and transcribes text, tables, formulas and figures into structured Markdown.",
  },
  {
    name: "Planner Agent",
    role: "Designs the course structure",
    detail:
      "Combines your topic, transcribed material, learner profile (role, level, goal, depth, language) and regional context to plan the syllabus, lesson sequence and past-question mapping.",
  },
  {
    name: "Tutor Agent",
    role: "Scripts, board visuals, voice & notes",
    detail:
      "Writes lesson scripts, interactive whiteboard scenes, quick checks, “Explain it another way” branches and lesson notes; synthesizes voice narration; and generates or fetches open-licensed educational visuals and maps.",
  },
  {
    name: "Live Doubt Agent",
    role: "Real-time voice & board help",
    detail:
      "Connects over an authenticated WebSocket using a short-lived, single-use token, shares your current lesson and board context, streams microphone audio to the live AI model and draws answers back onto your whiteboard.",
  },
  {
    name: "Video Agent",
    role: "Standalone short video lessons",
    detail:
      "When standalone educational videos are requested, plans a storyboard from the prompt and renders video and thumbnail files into private cloud storage.",
  },
];

const SECTIONS = [
  { id: "collect", title: "1. Information you give us" },
  { id: "automatic", title: "2. Information collected automatically and on your device" },
  { id: "agents", title: "3. How the platform and AI agents process your data" },
  { id: "providers", title: "4. Third-party services and subprocessors" },
  { id: "permissions", title: "5. Device permissions (web, iPhone, iPad and Android)" },
  { id: "retention", title: "6. Retention and deletion" },
  { id: "sharing", title: "7. How we share information" },
  { id: "students", title: "8. Younger learners and institutions" },
  { id: "rights", title: "9. Your choices and privacy rights" },
  { id: "changes", title: "10. Changes and how to reach us" },
];

function SummaryGrid() {
  return (
    <section className="pt-12 sm:pt-16">
      <Wrap>
        <p className="text-[14px] text-faint">Last updated: {UPDATED}</p>
        <ul className="mt-6 grid gap-px overflow-hidden rounded-[22px] border border-line bg-line md:grid-cols-2">
          {HIGHLIGHTS.map((h) => (
            <li key={h.t} className="bg-white p-7 sm:p-9">
              <h2 className="text-[20px] font-semibold tracking-[-0.02em]">{h.t}</h2>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-soft">{h.p}</p>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

function PolicyBody() {
  return (
    <section className={`${BREAK} pb-24 sm:pb-32`}>
      <Wrap className="grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-16">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <SectionHead title="Contents" />
          <nav aria-label="Privacy policy sections" className="mt-6 border-t border-line">
            <ul className="divide-y divide-line">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="block py-3 text-[15px] text-soft transition-colors hover:text-accent">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="flex max-w-[760px] flex-col gap-14 text-[16px] leading-[1.7] text-soft">
          <p>
            This Privacy Policy explains how Edbard (“Edbard”, “we”, “us”) collects, uses, processes and protects information when you
            visit our website, use the Edbard app on web, iPhone, iPad or Android, or create and study courses powered by our backend
            platform and AI agents.
          </p>

          <article id="collect" className="scroll-mt-24 border-t border-line pt-8">
            <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">1. Information you give us</h2>
            <ul className="mt-4 flex list-disc flex-col gap-3 pl-5">
              <li>
                <strong className="font-semibold text-ink">Account and sign-in details:</strong> When you create an account with email and
                password or Google Sign-In, we store your Firebase user ID, email address, verification status, display name, sign-in
                provider and (if provided by Google) profile picture URL.
              </li>
              <li>
                <strong className="font-semibold text-ink">Onboarding profile and learning preferences:</strong> Your answers to the
                onboarding questionnaire—such as whether you are a school student, college student, professional or self-learner, your
                grade, board, degree, field of study, favorite and hardest subjects, study goal, depth and language—along with your
                saved narrator voice, caption and playback speed preferences. A snapshot of your learner profile is stored with each
                course you create so the tutor keeps teaching for that context.
              </li>
              <li>
                <strong className="font-semibold text-ink">Topics, files, photos and links:</strong> Topics you type or dictate, files you
                upload (PDF, Word, PowerPoint, plain text, Markdown or images including photos of printed notes and past papers, up to
                25 MB per file), web links and shared Google Drive, Docs, Slides or Sheets links (“Anyone with the link”) you submit for
                a course.
              </li>
              <li>
                <strong className="font-semibold text-ink">Voice input and live doubt sessions:</strong> Speech dictated when entering a
                topic and real-time microphone audio streamed during a Live Doubt session while watching a lesson.
              </li>
              <li>
                <strong className="font-semibold text-ink">Billing and support messages:</strong> Your active subscription plan, checkout
                and credit pack history, redeemed coupon codes and any emails or support inquiries you send to{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent hover:underline">
                  {CONTACT_EMAIL}
                </a>
                . Payment card details are collected and processed directly by our payment provider, not stored on Edbard’s servers.
              </li>
            </ul>
          </article>

          <article id="automatic" className="scroll-mt-24 border-t border-line pt-8">
            <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">
              2. Information collected automatically and on your device
            </h2>
            <ul className="mt-4 flex list-disc flex-col gap-3 pl-5">
              <li>
                <strong className="font-semibold text-ink">Learning progress and activity:</strong> Which courses you enroll in, lesson
                playback position, current board scene, completion state, 30-minute learning activity buckets and your device’s IANA
                timezone (sent in the request header) to calculate study streaks, as well as credit usage per course or lesson.
              </li>
              <li>
                <strong className="font-semibold text-ink">Approximate country and region:</strong> Derived at our network edge from your
                request IP address (via App Engine or Cloudflare location headers) so examples and curriculum conventions fit where you
                study. Your raw IP address is not sent to any third-party geolocation API, and we store only the country code, country
                name, region and whether it came from IP or manual entry. You can set or clear your location manually in your profile.
              </li>
              <li>
                <strong className="font-semibold text-ink">Push notification tokens:</strong> On iPhone, iPad and Android, if you keep
                course-ready alerts turned on, the app registers a Firebase Cloud Messaging (FCM) token and device platform
                (<code className="rounded bg-panel px-1.5 py-0.5 font-mono text-[14px]">ios</code> or{" "}
                <code className="rounded bg-panel px-1.5 py-0.5 font-mono text-[14px]">android</code>) so we can notify you when your
                first lesson or full course finishes building.
              </li>
              <li>
                <strong className="font-semibold text-ink">On-device storage and cache:</strong> Local app settings (appearance theme,
                alert preference and max playback speed), offline downloaded lessons (board data, audio clips and lesson images) and
                temporary WebView or file-picker caches. You can inspect and clear cached files or remove downloads inside Profile →
                Storage.
              </li>
              <li>
                <strong className="font-semibold text-ink">Website and cookies:</strong> This marketing website does not use third-party
                advertising trackers or behavioral ad cookies. The web app uses essential browser storage strictly to maintain your
                sign-in session and preferences.
              </li>
            </ul>
          </article>

          <article id="agents" className="scroll-mt-24 border-t border-line pt-8">
            <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">
              3. How the platform and AI agents process your data
            </h2>
            <p className="mt-4">
              Edbard builds and teaches courses using a coordinated set of specialized services. Only the context needed for each stage
              is passed to the relevant agent:
            </p>
            <ul className="mt-6 grid gap-4">
              {AGENT_FLOW.map((a) => (
                <li key={a.name} className="rounded-[18px] border border-line bg-white p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[18px] font-semibold text-ink">{a.name}</h3>
                    <span className="text-[14px] text-faint">{a.role}</span>
                  </div>
                  <p className="mt-2 text-[15px] leading-[1.6] text-soft">{a.detail}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6">
              For Live Doubt sessions, the server issues a short-lived, single-use token (stored as a SHA-256 hash) with session time
              limits and your current lesson context. Raw microphone audio is streamed in real time to the live model and is not saved as
              an audio recording on Edbard’s servers; a text diagnostic timeline (session events, tool calls and spoken captions) is
              recorded for reliability, quota enforcement and troubleshooting.
            </p>
            <p className="mt-6">
              <strong className="font-semibold text-ink">Uploaded files are for your learning only.</strong> Files, photos, links and
              notes you submit are processed solely to build and teach your own course. Edbard does not use them to train, fine-tune or
              improve AI models.
            </p>
          </article>

          <article id="providers" className="scroll-mt-24 border-t border-line pt-8">
            <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">4. Third-party services and subprocessors</h2>
            <p className="mt-4">
              To run authentication, AI teaching, voice narration, media visuals, email verification and payments, Edbard relies on
              trusted infrastructure providers:
            </p>
            <ul className="mt-4 flex list-disc flex-col gap-3 pl-5">
              <li>
                <strong className="font-semibold text-ink">Google Firebase:</strong> Firebase Authentication (email/password and Google
                Sign-In) and Firebase Cloud Messaging (mobile push notifications).
              </li>
              <li>
                <strong className="font-semibold text-ink">Google AI / Vertex AI &amp; Gemini models:</strong> Document transcription,
                curriculum planning, lesson scripting, whiteboard generation, lesson notes, custom diagram/image generation, Google
                Search grounding (where enabled), Gemini TTS and Gemini Live native-audio doubt sessions.
              </li>
              <li>
                <strong className="font-semibold text-ink">Google Cloud Platform:</strong> Cloud Text-to-Speech (Chirp 3 HD narration),
                application hosting, cloud rendering jobs and private media storage.
              </li>
              <li>
                <strong className="font-semibold text-ink">Open educational media &amp; map sources:</strong> Wikimedia Commons,
                Openverse, Pexels (when configured) and OpenStreetMap tiles to display licensed illustrations and maps on the
                whiteboard. Your personal identity is never sent to these image or map sources.
              </li>
              <li>
                <strong className="font-semibold text-ink">Email &amp; payment providers:</strong> Transactional SMTP email delivery for
                verification codes, and Stripe (when live billing is enabled) for subscription and credit-pack checkout.
              </li>
            </ul>
          </article>

          <article id="permissions" className="scroll-mt-24 border-t border-line pt-8">
            <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">
              5. Device permissions (web, iPhone, iPad and Android)
            </h2>
            <p className="mt-4">
              Edbard requests device permissions only when you use a feature that needs them, and you can revoke them anytime in your
              device or browser settings:
            </p>
            <ul className="mt-4 flex list-disc flex-col gap-3 pl-5">
              <li>
                <strong className="font-semibold text-ink">Camera and Photo Library:</strong> Used only when you choose to scan printed
                notes or question papers or pick existing photos to add to a course.
              </li>
              <li>
                <strong className="font-semibold text-ink">Microphone and Speech Recognition:</strong> Used only when you dictate a
                course topic or start a Live Doubt session with the AI tutor.
              </li>
              <li>
                <strong className="font-semibold text-ink">Notifications:</strong> Requested on iOS and Android only while course-ready
                alerts are enabled in Profile settings.
              </li>
            </ul>
          </article>

          <article id="retention" className="scroll-mt-24 border-t border-line pt-8">
            <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">6. Retention and deletion</h2>
            <ul className="mt-4 flex list-disc flex-col gap-3 pl-5">
              <li>
                <strong className="font-semibold text-ink">Temporary uploads and material searches:</strong> Uploaded files that are
                never attached to a course and unadopted material discovery searches are automatically deleted after 24 hours.
              </li>
              <li>
                <strong className="font-semibold text-ink">Courses you delete or remove:</strong> Canceling or deleting a course removes
                the course, its uploaded source files on our server and the associated crawler group, planner plan and lesson boards
                (while keeping aggregate credit usage records). Hiding a completed course removes it from your library view.
              </li>
              <li>
                <strong className="font-semibold text-ink">Deleting your account:</strong> You can delete your account anytime from{" "}
                <strong className="font-semibold text-ink">Profile → Delete account</strong>. This permanently deletes your student
                record, learner profile, preferences, progress, streaks, push tokens, doubt sessions, your courses and their agent
                artifacts, local downloads and your Firebase Authentication user.
              </li>
              <li>
                <strong className="font-semibold text-ink">Legal and operational records:</strong> Billing events, credit ledger
                records and security/diagnostic logs may be retained as required for accounting, fraud prevention or legal compliance.
              </li>
            </ul>
          </article>

          <article id="sharing" className="scroll-mt-24 border-t border-line pt-8">
            <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">7. How we share information</h2>
            <p className="mt-4">
              We do not sell, rent or trade your personal information. We share data only: (a) with the service providers listed in
              Section 4 solely to deliver and operate Edbard; (b) with your school or institution if your account is provisioned or
              managed as part of an institutional deployment; or (c) when required by applicable law, valid legal process or to protect
              the safety and integrity of our users and platform.
            </p>
            <p className="mt-4">
              Personal courses you build from your own material stay private to your account. Public catalog courses are created and
              listed separately by Edbard administrators.
            </p>
          </article>

          <article id="students" className="scroll-mt-24 border-t border-line pt-8">
            <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">8. Younger learners and institutions</h2>
            <p className="mt-4">
              Edbard is built for school, college and independent learners. If you are under the age at which you can legally consent
              to online data processing in your country or state, you may use Edbard only with the involvement and consent of a parent,
              legal guardian or authorized school. If you believe a younger learner has created an account without required consent,
              please contact us at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent hover:underline">
                {CONTACT_EMAIL}
              </a>{" "}
              so we can remove the account.
            </p>
          </article>

          <article id="rights" className="scroll-mt-24 border-t border-line pt-8">
            <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">9. Your choices and privacy rights</h2>
            <p className="mt-4">
              Depending on where you live, you may have the right to access, correct, export or delete your personal information, or to
              object to or restrict certain processing. Inside Edbard you can update your name, location, learner profile and
              preferences, turn off push alerts, clear device cache and offline downloads and delete your account at any time. For any
              additional privacy request, write to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent hover:underline">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </article>

          <article id="changes" className="scroll-mt-24 border-t border-line pt-8">
            <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">10. Changes and how to reach us</h2>
            <p className="mt-4">
              As Edbard grows or as laws and technologies change, we may update this Privacy Policy. When we do, we will update the
              “Last updated” date at the top of this page and, for material changes, provide notice in the app or by email.
            </p>
            <p className="mt-4">
              Questions or privacy requests? Reach us at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent hover:underline">
                {CONTACT_EMAIL}
              </a>{" "}
              or visit our{" "}
              <Link href="/contact" className="text-accent hover:underline">
                Contact page
              </Link>
              .
            </p>
          </article>
        </div>
      </Wrap>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <main>
      <PageHero
        actions={false}
        title="Privacy Policy"
        body="How Edbard handles your account, uploaded study material, live voice sessions and learning progress across the platform and our AI agents."
      />
      <SummaryGrid />
      <PolicyBody />
    </main>
  );
}
