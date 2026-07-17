import { Search } from "lucide-react";
import type { CallAccount } from "@/components/calls/types";

type CallQueueProps = {
  accounts: CallAccount[];
  selectedId: string;
  query: string;
  onQueryChange: (query: string) => void;
  onSelect: (id: string) => void;
};

export function CallQueue({ accounts, selectedId, query, onQueryChange, onSelect }: CallQueueProps) {
  return (
    <section className="flex min-h-[560px] flex-col bg-[#f7f7f5] xl:h-full" aria-labelledby="calls-queue-title">
      <div className="px-6 pb-5 pt-8">
        <div className="flex items-baseline justify-between gap-3">
          <h1 id="calls-queue-title" className="text-[22px] font-semibold tracking-[-0.04em] text-[#202124]">
            Today&apos;s Calls
          </h1>
          <span className="text-[12px] font-medium text-[#96989c]">{accounts.length} accounts</span>
        </div>
        <label className="relative mt-6 block">
          <span className="sr-only">Search calls</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#96989c]" strokeWidth={1.8} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search calls"
            className="h-11 w-full rounded-[14px] border border-black/[0.045] bg-white/90 pl-10 pr-3 text-[13px] text-[#242528] shadow-[0_1px_2px_rgba(30,35,40,0.025)] outline-none transition focus:border-[#8fbce8] focus:bg-white focus:ring-4 focus:ring-[#dcecff]/70"
          />
        </label>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-3.5 pb-4">
        <div className="space-y-2.5">
          {accounts.map((account) => {
            const selected = account.id === selectedId;

            return (
              <button
                key={account.id}
                type="button"
                onClick={() => onSelect(account.id)}
                aria-pressed={selected}
                className={`relative w-full overflow-hidden rounded-[18px] px-4 py-4 text-left transition-all ${
                  selected
                    ? "bg-white shadow-[0_8px_24px_rgba(40,55,75,0.075),0_1px_2px_rgba(40,55,75,0.06)] ring-1 ring-black/[0.035]"
                    : "hover:bg-white/65"
                }`}
              >
                {selected ? <span className="absolute inset-y-4 left-0 w-[3px] rounded-r-full bg-[#3b8de3]" /> : null}
                <div className="flex items-center justify-between gap-3">
                  <p className={`truncate text-[14px] font-semibold tracking-[-0.015em] ${selected ? "text-[#1e68ad]" : "text-[#292a2d]"}`}>
                    {account.company}
                  </p>
                  {selected ? <span className="size-1.5 shrink-0 rounded-full bg-[#3b8de3]" aria-hidden="true" /> : null}
                </div>
                <p className="mt-1.5 truncate text-[12px] text-[#707277]">{account.contact}</p>
                <p className={`mt-3 text-[12px] font-medium ${account.followUpDue ? "text-[#a45a11]" : "text-[#50545a]"}`}>
                  {account.status}
                </p>
                <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.055em] text-[#a0a2a6]">
                  Last interaction · {account.lastContacted}
                </p>
              </button>
            );
          })}

          {accounts.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-[13px] font-medium text-[#5f6266]">No calls found</p>
              <p className="mt-1 text-[12px] text-[#96989c]">Try a company or contact name.</p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
