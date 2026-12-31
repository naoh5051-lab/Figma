/**
 * Toàn bộ chữ và ảnh của trang case "Learn Through Video". Sửa nội dung ở đây.
 * Chữ muốn in đậm: đặt giữa hai dấu sao, vd "only **2.66%**".
 */
import type { CaseStudy, Shot } from "./types";

const folder = "/images/work/learn-through-video";
/** Ảnh chụp màn hình app, mọi màn hình cùng tỉ lệ 375×812. */
const screen = (name: string, alt: string, height = 812): Shot => ({ src: `${folder}/${name}.webp`, width: 375, height, alt });

const now = {
  home: screen("now-1-home", "Old video home screen with a large Shorts grid and no search bar"),
  subtitles: screen("now-2-subtitles", "Old lesson screen showing subtitles with a Start Learning button pinned at the bottom"),
  practice: screen("now-3-practice", "Old speaking practice screen with a 5 second countdown above the microphone"),
  recording: screen("now-4-recording", "Old recording screen while the countdown is running"),
  score: screen("now-5-score", "Old score for one sentence, with syllables coloured right or wrong"),
  lastLine: screen("now-6-last-line", "Old score for the last sentence, with a button to finish the video"),
  results: screen("now-7-results", "Old results screen shown at the end of the lesson"),
  premium: screen("now-8-premium", "Premium upsell screen opened from detailed answers"),
};

