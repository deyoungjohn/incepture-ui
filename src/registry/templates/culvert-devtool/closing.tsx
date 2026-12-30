"use client";

import { useState, type ReactNode } from "react";
import { BadgeCheck, ChevronDown, Mail, MessageCircle, Rss, Video } from "lucide-react";
import { ActionLink, Band, Brand, PauseButton, PixelHills } from "./shared";
import { Avatar } from "./team";

const FAQ: [question: string, answer: string][] = [
  ["Can coding agents use Culvert?", "Yes. Culvert ships with an MCP server and a command line, so an agent can open a link, publish a Snapshot, set a password or read failed requests on its own."],
  ["Can I use Culvert without paying?", "Yes. Local addresses with HTTPS and traffic inspection are free for as long as you like, with no account. A free account adds one public link at a time."],
  ["How does billing work for a team?", "You pay a fixed amount for each seat. Requests, transfer and hours are never metered, so the invoice is the same in a quiet month and a busy one."],
  ["What does Culvert store, and is our traffic private?", "The inspector runs on your machine, so request and response bodies stay there. Our servers keep only what they need to route traffic: addresses, times and sizes."],
  ["What's the difference between a public link and a Snapshot?", "A public link serves whatever is running on your machine. A Snapshot is a static copy that answers on the same link when your machine is offline."],
  ["Can I use my own domain?", "Yes. Connect a domain once and use any address on it, so the links you hand out never change."],
  ["Do our domains and links stay with the team when someone leaves?", "Yes. They belong to the team, not the person who made them. Only that person's sign-in stops working."],
  ["Can everyone on the team use it, not just people in a terminal?", "Yes. The desktop app does everything the command line does, including reading and replaying requests."],
  ["Do you support single sign-on?", "Yes. Teams can sign in with SAML or OIDC and add or remove people automatically with SCIM."],
  ["What roles do teams get?", "Three. Owners manage billing, seats and roles. Admins invite people and manage links. Members create and share their own links."],
  ["How many people can I invite?", "As many as you have seats for, and you can add seats at any time."],
  ["How do I add or remove seats?", "Open Seats in the dashboard. New seats are ready at once, and removed seats end with the current billing period."],
  ["Can we get one invoice for the whole team?", "Yes. A team is one subscription with one invoice that covers every seat."],
  ["Can I switch plans?", "Yes, whenever you like. Upgrades start right away and downgrades start at your next renewal."],
];

export function Questions() {
  return (
    <Band
      id="faq"
      className="grid gap-8 px-5 py-12 @3xl:px-12 @3xl:py-20 @5xl:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] @5xl:gap-12"
    >
      <h2 className="text-[min(52px,calc(16px+3.5cqw))] leading-none font-semibold tracking-[-0.05em]">
        Questions
        <br className="hidden @5xl:block" /> people ask
      </h2>
      <div className="border-t border-[var(--cv-line)]">
        {FAQ.map(([question, answer]) => (
          <details key={question} className="cv-faq border-b border-[var(--cv-line)]">
            <summary className="flex min-h-[59px] cursor-pointer items-center justify-between gap-4 py-4 text-[17px] leading-[27px] font-medium @3xl:text-lg">
              {question}
              <ChevronDown className="h-4 w-4 shrink-0 text-[var(--cv-muted)] transition-[rotate]" aria-hidden="true" />
            </summary>
            <p className="pr-8 pb-5 text-base leading-[1.6] text-[var(--cv-muted)]">{answer}</p>
          </details>
        ))}
      </div>
    </Band>
  );
}

const Handle = () => (
  <span className="rounded bg-[var(--cv-mention)] px-1 py-0.5 text-[var(--cv-mention-ink)]">@culvert</span>
);

const POSTS: { name: string; handle: string; color: string; text: ReactNode[] }[] = [
  { name: "Petra Holm", handle: "petrabuilds", color: "#8b5a2b", text: ["Every product team I know needs this.", "Took over from three shell scripts, and testing webhooks at my desk is finally pleasant."] },
  { name: "Dario Venn", handle: "dariovenn", color: "#b4534b", text: ["For anyone still emailing screenshots of localhost…", <>I moved to <Handle /> as the quick way to share local work. It behaves in every browser, HTTPS just works, and a public link is one button. Checking a layout on my phone went from a chore to a habit.</>] },
  { name: "Guro Lind", handle: "gurolind", color: "#2f8065", text: [<>Best tool I picked up this month: <Handle /></>, "I went through a handful of others first and this one stuck.", "Webhook days went from dread to done by lunch.", "(nobody paid me, I just like it)"] },
  { name: "Femi Adeyo", handle: "femiadeyo", color: "#3d6fb4", text: [<>Okay, <Handle /> is my new favourite thing on this machine.</>, "I'm building something live across web and phones that needs HTTPS, and local addresses work perfectly."] },
  { name: "Mika Sato", handle: "mikasato", color: "#7a5bb0", text: [<>Surprised by how easy <Handle /> was. It makes me want to share work early instead of fiddling with config. It fits how I already work, with a domain for each project.</>] },
  { name: "Sol Reyes", handle: "solreyes", color: "#99477c", text: [<><Handle /> is a joy to use.</>] },
];

