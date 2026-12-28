/**
 * Toàn bộ chữ và ảnh của trang case "HeyJapan". Sửa nội dung ở đây.
 * Chữ muốn nhấn: đặt giữa hai dấu sao, vd "held at **~190K/month**".
 */
import type { CaseStudy, Shot } from "./types";

const shot = (name: string, alt: string, width: number, height: number): Shot => ({ src: `/images/work/heyjapan/${name}.webp`, width, height, alt });
/** Ảnh chụp màn hình app, bề ngang 320, cao tuỳ màn. */
const screen = (name: string, alt: string, height = 706) => shot(name, alt, 320, height);

export const heyjapan: CaseStudy = {
  heading: { lines: ["How I redesigned HeyJapan", "**+13.4%** revenue and **+7.32%** D1 retention"] },
  color: "var(--color-brand)",
  meta: { tag: "UX case study", items: ["June 2025 – September 2025"] },
  cover: shot("cover", "HeyJapan home and streak screens in front of a green Japanese landscape", 1432, 700),

  sections: [
    {
      id: "overview",
      title: "Overview",
      intro: [
        "HeyJapan helps busy working adults aged 22–35 learn Japanese for better career opportunities, from basics like the alphabet and vocabulary to conversational fluency.",
        "The product had launched and was growing. Having seen where the experience was falling short, we decided to improve it with intention, focusing on engagement, retention, and long-term scalability.",
      ],
      blocks: [],
    },
    {
      id: "the-numbers",
      nav: "The problem",
      title: "The numbers looked great... until they didn't",
      intro: "By mid 2025, MAU and new users were climbing steadily. Digging into the data revealed the real problem: users weren't sticking around.",
      blocks: [
        {
          kind: "trends",
          items: [
            {
              title: "Growing in numbers, shrinking in daily habit",
              text: "MAU grew and new users held at **~190K/month**, while DAU/MAU declined over six months.",
              trends: [
                { name: "MAU", change: "17.9%", up: true, line: [[0, 75], [20, 40], [40, 51], [60, 19], [80, 69], [100, 5]] },
                { name: "DAU/MAU", change: "17.7%", up: false, line: [[0, 41], [20, 45], [40, 44], [60, 49], [80, 43], [100, 52]] },
              ],
            },
            {
              title: "Fewer users paying, but those who stay spend more",
              text: "Total revenue fell over six months, yet ARPU kept rising.",
              trends: [
                { name: "High-LTV ARPU", change: "10.43%", up: true, image: shot("users-high", "Happy HeyJapan mascot", 128, 110) },
                { name: "Low-intent revenue", change: "23.7%", up: false, image: shot("users-low", "Grey mascot with crossed-out eyes", 128, 110) },
              ],
            },
            {
              title: "Users aren't finding value beyond the first session",
              text: "D1 retention declined 5.2% over six months.",
              trends: [{ name: "Retention D1", change: "5.2%", up: false, line: [[0, 4], [20, 0], [40, 56], [60, 70], [80, 37], [100, 58]] }],
            },
          ],
        },
        {
          kind: "statement",
          label: "On top of that, we concluded",
          text: "HeyJapan was in the Growth stage, but without **fixing retention and engagement**, it risked skipping Maturity entirely and heading straight toward Decline.",
        },
        {
          kind: "life-cycle",
          title: "HeyJapan's life cycle",
          alt: "Product life cycle curve through Introduction, Growth, Maturity and Decline. Maturity is hatched out, and an arrow jumps from Growth to Decline",
        },
      ],
    },
    {
      id: "objective",
      title: "Objective & approach",
      intro:
        "Turn strong acquisition into lasting impact by ensuring both retention and engagement increase simultaneously. To get there, I followed the Double Diamond process, moving from broad research toward a focused solution: exploring the data to understand the root causes behind declining retention, then narrowing down to the right direction before designing the solution.",
      blocks: [
        {
          kind: "double-diamond",
          steps: ["Discover", "Define", "Develop", "Deliver"],
          alt: "Double Diamond: research opens up in Discover and narrows in Define, then ideas open up in Develop and narrow in Deliver",
        },
      ],
    },
    {
      id: "my-role",
      title: "My role",
      blocks: [
        {
          kind: "steps",
          big: true,
          items: [
            {
              text: "Uncovering the problem",
              detail:
                "Combined primary and secondary research to pinpoint the root causes of declining retention, then shaped high-impact solution directions from those insights.",
              color: "var(--color-brand)",
            },
            {
              text: "Building the solution",
              detail: "Designed high-fidelity UI and built a comprehensive design system from scratch, ensuring the solution could scale as the product grows.",
              color: "var(--color-cyan)",
            },
          ],
        },
      ],
    },
    {
      id: "secondary-research",
      title: "Secondary research",
      blocks: [
        {
          kind: "part",
          title: "User feedback analysis",
          text: "I began with Feedback Analysis, quickly tapping into existing data from hundreds of App Store, Google Play, and support log reviews to uncover recurring patterns in user struggles, an evidence-based starting point for deeper research.",
        },
        { kind: "images", max: 800, shots: [shot("user-feedback", "Spreadsheet of user reviews in several languages, translated and tagged by topic", 794, 471)] },
        { kind: "leads-to" },
        {
          kind: "cells",
          columns: 3,
          label: "Key insight",
          items: [
            { text: "Visual design feels unpolished and outdated" },
            { text: "Can't tell what's tappable and what's not" },
            { text: "Too many colors with no clear hierarchy" },
            { text: "Lesson progress states are hard to distinguish" },
            { text: "No grammar explanation during exercises" },
            { text: "No way to review weak vocabulary or grammar" },
          ],
        },
      ],
    },
    {
      id: "primary-research",
      title: "Primary research",
      blocks: [
        {
          kind: "part",
          step: "Part 1",
          title: "Heuristic evaluation",
          text: "I then ran a Design Audit using UX heuristics to pinpoint exactly where these struggles showed up in HeyJapan's interface. Sorting findings into four groups, Good, Needs Improvement, Needs to be Fixed, and Idea, turned scattered complaints into a clear, prioritized list of issues.",
        },
        { kind: "images", max: 800, shots: [shot("audit", "Design audit of the old home screen with numbered notes grouped by severity", 1040, 776)] },
        {
          kind: "cells",
          columns: 3,
          label: "Audit notes, home screen",
          items: [
            { text: "Nothing signals which lesson the user is currently on." },
            { text: "“Settings” appears in two places, on this screen and under “Me” in the navbar." },
            { text: "Lesson backgrounds and cherry blossoms overpower the main content." },
            { text: "The roadmap UI works, but looks dated and uninspiring." },
            { text: "Lessons follow no clear order, and nothing explains where to start." },
            { text: "Too many lessons on an infinite scroll make a specific one hard to find." },
          ],
        },
        { kind: "leads-to" },
        {
          kind: "cells",
          columns: 2,
          label: "Key insight",
          items: [
            { title: "Cognitive overload", text: "Dense content makes the interface hard to scan." },
            { title: "Broken affordance", text: "Some elements look tappable but do nothing when touched." },
            { title: "Lack of visual priority", text: "Colors, layout and components share the same weight. Nothing guides the eye." },
            { title: "Fragmented visual language", text: "Inconsistent spacing, color and styles make the app feel undesigned." },
          ],
        },
        {
          kind: "part",
          step: "Part 2",
          title: "Deep interview",
          text: "Feedback revealed “What” but not “Why”, as users lacked the expertise to pinpoint real issues, and the heuristic audit carried its own expert bias. Interviews filled that gap, uncovering hidden motivations and turning surface-level findings into actionable insights.",
        },
        { kind: "images", max: 640, shots: [shot("interview-questions", "Interview script with the opening message and the first questions", 1035, 643)] },
        { kind: "leads-to" },
        {
          kind: "tally",
          label: "Key insight",
          total: 8,
          items: [
            { count: 7, text: "Cluttered, inconsistent UI makes it hard to find desired tasks" },
            { count: 6, text: "No right/wrong or grammar explanation for each practice sentence" },
            { count: 6, text: "Some navigation elements don't match users' mental model" },
            { count: 4, text: "Home lesson list too long, tiring to scroll to the needed lesson" },
            { count: 2, text: "No review button for each lesson" },
          ],
        },
      ],
    },
    {
      id: "problems-to-solutions",
      nav: "Problems to solutions",
      title: "From problems to solutions",
      intro:
        "From those insights, I distilled the key problems users faced. Instead of a full redesign, I made micro and meso-level improvements, refining UI components and restructuring information hierarchy to resolve these issues and improve the overall user experience.",
      blocks: [
        {
          kind: "shift",
          columns: ["As is", "Will be"],
          rows: [
            ["Cluttered, outdated visual design with a disorganized layout", "Streamlined, modern interface built on a refined information architecture"],
            ["Inconsistent design elements and a poorly organized file structure", "Unified design system with a well-structured, scalable workspace"],
            ["Confusing features and incomplete flows that fall short of user needs", "Clarified functionality and enriched flows tailored to real user needs"],
          ],
        },
      ],
    },
    {
      id: "usability-testing",
      title: "Usability testing",
      intro:
        "I started with mid-fi wireframes to validate the new information hierarchy and simplified flows with real users, confirming these structural changes worked before moving into high-fidelity UI.",
      blocks: [
        {
          kind: "gallery",
          shots: [
            screen("wireframe-1", "Wireframe of the lesson result screen", 709),
            screen("wireframe-2", "Wireframe of an exercise with four picture answers", 709),
            screen("wireframe-3", "Wireframe of the home screen with the lesson path", 709),
            screen("wireframe-4", "Wireframe of the study reminder settings", 709),
          ],
        },
      ],
    },
    {
      id: "shaping-the-concept",
      title: "Shaping the concept",
      intro:
        "After finalizing the last round of revisions from usability testing, I moved into shaping the visual direction. Reviewing HeyJapan's brand identity and target users, I identified that a playful, energetic, and approachable style best fit the product.",
      blocks: [
        {
          kind: "cards",
          columns: 3,
          items: [
            { image: shot("concept-visual", "Reference app screens with flat illustrations", 467, 384), title: "Visual direction", text: "Minimalism, semi-flat design." },
            { image: shot("concept-color", "Lime green and amber yellow color scales", 467, 384), title: "Color palette", text: "A brighter, vibrant palette for a more energetic look." },
            { image: shot("concept-type", "Nunito and Noto Sans JP type samples", 467, 384), title: "Typography", text: "Rounded fonts for a friendlier feel." },
            { image: shot("concept-icon", "Star icon in outline, filled and half-filled styles", 467, 384), title: "Icon", text: "Slightly rounded for a softer touch." },
            { image: shot("concept-voice", "Sliders placing the voice closer to casual, funny and enthusiastic", 467, 384), title: "Tone of voice", text: "Warm, friendly, and approachable." },
            { text: "...and many more elements across the design foundation." },
          ],
        },
      ],
    },
    {
      id: "key-improvements",
      title: "Key improvements",
      intro:
        "Here's a side-by-side look at how these solutions came together, refining the information architecture, unifying the design system, and clarifying key flows to resolve the issues users faced.",
      blocks: [
        {
          kind: "compare",
          step: "Screen 1",
          title: "Home screen",
          pairs: [
            {
              before: {
                shots: [screen("home-before", "Old home screen with a cherry blossom background and a winding lesson path")],
                notes: [
                  { text: "Lessons streamed continuously with no clear grouping, making progress feel endless and discouraging." },
                  { text: "Lesson states (completed, in-progress, locked, not started) weren't clearly distinguished from one another." },
                  { text: "The progress path was cluttered with excessive colors and decorative illustrations, pulling focus away from the lessons themselves." },
                  { text: "The navigation bar was overly prominent, with inconsistent icons that didn't clearly convey their meaning." },
                ],
              },
              after: {
                shots: [screen("home-after", "New home screen with lessons grouped into units on a white background", 1144)],
                notes: [
                  { text: "Lessons are now clearly grouped with their unit count displayed, creating small-win, achievable milestones that reinforce a sense of progress and motivation." },
                  { text: "Lesson states are now visually distinguished through a clear hierarchy, making progress instantly readable." },
                  { text: "Simplified the color palette and removed unnecessary decorative elements, creating a minimal design that keeps focus on the lessons." },
                  { text: "Redesigned the navigation bar with a neutral tone and consistent, meaningful icons for each module." },
                ],
              },
            },
          ],
        },
        {
          kind: "part",
          step: "New feature",
          title: "Jump immediately to a target lesson",
          text: "User research showed people struggled with excessive scrolling to reach a target lesson (e.g., jumping from lesson 30 back to lesson 5). I added a table-of-contents feature letting users jump directly to any lesson, cutting scroll time.",
        },
        {
          kind: "screens",
          items: [
            { shot: screen("jump-1-home", "Home screen with a list button in the top right corner"), name: "Home", action: "Tap icon", target: [86, 6, 97, 11] },
            { shot: screen("jump-2-list", "Side panel listing every lesson with its progress"), name: "Jump to lesson" },
          ],
        },
        {
          kind: "compare",
          step: "Screen 2",
          title: "Unit exercise screen",
          pairs: [
            {
              before: {
                shots: [screen("exercise-before", "Old exercise screen with answers near the top, far from the check button")],
                notes: [
                  { text: "The exit and settings buttons shared the same functional level but used inconsistent icon styles, breaking visual rhythm in the header." },
                  { text: "Answer options sat far from the “Check” button, forcing users to travel a long thumb distance on every question." },
                ],
              },
              after: {
                shots: [screen("exercise-after", "New exercise screen with answers right above the check button")],
                notes: [
                  { text: "Unified both icon buttons into the same rounded style, reinforcing they belong to the same interaction tier." },
                  { text: "Moved answer options closer to the bottom, shortening thumb travel and fitting natural one-handed grip, applied consistently across all exercise types." },
                ],
              },
            },
          ],
        },
        {
          kind: "compare",
          step: "Screen 3",
          title: "Unit result screen",
          pairs: [
            {
              before: {
                shots: [screen("result-before", "Old result screen with a split message and six small stats")],
                notes: [
                  { text: "The congratulatory message was split into two disconnected lines, one celebrating the user and one stating lesson progress, adding unnecessary reading effort." },
                  { text: "Correct-answer count lacked visual hierarchy, blending into the mascot illustration, while too many secondary stats scattered around it created cognitive overload." },
                  { text: "No option to review completed lessons, despite user research showing strong demand for this feature." },
                ],
              },
              after: {
                shots: [screen("result-after", "New result screen with one headline and three key metrics")],
                notes: [
                  { text: "Merged into a single, purely encouraging headline that celebrates the achievement without splitting attention." },
                  { text: "Streamlined the results into three key metrics (accuracy, listening, speaking), grouped together with clear visual weight for faster scanning." },
                  { text: "Added an “Answer detail” button, letting users review completed lessons and check answer explanations." },
                ],
              },
            },
          ],
        },
        { kind: "part", step: "New flow", title: "Viewing answer details" },
        {
          kind: "screens",
          items: [
            { shot: screen("answers-1-result", "Result screen with an answer detail button", 708), name: "Result", action: "Tap answer detail", target: [34.5, 71, 65.7, 75.2] },
            { shot: screen("answers-2-summary", "Every question of the lesson marked right or wrong", 708), name: "Lesson summary", action: "Tap a question", target: [51.2, 22.9, 97, 30.8] },
            { shot: screen("answers-3-detail", "One wrong answer with the correct option highlighted", 708), name: "Answer detail" },
          ],
        },
        {
          kind: "compare",
          step: "Screen 4",
          title: "Conversation",
          pairs: [
            {
              before: {
                shots: [screen("talk-before", "Old conversation screen with solid green topic blocks", 1188)],
                notes: [
                  { text: "Sections were densely packed and visually cluttered, with overly saturated colors on topic sections that failed to signal a clear primary zone within the screen." },
                  { text: "The conversation module shared a top tab bar with an unrelated feature (video shadowing), mixing two features with different content and purposes and leaving users unsure which one to engage with." },
                ],
              },
              after: {
                shots: [screen("talk-after", "New conversation screen split into topic creation, ready-made lessons and AI chat", 794)],
                notes: [
                  { text: "Reorganized into three distinct sections: free-topic AI conversation generation, pre-built topic-based conversations, and open-ended AI chat." },
                  { text: "Separated video learning and AI lessons into their own dedicated navigation tabs, each with a clear, single purpose." },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "beyond-the-highlights",
      title: "Beyond the highlights",
      intro: "A glimpse into the many other screens shaped by the same design decisions.",
      blocks: [
        {
          kind: "gallery",
          shots: [
            screen("more-1", "Premium plans", 709),
            screen("more-2", "Premium membership status and benefits", 709),
            screen("more-3", "Onboarding for the Japanese alphabet", 709),
            screen("more-4", "Loading screen while a lesson is being prepared", 709),
            screen("more-5", "Home screen with a lesson in progress", 709),
            screen("more-6", "Streak reward after finishing a daily challenge", 709),
            screen("more-7", "Platinum upgrade offer", 709),
            screen("more-8", "AI-generated lesson about asking for directions", 709),
          ],
        },
      ],
    },
    {
      id: "design-system",
      title: "Design system",
      intro:
        "To validate the visual direction quickly with stakeholders, I built the UI before formalizing any system, then worked backward once the style was locked in, structuring everything with Atomic Design principles for consistency.",
      blocks: [
        {
          kind: "cards",
          columns: 2,
          items: [
            {
              image: shot("system-tokens", "Typography variables in the design foundation file", 732, 415),
              title: "Design tokens",
              text: "Structured naming conventions for color, typography, and spacing, ensuring every value stays consistent across the system.",
            },
            {
              image: shot("system-components", "Button component page with every color and state", 732, 415),
              title: "25+ components",
              text: "A reusable component library covering every core UI element, ensuring consistency across every screen.",
            },
          ],
        },
      ],
    },
    {
      id: "outcomes",
      title: "Outcomes",
      intro:
        "By streamlining the learning experience, we drove a **27%** increase in conversion rate and pushed total revenue up **13.4%**, with ARPU rising **6.61%**. Retention also strengthened, D1 climbed to **25%** and D30 reached **10.62%** higher, while daily engagement (DAU/MAU) grew **7.51%**. Altogether, the redesign lifted LTV/CAC by **54.61%**, turning stronger acquisition into lasting, measurable impact.",
      blocks: [
        {
          kind: "images",
          max: 657,
          shots: [shot("outcome", "Results table after the redesign: total revenue up 13.40%, ARPU up 6.61%, LTV/CAC up 54.61%, D1 retention up 7.32%, D30 retention up 10.62%", 657, 723)],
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
            { title: "Change takes time", text: "Users resist even better experiences simply from breaking habit. Give it time before deciding to iterate." },
            { title: "Aesthetics can't outweigh usability", text: "A playful visual style only works if it never compromises clarity or core functionality." },
            { title: "Prioritize by impact, not scope", text: "With limited resources, focusing on validated pain points delivered more impact than attempting a full redesign." },
          ],
        },
      ],
    },
  ],
};