export const learnThroughVideo: CaseStudy = {
  heading: { lines: ["Optimizing the Learn Through Video Experience", "to Reduce Feature Drop-off"] },
  color: "var(--color-yellow)",
  meta: { tag: "UX case study", items: ["March 2026 – April 2026"] },
  cover: { src: `${folder}/cover.webp`, width: 1432, height: 700, alt: "HeyJapan video learning screens on a night sky with floating lanterns" },

  sections: [
    {
      id: "overview",
      title: "Overview",
      intro:
        "HeyJapan's Learn through video feature turns real movie dialogue into line-by-line shadowing practice, transforming passive watching into active speaking. After the MVP launch, we refined the experience to drive stronger retention and deeper engagement.",
      blocks: [],
    },
    {
      id: "my-role",
      title: "My role",
      intro:
        "I collaborated with the Product Manager and Data team to redesign the MVP of Hey app, including the Learn Through Video feature. After launch, we tracked UX metrics and user feedback, then iterated on the design to reduce friction and improve retention.",
      blocks: [
        {
          kind: "steps",
          big: true,
          items: [
            { text: "The problems", color: "var(--color-brand)" },
            { text: "The solutions", color: "var(--color-cyan)" },
            { text: "The results", color: "var(--color-yellow)" },
          ],
        },
      ],
    },
    {
      id: "task-flow",
      title: "Feature task flow",
      intro: "Before optimization, here is the current task flow users go through with the Learn Through Video feature.",
      blocks: [
        {
          kind: "steps",
          items: [
            { text: "Home", color: "var(--color-brand)" },
            { text: "Switch to Learn through video tab" },
            { text: "Select a video" },
            { text: "View subtitles" },
            { text: "Tap to start speaking practice" },
            { text: "Speaking practice results", color: "var(--color-yellow)" },
          ],
        },
      ],
    },
    {
      id: "target-user",
      title: "Define target user",
      intro:
        "First, I gathered user feedback specific to this feature, then cross-referenced it with HeyJapan's past interview data on learning needs and motivations to shape two personas for this feature.",
      blocks: [
        {
          kind: "images",
          max: 800,
          shots: [
            { src: `${folder}/user-feedback.webp`, width: 800, height: 825, alt: "Spreadsheet of user feedback in many languages" },
            { src: `${folder}/interview-questions.webp`, width: 800, height: 825, alt: "Spreadsheet of interview questions" },
          ],
        },
        {
          kind: "cells",
          columns: 3,
          label: "Key insight",
          source: "Based on 1,277 in-app survey responses from 1,184 users across 60+ countries (May 2025 – Apr 2026).",
          items: [
            { text: "Recording stops before learners finish the line" },
            { text: "Correct speech still gets marked wrong" },
            { text: "Paywall feels too strict, even for paying users" },
            { text: "Favorite anime are missing or locked behind Premium" },
            { text: "Too fast and too hard for beginners" },
            { text: "No way to replay or loop a single line" },
          ],
        },
        { kind: "leads-to" },
        {
          kind: "personas",
          items: [
            {
              image: { src: `${folder}/persona-minh.webp`, width: 878, height: 230, alt: "" },
              name: "Minh",
              type: "The Passive Viewer",
              tags: ["22 yo", "Anime fan"],
              text: "Discovered Hey Japan through the anime dubbing concept. Enjoys watching and reading subtitles for entertainment and light learning, but isn't confident about speaking out loud or being recorded yet.",
              facts: [
                { label: "Goal", text: "Find and enjoy videos from anime he's already a fan of." },
                {
                  label: "Pain point",
                  text: "Can't find his favorite anime in the video list, limited content variety means he often leaves without watching anything at all.",
                },
              ],
            },
            {
              image: { src: `${folder}/persona-an.webp`, width: 878, height: 230, alt: "" },
              name: "An",
              type: "The Try-Hard Practicer",
              tags: ["25 yo", "JLPT candidate"],
              text: "Learning Japanese seriously to prepare for the JLPT. Actively seeks out speaking practice tools because speaking is her weakest skill, and keeps retrying even when it's difficult.",
              facts: [
                { label: "Goal", text: "Get accurate, detailed feedback on her pronunciation to actually improve her spoken Japanese." },
                {
                  label: "Pain point",
                  text: "The recording window cuts her off before finishing a line, and detailed feedback is locked behind a premium paywall right when she's most motivated to see results.",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "data-analysis",
      title: "Current data analysis",
      intro: "Then, I checked the GA4 funnel to see exactly where users were dropping off at each step.",
      blocks: [
        {
          kind: "images",
          max: 800,
          shots: [
            { src: `${folder}/funnel.webp`, width: 1596, height: 1308, alt: "GA4 funnel before the redesign: 89,350 users enter, 2,378 reach the results screen" },
          ],
        },
        {
          kind: "cells",
          columns: 2,
          items: [
            {
              text: "The current completion rate for Learn Through Video (reaching the results screen - Step 5) is only **2.66%**. Out of **89,350** users who entered the feature, only **2,378** completed the full speaking practice journey and viewed their results.",
            },
            {
              text: "Steps 1, 3 and 4 are experiencing severe drop-off rates of around **60%**, causing a significant loss of users at each of these stages.",
            },
          ],
        },
      ],
    },
    {
      id: "current-ui",
      nav: "Current UI",
      title: "So, what does the current UI look like?",
      intro: "Let's walk through the current UI, step by step.",
      blocks: [
        {
          kind: "screens",
          items: [
            { shot: now.home, name: "Video list", action: "Pick a video", target: [51.3, 18.3, 95.7, 45.6] },
            { shot: now.subtitles, name: "Subtitles", action: "Start learning", target: [4.2, 91.1, 95.7, 95.9] },
            { shot: now.practice, name: "Practice", action: "Tap the mic", target: [41.5, 87.2, 58.5, 95] },
            { shot: now.recording, name: "Recording", action: "Tap again to stop", target: [41.5, 87.2, 58.5, 95] },
            { shot: now.score, name: "Line score", action: "Repeat for all 6 lines" },
            { shot: now.lastLine, name: "Last line", action: "Tap the check", target: [65.1, 88.2, 77.9, 94.2] },
            { shot: now.results, name: "Results", action: "View detailed answers", target: [29.7, 57.9, 70.4, 61.8] },
            { shot: now.premium, name: "Premium offer" },
          ],
        },
        { kind: "text", text: "Cross-referencing with the data above, we can see..." },
        {
          kind: "cells",
          columns: 2,
          items: [
            {
              text: "With such a low percentage of users reaching the results screen, and since this is also where the premium upsell trigger sits, the low completion rate directly limits upsell opportunities as well.",
            },
            {
              text: "Plus, by Step 5, the results screen, drop-off falls to **35.41%**, and users tap \"view detailed answers,\" landing on the premium upsell screen, showing they genuinely want to know how correctly they're pronouncing words.",
            },
          ],
        },
      ],
    },
    {
      id: "problems",
      nav: "Problem identification",
      title: "Assumptions & problem identification",
      intro:
        "Then, I moved into forming assumptions from a product perspective, cross-referencing user feedback with heuristic design principles to walk through where and why the current UI breaks down.",
      blocks: [
        {
          kind: "images",
          max: 800,
          shots: [{ src: `${folder}/assumptions.webp`, width: 1600, height: 1292, alt: "Working board that maps user feedback to usability heuristics on the old home screen" }],
        },
        { kind: "leads-to" },
        {
          kind: "problems",
          columns: ["Problem", "Consequences", "Ideate"],
          groups: [
            {
              step: "Step 1",
              rows: [
                {
                  problem:
                    "There's no search bar or quick way to find a specific anime. Users have to remember and manually scroll to find it instead of the system helping them locate it right away.",
                  consequence:
                    "Users looking for a specific anime have no way to find it directly. They must manually scroll and scan, increasing the chance they give up before locating content they'd actually want to watch.",
                  idea: { text: "Add a search bar, and include a feature that lets users upload their own videos to learn from." },
                },
                {
                  problem:
                    "The Shorts section takes up too much screen space relative to its informational value, pushing main content down without guiding users on where to start or what to watch.",
                  consequence:
                    "Users only see 4 Shorts videos at first. If none match their interests, they can easily bounce before realizing more options exist below, since scrolling is required to see them.",
                  idea: {
                    text: "Add personalized video recommendations based on topics selected during onboarding, and reduce the number of Shorts videos.",
                  },
                },
              ],
            },
            {
              step: "Step 2",
              rows: [
                {
                  problem:
                    "The linear learning flow forces all users through a single fixed path: “watch with subtitles → speaking practice” regardless of whether they are Passive Viewers or Try-Hard Practicers.",
                  quote: {
                    text: "Research on Foreign Language Speaking Anxiety (FLSA) shows that this anxiety stems from three main sources: general communication apprehension, fear of poor performance, and fear of negative evaluation which applies to Passive Viewers' psychology when required to record themselves.",
                  },
                  consequence:
                    "Passive Viewers who just want to watch subtitles are still forced to see the \"Start Learning\" button, adding pressure even when they're not ready and risking early exits. Once they tap into speaking practice, there's no way back to subtitle viewing.",
                  idea: { text: "Split into two free, independent flows: Subtitle Viewing & Speaking Practice." },
                },
              ],
            },
            {
              step: "Step\u00a03\u00a0+ Step\u00a04", // \u00a0 = dấu cách không ngắt, để xuống dòng thành "Step 3 +" / "Step 4"
              rows: [
                {
                  problem:
                    "The countdown was designed to sync users' speech with the video's timestamp, but doesn't account for beginners whose weaker pronunciation skills prevent them from finishing within that same timeframe.",
                  consequence: "Many users complain they can't finish a sentence within the given time and want more time to speak.",
                },
                {
                  problem:
                    "A visible countdown timer creates tangible time pressure. Psycholinguistically, this triggers the **‘fear of inadequate performance’**.",
                  consequence:
                    "For Passive Viewers especially, who are already hesitant and unconfident, seeing a countdown timer as soon as the recording screen opens can make them reluctant to hit the mic, since the pressure to speak correctly and on time hits before they even start.",
                  idea: {
                    text: "No more time limit per sentence or show a progress ring, but let users keep speaking even after it fills (some pressure, but no interruption).",
                    covers: 2,
                  },
                },
                {
                  problem:
                    "After recording, the result only shows right/wrong per syllable, while pronunciation feedback and correction only appear at the final results screen. But research shows speaking skills need correction alongside practice. By the final step, users no longer remember what they said and have no chance to retry.",
                  consequence:
                    "Try-Hard Practicers, the most motivated to improve, only get right/wrong feedback without knowing how to fix it, making practice feel pointless rather than educational. This directly undermines the core value this segment seeks, and may be why they don't come back.",
                  idea: {
                    text: "Move pronunciation feedback and error correction to this step, triggered after each sentence. This also creates an earlier Paywall touchpoint: basic feedback stays free, while advanced correction requires Premium.",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "solution-audit",
      title: "Solution audit",
      intro:
        "After forming initial ideas, I stepped back to audit competitor solutions first, to stay grounded in what's already working in the market before committing to a direction.",
      blocks: [
        {
          kind: "images",
          max: 1000,
          shots: [{ src: `${folder}/audit.webp`, width: 2080, height: 909, alt: "Audit slide of a competitor's shadowing flow, with its strengths and weaknesses" }],
        },
        { kind: "leads-to" },
        {
          kind: "tally",
          label: "Key insight",
          total: 4,
          items: [
            { count: 3, text: "Allow re-recording and instantly compare user voice with the original voice" },
            { count: 3, text: "Features easy repetition of specific sentences or passages until mastered" },
            { count: 2, text: "Split subtitle viewing and speaking practice into two separate tabs" },
            { count: 1, text: "Lets users learn from any video they add, not just a pre-built content library" },
          ],
        },
      ],
    },
    {
      id: "new-flow",
      title: "New flow proposal",
      intro:
        "By combining insights from the Solution Audit and the Ideate phase, I propose a new user flow for Hey Japan, designed to address the key gaps identified and better support the app's learning experience.",
      blocks: [
        {
          kind: "new-flow",
          alt: "New user flow. Pick a video from the list, or search, filter or upload one. Start learning. Viewers who only want to watch read the subtitles and finish. Everyone else switches to the speaking tab, practices, reads the feedback and repeats until happy with the result.",
        },
      ],
    },
    {
      id: "interface-design",
      title: "Interface design",
      intro:
        "With the new flow mapped out, I moved into designing the actual screens, translating each fix from the audit into a UI that lets users move freely between watching and practicing, without losing what made the original experience fun.",
      blocks: [
        {
          kind: "compare",
          step: "Step 1",
          title: "Home screen\u00a0– Less Scrolling, More Finding",
          pairs: [
            {
              before: { shots: [now.home], notes: [{ text: "No way to search for videos based on personal interest." }] },
              after: {
                shots: [screen("new-home-search", "New video home screen with search, a create button and a recommended video on top")],
                notes: [
                  {
                    list: [
                      "Added a video search function.",
                      "Even if search doesn't fully match user interest, added the ability to upload their own videos from YouTube or other platforms.",
                      "Added a personalized recommended video at the top, based on the topics users selected during onboarding.",
                    ],
                  },
                ],
              },
            },
            {
              before: {
                shots: [now.home],
                notes: [
                  {
                    text: "Oversized short-video content forces longer initial scanning, increasing early drop-off.",
                    quote: {
                      text: "Nielsen Norman Group research shows users typically take just 10–20 seconds on a page before deciding to stay or leave. With Shorts dominating the initial viewport, users need more scrolling to reach diverse content, stretching out that critical window and increasing early drop-off.",
                    },
                  },
                ],
              },
              after: {
                shots: [screen("new-home-full", "New video home screen scrolled in full: two Shorts, then Anime videos", 1459)],
                notes: [{ text: "Reduced the number of visible short videos to 2, so a single viewport shows more content variety from the very first scroll." }],
              },
            },
          ],
        },
        {
          kind: "compare",
          step: "Step 2 + 3",
          title: "Learning screen\u00a0– From One Path to Two Freedoms",
          pairs: [
            {
              before: {
                shots: [now.subtitles, now.practice],
                notes: [
                  {
                    text: "For Passive Viewers, the persistent 'Start Learning' button creates unnecessary pressure and takes up screen space. For Try-Hard Practicers, switching back to subtitles mid-practice wipes out their progress and per-sentence scores.",
                  },
                  {
                    text: "Missing sentence-repeat feature.",
                    quote: {
                      text: "Language learning research confirms repeated listening reinforces memory and improves pronunciation. The old version of Hey lacked this, users had to manually rewind the video just to hear a sentence again.",
                      link: {
                        label: "California Learning Resource Network",
                        href: "https://www.clrn.org/does-listening-to-a-language-help-you-learn-it/",
                      },
                    },
                  },
                ],
              },
              after: {
                shots: [
                  screen("new-subtitles", "New learning screen on the Subtitles tab"),
                  screen("new-practice", "New learning screen on the Speaking tab, with a repeat button and no countdown"),
                ],
                notes: [
                  {
                    text: "Removed the linear flow (subtitles → speaking practice). Split into two independent tabs, letting users freely switch between modes without losing progress.",
                  },
                  { text: "Added a sentence repeat/loop feature." },
                ],
              },
            },
          ],
        },
        {
          kind: "compare",
          step: "Step 4",
          title: "Recording screen\u00a0– Removing the Pressure to Keep Up",
          pairs: [
            {
              before: {
                shots: [now.recording],
                notes: [
                  {
                    text: "A recording window matching the original video's speed only works for fluent speakers. For beginners, it creates pressure to keep up with the clock instead of focusing on pronunciation.",
                  },
                ],
              },
              after: {
                shots: [screen("new-recording", "New recording screen without a countdown")],
                notes: [{ text: "Removed the countdown timer, letting users speak freely at their own pace." }],
              },
            },
          ],
        },
        {
          kind: "compare",
          step: "Step 6 + 7",
          title: "Feedback screen\u00a0– Correction Right When It Matters",
          pairs: [
            {
              before: {
                shots: [now.lastLine, now.results],
                notes: [
                  {
                    text: "Pronunciation feedback only shows right/wrong per word, with detailed correction delayed until the lesson ends. Research shows feedback given during practice is more effective than delayed feedback.",
                  },
                ],
              },
              after: {
                shots: [
                  screen("new-feedback-1", "New score shown right after one sentence, with a link to pronunciation details"),
                  screen("new-feedback-2", "New pronunciation details sheet listing each sound to fix"),
                ],
                notes: [
                  {
                    text: "Moved feedback and correction to appear right after each sentence, instead of at the end, fitting naturally with the two-tab model that removed the final results screen.",
                  },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "outcomes",
      title: "Outcomes",
      intro:
        "Reduced top of funnel drop-off from **64.85% to 31.53%**, resulting in a **15% increase in feature adoption** by helping more users successfully start the Learn Through Video journey.",
      blocks: [
        {
          kind: "images",
          max: 700,
          shots: [{ src: `${folder}/outcome.webp`, width: 804, height: 741, alt: "GA4 funnel after the redesign: first-step drop-off is 31.53%" }],
        },
      ],
    },
    {
      id: "key-takeaways",
      title: "Key takeaways",
      intro: "Reflecting on the decisions, trade-offs, and lessons from this process.",
      blocks: [
        {
          kind: "cells",
          columns: 3,
          items: [
            {
              title: "Split, Don't Blend",
              text: "Separating two different user needs into their own flows showed the best solution isn't always a compromise, sometimes it's splitting things clearly so each group gets fully served.",
            },
            {
              title: "Timing Is Part of the Feedback",
              text: "Delaying feedback until the end missed the exact moment users needed it most. When feedback arrives matters just as much as what it says.",
            },
            {
              title: "Persona Is the Audit Compass",
              text: "A clear target user profile gives product audits real direction. Without one, evaluating an experience easily turns vague and unfocused.",
            },
          ],
        },
      ],
    },
  ],
};