export function Voices() {
  const [paused, setPaused] = useState(false);
  return (
    <Band className="p-2">
      <div data-paused={paused} className="overflow-hidden rounded-xl bg-[var(--cv-panel)] pt-6 pb-5 @3xl:pt-10 @3xl:pb-10">
        <div className="flex items-center justify-between px-5 @3xl:px-10">
          <h2 className="text-[30px] leading-9 font-semibold tracking-[-0.05em]">What developers say.</h2>
          <PauseButton
            paused={paused}
            onToggle={() => setPaused(!paused)}
            label="posts"
            className="motion-reduce:hidden"
          />
        </div>
        <div className="cv-fade-x mt-8 overflow-hidden motion-reduce:overflow-x-auto">
          <div className="cv-marquee-track flex w-max motion-reduce:!transform-none motion-reduce:pl-10">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex min-h-[368px] items-start gap-4 pr-4">
                {POSTS.map((post) => (
                  <li key={post.handle} className="w-72 rounded-xl bg-[var(--cv-quote-card)] p-5 pt-4 text-base leading-6">
                    <div className="flex items-center gap-3">
                      <Avatar name={post.name} color={post.color} className="h-10 w-10 text-sm" />
                      <div>
                        <p className="flex items-center gap-1.5 font-medium">
                          {post.name} <BadgeCheck className="h-5 w-5 fill-[#3b93ff] text-white" aria-hidden="true" />
                        </p>
                        <p className="text-sm leading-5 text-[var(--cv-muted)]">@{post.handle}</p>
                      </div>
                    </div>
                    <div className="mt-4 space-y-3">
                      {post.text.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </Band>
  );
}

export function Closing() {
  return (
    <Band id="start" className="p-2">
      <div className="relative overflow-hidden rounded-xl bg-[#0b1c09] px-6 pt-10 pb-28 text-white @3xl:min-h-[303px] @3xl:px-12 @3xl:py-14">
        <PixelHills />
        <div className="relative">
          <h2 className="max-w-[620px] text-[min(33px,calc(20.8px+1cqw))] leading-[1.21] tracking-[-0.02em] text-[#a8a29e]">
            <span className="text-white">Ten seats. One invoice.</span> A flat price per seat, no surprises, running in a
            minute.
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <ActionLink href="#install" tone="green" hint="S">Start free trial</ActionLink>
            <ActionLink href="#install" tone="outline" hint="D">Download</ActionLink>
          </div>
          <p className="mt-4 max-w-[220px] text-sm leading-5 text-[#c5cfc3] @3xl:max-w-none">
            Try it free for 14 days. No card needed.
          </p>
        </div>
      </div>
    </Band>
  );
}

const FOOTER: { title: string; links: string[] }[][] = [
  [
    { title: "Product", links: ["Download", "Teams", "Changelog", "Dashboard"] },
    { title: "Resources", links: ["Blog", "Webhook tester", "Agent guide", "llms.txt"] },
    { title: "Legal", links: ["Terms", "Privacy"] },
  ],
  [
    { title: "Documentation", links: ["Quick start", "Installation", "Public links", "Your own domains", "Local addresses", "Command line", "Agents", "Troubleshooting"] },
    { title: "Compare", links: ["Metered tunnels", "Self-hosted proxies", "Preview deployments"] },
  ],
  [
    { title: "Webhooks", links: ["Payments", "Code hosting", "Storefronts", "Messaging", "Team chat", "Sign-in", "Databases", "All webhooks"] },
  ],
];

export function Footer() {
  return (
    <footer>
      <div className="grid gap-12 @5xl:gap-0 border-b border-[var(--cv-line)] px-5 pt-14 pb-10 @3xl:px-12 @5xl:grid-cols-[478px_1fr]">
        <div>
          <Brand className="text-base" />
          <p className="mt-2 max-w-[170px] text-sm leading-5 text-[var(--cv-muted)]">
            Build your apps on public links and local addresses
          </p>
          <ul className="mt-6 -ml-1.5 flex gap-2 text-[var(--cv-muted)]">
            {([[MessageCircle, "Community"], [Mail, "Email"], [Rss, "Feed"], [Video, "Videos"]] as const).map(([Icon, label]) => (
              <li key={label}>
                <a href="#top" aria-label={label} className="grid h-8 w-8 place-items-center transition-colors hover:text-[var(--cv-ink)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer" className="columns-2 gap-6 @3xl:grid @3xl:columns-auto @3xl:grid-cols-3 @3xl:gap-0">
          {FOOTER.map((column) => (
            <div key={column[0].title} className="contents @3xl:block">
              {column.map((group) => (
                <div key={group.title} className="mb-[26px] break-inside-avoid @3xl:last:mb-0 text-sm leading-5">
                  <h3 className="font-medium">{group.title}</h3>
                  <ul className="mt-1.5">
                    {group.links.map((link) => (
                      <li key={link}>
                        <a href="#top" className="block py-1.5 text-[var(--cv-muted)] transition-colors hover:text-[var(--cv-ink)]">
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </nav>
      </div>
      <p className="px-5 py-6 text-sm leading-5 text-[var(--cv-muted)] @3xl:px-12">© 2026 Culvert. All rights reserved.</p>
    </footer>
  );
}
