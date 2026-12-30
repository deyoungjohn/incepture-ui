import {
  ChevronsUpDown, CreditCard, Ellipsis, Globe, KeyRound, Link2, Plus, ScrollText, SlidersHorizontal, Sun, Users,
} from "lucide-react";
import { ActionLink, Band, Brand, Fit } from "./shared";

const MEMBERS: [name: string, role: "Owner" | "Admin" | "Member", since: string, color: string][] = [
  ["Mara Delgado", "Owner", "Oct 18, 2025", "#b4534b"],
  ["Tobias Wren", "Admin", "Nov 18, 2025", "#3d6fb4"],
  ["Anika Rao", "Admin", "Dec 18, 2025", "#7a5bb0"],
  ["Joon Park", "Admin", "Dec 18, 2025", "#2f8065"],
  ["Livia Conti", "Member", "Jan 18, 2026", "#a4672a"],
  ["Callum Reid", "Member", "Jan 18, 2026", "#4d6f8c"],
  ["Zainab Bello", "Member", "Feb 18, 2026", "#99477c"],
];
const ROLE_TONES = {
  Owner: "bg-[#0e3a1c] text-[#4ade80]",
  Admin: "bg-[#1a2a5e] text-[#8db4ff]",
  Member: "bg-[#232323] text-[#e7e5e4]",
};
const NAV = [
  { icon: KeyRound, label: "Seats", count: 14 },
  { icon: Users, label: "Members", count: 14 },
  { icon: Link2, label: "Public links" },
  { icon: Globe, label: "Domains" },
  { icon: CreditCard, label: "Billing" },
  { icon: SlidersHorizontal, label: "Team settings" },
  { icon: ScrollText, label: "Audit log" },
];

const initials = (name: string) => name.split(" ").map((part) => part[0]).join("");

export function Avatar({ name, color, className }: { name: string; color: string; className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-grid shrink-0 place-items-center rounded-full font-semibold text-white ${className}`}
      style={{ background: color }}
    >
      {initials(name)}
    </span>
  );
}

function Dashboard() {
  const columns = "grid grid-cols-[305px_119px_79px_1fr_34px] items-center px-[25px]";
  return (
    <div className="flex h-[600px] gap-1.5 rounded-t-2xl bg-black p-1.5 text-sm text-[#e7e5e4]">
      <div className="w-[238px] shrink-0 rounded-t-xl bg-[#191919] px-3 pt-4">
        <div className="flex items-center justify-between px-2">
          <Brand className="text-lg text-white" />
          <Avatar name="Tobias Wren" color="#3d6fb4" className="h-8 w-8 text-xs" />
        </div>
        <div className="mt-3 flex h-[50px] items-center gap-2 rounded-lg border border-[#383838] bg-[#222] px-2">
          <span className="grid h-8 w-8 place-items-center rounded bg-[#ffd60a] text-black"><Sun className="h-5 w-5" /></span>
          <span className="leading-[17px]">
            <span className="block font-medium">Lumora</span>
            <span className="block text-[13px] text-[#9a9693]">Team admin</span>
          </span>
          <ChevronsUpDown className="ml-auto h-4 w-4" />
        </div>
        <ul className="mt-3.5 space-y-0.5">
          {NAV.map(({ icon: Icon, label, count }) => (
            <li
              key={label}
              className={`flex h-9 items-center gap-4 rounded-md px-4 ${
                label === "Members" ? "bg-[#17254f] text-[#9fc0ff]" : "text-[#b5b1ae]"
              }`}
            >
              <Icon className="h-4 w-4" /> {label}
              <span className="ml-auto text-xs opacity-70">{count}</span>
            </li>
          ))}
        </ul>
        <div className="mt-12 border-t border-[#2e2e2e] px-2 pt-4 leading-7">
          <p className="text-xs text-[#9a9693]">Usage</p>
          <p className="flex justify-between">Public links <span>12/∞</span></p>
          <p className="flex justify-between">Domains <span>8/∞</span></p>
        </div>
      </div>
      <div className="min-w-0 flex-1 rounded-t-xl bg-[#191919]">
        <div className="flex h-[70px] items-center gap-5 px-[27px]">
          <Users className="h-6 w-6 text-[#b5b1ae]" />
          <span className="text-2xl font-semibold tracking-[-0.02em] text-white">Members</span>
          <span className="ml-auto flex h-[34px] items-center gap-1.5 rounded-lg bg-[#57a5ff] px-4 font-medium text-[#0b1524]">
            <Plus className="h-4 w-4" /> Invite members
          </span>
        </div>
        <div className={`${columns} h-[45px] text-[13px] font-medium`}>
          <span>User</span><span>Role</span><span>Seats</span><span>Member since</span>
        </div>
        {MEMBERS.map(([name, role, since, color]) => (
          <div key={name} className="mx-3 border-t border-[#2e2e2e]">
            <div className={`${columns} -mx-3 h-[63px]`}>
              <span className="flex items-center gap-3">
                <Avatar name={name} color={color} className="h-8 w-8 text-xs" />
                <span className="leading-[18px]">
                  <span className="block font-medium">
                    {name} {name === "Tobias Wren" && <span className="font-normal text-[#9a9693]">(You)</span>}
                  </span>
                  <span className="block text-[13px] text-[#9a9693]">
                    {name.toLowerCase().replace(" ", ".")}@lumora.test
                  </span>
                </span>
              </span>
              <span><span className={`rounded-full px-2.5 py-1 ${ROLE_TONES[role]}`}>{role}</span></span>
              <span>1</span>
              <span>{since}</span>
              <span className="grid h-[34px] w-[34px] place-items-center rounded-lg border border-[#383838] bg-[#242424]">
                <Ellipsis className="h-4 w-4" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Team() {
  return (
    <Band id="teams" className="p-2">
      <div className="overflow-hidden rounded-xl bg-[#181818] text-white">
        <div className="flex flex-col gap-8 px-6 pt-7 @3xl:flex-row @3xl:justify-between @3xl:px-16 @3xl:pt-16">
          <h2 className="max-w-[823px] text-[min(33px,calc(20.8px+1cqw))] leading-[1.21] font-[450] tracking-[-0.02em] text-[#a8a29e]">
            <span className="text-white">Made for teams.</span> One flat price per seat. Roles for everyone. Domains
            the whole team shares. Access rules you set once. Single sign-on and provisioning. A full audit log.
          </h2>
          <div className="shrink-0 text-sm leading-5 text-[#a8a29e] @3xl:text-right">
            <ActionLink href="#start" tone="white">Start a team trial</ActionLink>
            <p className="mt-3">
              Try it free for 14 days.
              <br />
              No card needed.
            </p>
          </div>
        </div>
        <div aria-hidden="true" className="mt-8 pl-6 select-none @3xl:mt-14 @3xl:px-[9.75%]">
          <Fit width={990} minScale={0.5} className="h-[170px] rounded-tl-lg @3xl:aspect-[990/551] @3xl:h-auto">
            <Dashboard />
          </Fit>
        </div>
      </div>
    </Band>
  );
}
