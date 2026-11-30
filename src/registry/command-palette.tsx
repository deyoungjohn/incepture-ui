"use client";

import { useMemo, useState } from "react";
import { CornerDownLeft, FileCode2, FolderGit2, Search, Settings, Terminal } from "lucide-react";

interface CommandItem {
  id: string;
  label: string;
  group: string;
  shortcut?: string;
  icon: "code" | "repo" | "terminal" | "settings";
}

const COMMANDS: CommandItem[] = [
  { id: "new-project", label: "Create new hackathon project", group: "Quick Actions", shortcut: "N", icon: "repo" },
  { id: "copy-cli", label: "Copy registry install command", group: "Quick Actions", shortcut: "C", icon: "terminal" },
  { id: "open-docs", label: "Browse server-rendered blocks", group: "Navigation", shortcut: "G D", icon: "code" },
  { id: "toggle-theme", label: "Switch color theme", group: "Preferences", shortcut: "T", icon: "settings" },
  { id: "deploy-vercel", label: "Deploy preview to Vercel", group: "Quick Actions", shortcut: "D", icon: "terminal" },
];

const ICONS = {
  code: FileCode2,
  repo: FolderGit2,
  terminal: Terminal,
  settings: Settings,
};

export function CommandPalette() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMANDS;
    return COMMANDS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="mx-auto w-full max-w-lg overflow-hidden rounded-xl border border-stone-200 bg-white text-stone-900 shadow-lg dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100">
      <div className="flex items-center gap-3 border-b border-stone-200 px-4 py-3 dark:border-stone-800">
        <Search className="h-4 w-4 text-stone-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type a command or search..."
          aria-label="Search commands"
          className="w-full bg-transparent text-sm outline-none placeholder:text-stone-400"
        />
        <kbd className="rounded border border-stone-200 px-1.5 py-0.5 font-mono text-[10px] text-stone-500 dark:border-stone-700">
          ESC
        </kbd>
      </div>

      <ul className="max-h-64 overflow-y-auto p-2" role="listbox" aria-label="Commands">
        {filtered.length === 0 ? (
          <li className="px-3 py-6 text-center text-xs text-stone-500">
            No commands match &ldquo;{query}&rdquo;.
          </li>
        ) : (
          filtered.map((item) => {
            const Icon = ICONS[item.icon];
            const isSelected = selected === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setSelected(item.id)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition ${
                    isSelected
                      ? "bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-950"
                      : "hover:bg-stone-100 dark:hover:bg-stone-800"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 opacity-70" />
                    <span>{item.label}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    {item.shortcut && (
                      <kbd
                        className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                          isSelected
                            ? "bg-white/15 text-inherit dark:bg-black/15"
                            : "border border-stone-200 text-stone-500 dark:border-stone-700"
                        }`}
                      >
                        {item.shortcut}
                      </kbd>
                    )}
                    <CornerDownLeft className="h-3.5 w-3.5 opacity-50" />
                  </span>
                </button>
              </li>
            );
          })
        )}
      </ul>

      <div className="flex items-center justify-between border-t border-stone-200 bg-stone-50 px-4 py-2 font-mono text-[11px] text-stone-500 dark:border-stone-800 dark:bg-stone-950">
        <span>{filtered.length} commands</span>
        <span>{selected ? `Ran: ${selected}` : "Click any item to run"}</span>
      </div>
    </div>
  );
}
