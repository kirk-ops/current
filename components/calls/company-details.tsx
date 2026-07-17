import { CalendarDays, Check, Mail, Phone } from "lucide-react";
import type { CallAccount } from "@/components/calls/types";

type CompanyDetailsProps = {
  account: CallAccount;
  notes: string;
  nextFollowUp: string;
  saved: boolean;
  onCall: () => void;
  onNotesChange: (notes: string) => void;
  onFollowUpChange: (date: string) => void;
  onSave: () => void;
};

export function CompanyDetails({ account, notes, nextFollowUp, saved, onCall, onNotesChange, onFollowUpChange, onSave }: CompanyDetailsProps) {
  return (
    <section className="flex min-h-[720px] flex-col bg-white px-8 py-10 sm:px-11 xl:h-full xl:min-h-0 xl:overflow-y-auto 2xl:px-14" aria-labelledby="company-name">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9a9ca0]">Selected account</p>
        <h2 id="company-name" className="mt-3 text-[46px] font-semibold leading-[0.98] tracking-[-0.055em] text-[#191a1c] 2xl:text-[54px]">
          {account.company}
        </h2>
        <p className="mt-4 text-[15px] text-[#62656a]">{account.contact} <span className="mx-2 text-[#c1c2c4]">·</span> {account.role}</p>
      </div>

      <div className="mt-8 flex flex-wrap gap-x-10 gap-y-3 border-b border-black/[0.04] pb-7">
        <a href={`tel:${account.phone}`} className="group flex items-center gap-2.5 text-[13px] text-[#55585d] hover:text-[#176ec2]">
          <Phone className="size-4 text-[#8b8e92] group-hover:text-[#176ec2]" strokeWidth={1.8} aria-hidden="true" />
          {account.phone}
        </a>
        <a href={`mailto:${account.email}`} className="group flex items-center gap-2.5 text-[13px] text-[#55585d] hover:text-[#176ec2]">
          <Mail className="size-4 text-[#8b8e92] group-hover:text-[#176ec2]" strokeWidth={1.8} aria-hidden="true" />
          {account.email}
        </a>
      </div>

      <div className="mt-8 rounded-[20px] border border-[#dceafb]/80 bg-[#f4f8fd] px-5 py-4.5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#66819c]">Next Action</p>
            <p className="mt-1 text-[13px] font-medium text-[#33475b]">Move the conversation forward</p>
          </div>
          <span className="rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-semibold text-[#65809a]">3 steps</span>
        </div>
        <div className="mt-4 grid gap-2.5 2xl:grid-cols-3 2xl:gap-4">
          {["Confirm case pricing", "Share delivery window", "Schedule tasting"].map((action, index) => (
            <label key={action} className="flex cursor-pointer items-center gap-2.5 text-[11px] text-[#52677b]">
              <input type="checkbox" defaultChecked={index === 0} className="peer sr-only" />
              <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full border border-[#b7ccdf] bg-white text-transparent transition peer-checked:border-[#4d93d4] peer-checked:bg-[#4d93d4] peer-checked:text-white">
                <Check className="size-3" strokeWidth={2.4} aria-hidden="true" />
              </span>
              <span className="peer-checked:text-[#8191a0] peer-checked:line-through">{action}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mt-8 flex min-h-[250px] flex-1 flex-col">
        <label htmlFor="call-notes" className="text-[12px] font-semibold text-[#46484c]">Notes</label>
        <textarea
          id="call-notes"
          value={notes}
          onChange={(event) => onNotesChange(event.target.value)}
          placeholder="Add context for your next conversation…"
          className="mt-3 min-h-52 w-full flex-1 resize-none rounded-[22px] border border-transparent bg-[#f7f7f5] p-6 text-[15px] leading-7 text-[#36383b] outline-none transition placeholder:text-[#a5a7aa] focus:bg-[#fafaf9] focus:ring-4 focus:ring-[#dcecff]/55"
        />
      </div>

      <div className="mt-7 flex flex-col gap-6 2xl:flex-row 2xl:items-end 2xl:justify-between">
        <label className="block">
          <span className="flex items-center gap-2 text-[12px] font-semibold text-[#46484c]">
            <CalendarDays className="size-4 text-[#8b8e92]" strokeWidth={1.8} aria-hidden="true" />
            Next Follow-up
          </span>
          <input
            type="date"
            value={nextFollowUp}
            onChange={(event) => onFollowUpChange(event.target.value)}
            className="mt-2.5 h-11 rounded-full border border-black/[0.065] bg-white px-4 text-[13px] text-[#45474b] outline-none focus:border-[#8fbce8] focus:ring-4 focus:ring-[#dcecff]/60"
          />
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={onCall} className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-black/[0.065] bg-white px-6 text-[13px] font-semibold text-[#3d4044] transition-all hover:bg-[#f5f5f3] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2482df]">
            <Phone className="size-4" strokeWidth={1.9} aria-hidden="true" />
            Call
          </button>
          <a href={`mailto:${account.email}`} className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-black/[0.065] bg-white px-6 text-[13px] font-semibold text-[#3d4044] transition-all hover:bg-[#f5f5f3] hover:shadow-sm">
            <Mail className="size-4" strokeWidth={1.9} aria-hidden="true" />
            Email
          </a>
          <button type="button" onClick={onSave} className="h-12 rounded-full bg-[#2482df] px-7 text-[13px] font-semibold text-white shadow-[0_4px_12px_rgba(25,118,210,0.18)] transition-all hover:bg-[#1976d2] hover:shadow-[0_6px_16px_rgba(25,118,210,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2482df]">
            {saved ? "Saved" : "Save Notes"}
          </button>
        </div>
      </div>
    </section>
  );
}
